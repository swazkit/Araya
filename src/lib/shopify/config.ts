export type ShopifyConfig = {
  storeDomain: string;
  publicAccessToken: string;
  privateAccessToken: string;
  apiVersion: string;
  countryCode: string;
  languageCode: string;
  currencyCode: string;
};

const DEFAULT_API_VERSION = "2026-10";
const DEFAULT_COUNTRY_CODE = "IN";
const DEFAULT_LANGUAGE_CODE = "EN";
const DEFAULT_CURRENCY_CODE = "INR";

function readEnvValue(key: string): string {
  // Prefer Vite client/build-time env when present
  const viteEnv =
    typeof import.meta !== "undefined" && import.meta.env
      ? (import.meta.env as Record<string, string | boolean | undefined>)[key]
      : undefined;
  if (typeof viteEnv === "string" && viteEnv.trim().length > 0) {
    return viteEnv.trim();
  }

  // Fallback to runtime process.env (SSR / Node / Cloudflare nodejs_compat)
  if (typeof process !== "undefined" && process.env) {
    const nodeEnv = process.env[key];
    if (typeof nodeEnv === "string" && nodeEnv.trim().length > 0) {
      return nodeEnv.trim();
    }
  }

  return "";
}

/**
 * Normalizes a Shopify domain into bare hostname format (e.g. `araya.myshopify.com`).
 */
export function normalizeShopifyDomain(raw: string): string {
  return raw
    .trim()
    .replace(/^https?:\/\//i, "")
    .replace(/\/.*$/, "")
    .toLowerCase();
}

export function getShopifyConfig(): ShopifyConfig {
  const storeDomain = normalizeShopifyDomain(
    readEnvValue("VITE_SHOPIFY_STORE_DOMAIN") || readEnvValue("SHOPIFY_STORE_DOMAIN"),
  );
  const publicAccessToken =
    readEnvValue("VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN") ||
    readEnvValue("SHOPIFY_STOREFRONT_ACCESS_TOKEN");
  // Private token is intentionally never read from VITE_* so it cannot leak into client bundles.
  const privateAccessToken =
    typeof window === "undefined" ? readEnvValue("SHOPIFY_PRIVATE_STOREFRONT_API_TOKEN") : "";
  const apiVersion =
    readEnvValue("VITE_SHOPIFY_API_VERSION") ||
    readEnvValue("SHOPIFY_API_VERSION") ||
    DEFAULT_API_VERSION;
  const countryCode = (
    readEnvValue("VITE_SHOPIFY_COUNTRY_CODE") ||
    readEnvValue("SHOPIFY_COUNTRY_CODE") ||
    DEFAULT_COUNTRY_CODE
  ).toUpperCase();
  const languageCode = (
    readEnvValue("VITE_SHOPIFY_LANGUAGE_CODE") ||
    readEnvValue("SHOPIFY_LANGUAGE_CODE") ||
    DEFAULT_LANGUAGE_CODE
  ).toUpperCase();
  const currencyCode = (
    readEnvValue("VITE_SHOPIFY_CURRENCY_CODE") ||
    readEnvValue("SHOPIFY_CURRENCY_CODE") ||
    DEFAULT_CURRENCY_CODE
  ).toUpperCase();

  return {
    storeDomain,
    publicAccessToken,
    privateAccessToken,
    apiVersion,
    countryCode,
    languageCode,
    currencyCode,
  };
}

/**
 * True when both a store domain and at least one Storefront API token are configured
 * (and not left as placeholder values from `.env.example`).
 */
export function isShopifyConfigured(config: ShopifyConfig = getShopifyConfig()): boolean {
  if (!config.storeDomain) return false;
  if (
    config.storeDomain.includes("your-store") ||
    config.storeDomain.includes("example.myshopify.com")
  ) {
    return false;
  }

  const hasPublic =
    Boolean(config.publicAccessToken) && !config.publicAccessToken.startsWith("your_");
  const hasPrivate =
    Boolean(config.privateAccessToken) && !config.privateAccessToken.startsWith("your_");

  return hasPublic || hasPrivate;
}

export function isShopifyClientConfigured(): boolean {
  const config = getShopifyConfig();
  if (!config.storeDomain || config.storeDomain.includes("your-store")) return false;
  return Boolean(config.publicAccessToken) && !config.publicAccessToken.startsWith("your_");
}

export function getShopifyEndpoint(config: ShopifyConfig = getShopifyConfig()): string {
  return `https://${config.storeDomain}/api/${config.apiVersion}/graphql.json`;
}
