import fs from "node:fs";
import path from "node:path";

function loadDotEnv() {
  const envPath = path.resolve(process.cwd(), ".env");
  if (!fs.existsSync(envPath)) return false;

  const content = fs.readFileSync(envPath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIndex = line.indexOf("=");
    if (eqIndex <= 0) continue;
    const key = line.slice(0, eqIndex).trim();
    const value = line
      .slice(eqIndex + 1)
      .trim()
      .replace(/^["']|["']$/g, "");
    if (!process.env[key]) {
      process.env[key] = value;
    }
  }
  return true;
}

function normalizeDomain(raw = "") {
  return raw
    .trim()
    .replace(/^https?:\/\//i, "")
    .replace(/\/.*$/, "")
    .toLowerCase();
}

async function main() {
  const foundEnv = loadDotEnv();
  const domain = normalizeDomain(
    process.env.VITE_SHOPIFY_STORE_DOMAIN || process.env.SHOPIFY_STORE_DOMAIN || "",
  );
  const publicToken =
    process.env.VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN ||
    process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN ||
    "";
  const privateToken = process.env.SHOPIFY_PRIVATE_STOREFRONT_API_TOKEN || "";
  const apiVersion =
    process.env.VITE_SHOPIFY_API_VERSION || process.env.SHOPIFY_API_VERSION || "2026-10";

  console.log("\nARAYA × Shopify Connection Check");
  console.log("─────────────────────────────────");
  if (!foundEnv) {
    console.log("ℹ No .env file found. Copy .env.example to .env and paste your Shopify values.");
  }

  if (!domain || domain.includes("your-store")) {
    console.error("✖ Missing VITE_SHOPIFY_STORE_DOMAIN (e.g. araya-atelier.myshopify.com)");
    process.exit(1);
  }

  const token = privateToken || publicToken;
  if (!token || token.startsWith("your_")) {
    console.error(
      "✖ Missing VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN (get it from Sales Channels -> Headless).",
    );
    process.exit(1);
  }

  const endpoint = `https://${domain}/api/${apiVersion}/graphql.json`;
  const headers = {
    "Content-Type": "application/json",
    ...(privateToken
      ? { "Shopify-Storefront-Private-Token": privateToken }
      : { "X-Shopify-Storefront-Access-Token": publicToken }),
  };

  const query = `
    query HealthCheck {
      shop {
        name
        primaryDomain { url }
        paymentSettings { currencyCode }
      }
      products(first: 25) {
        nodes {
          handle
          title
          availableForSale
        }
      }
      collections(first: 10) {
        nodes {
          handle
          title
        }
      }
    }
  `;

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify({ query }),
    });

    if (!res.ok) {
      const text = await res.text();
      console.error(`✖ HTTP ${res.status} from ${endpoint}`);
      console.error(text.slice(0, 400));
      process.exit(1);
    }

    const json = await res.json();
    if (json.errors?.length) {
      console.error("✖ GraphQL errors:", json.errors.map((e) => e.message).join(" | "));
      process.exit(1);
    }

    const { shop, products, collections } = json.data;
    console.log(`✔ Connected to: ${shop.name}`);
    console.log(`✔ Store domain: ${domain}`);
    console.log(`✔ API version:  ${apiVersion}`);
    console.log(`✔ Currency:     ${shop.paymentSettings.currencyCode}`);
    console.log(`✔ Collections:  ${collections.nodes.length}`);
    console.log(`✔ Published products visible to Headless channel: ${products.nodes.length}`);

    if (products.nodes.length === 0) {
      console.log(
        "\nNext step: Import shopify/products-import.csv in Shopify Admin -> Products -> Import,",
      );
      console.log("then publish all products to your 'Headless' sales channel.");
    } else {
      console.log("\nSample products:");
      for (const p of products.nodes.slice(0, 10)) {
        console.log(`  - ${p.title} (/products/${p.handle}) [${p.availableForSale ? "in stock" : "sold out"}]`);
      }
    }
    console.log("");
  } catch (err) {
    console.error("✖ Connection failed:", err instanceof Error ? err.message : String(err));
    process.exit(1);
  }
}

main();
