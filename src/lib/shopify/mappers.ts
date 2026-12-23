import type {
  ProductCategory,
  ProductImage,
  ProductOption,
  ProductVariant,
  StoreProduct,
} from "@/data/storefront";
import type { ShopifyCartLine, ShopifyMetafield, ShopifyProduct } from "./types";

const KNOWN_CATEGORIES: Record<string, ProductCategory> = {
  ring: "Rings",
  rings: "Rings",
  signet: "Rings",
  band: "Rings",
  earring: "Earrings",
  earrings: "Earrings",
  hoop: "Earrings",
  hoops: "Earrings",
  stud: "Earrings",
  "ear cuff": "Earrings",
  "ear cuffs": "Earrings",
  necklace: "Necklaces",
  necklaces: "Necklaces",
  chain: "Necklaces",
  chains: "Necklaces",
  pendant: "Necklaces",
  pendants: "Necklaces",
  cuff: "Cuffs",
  cuffs: "Cuffs",
  bangle: "Cuffs",
  bangles: "Cuffs",
  bracelet: "Bracelets",
  bracelets: "Bracelets",
};

const FALLBACK_IMAGE = "/images/hero-model.jpg";

function getMetafieldValue(
  metafields: Array<ShopifyMetafield | null> | null | undefined,
  key: string,
): string | undefined {
  if (!metafields) return undefined;
  const found = metafields.find((field) => field && field.key === key && field.value.trim());
  return found?.value.trim();
}

function getTagValue(tags: string[], prefix: string): string | undefined {
  const lowerPrefix = `${prefix.toLowerCase()}:`;
  const match = tags.find((tag) => tag.trim().toLowerCase().startsWith(lowerPrefix));
  if (!match) return undefined;
  const value = match.slice(match.indexOf(":") + 1).trim();
  return value || undefined;
}

export function inferCategory(
  productType: string,
  tags: string[],
  collectionHandles: string[] = [],
  title = "",
): ProductCategory {
  const candidates = [
    getTagValue(tags, "category") ?? "",
    productType,
    ...collectionHandles,
    ...tags,
    title,
  ];

  for (const raw of candidates) {
    const clean = raw.trim().toLowerCase().replace(/-/g, " ");
    if (!clean) continue;

    // Exact match first
    const exact = KNOWN_CATEGORIES[clean];
    if (exact) return exact;

    // Prioritize "ear cuff" as Earrings before checking generic "cuff"
    if (clean.includes("ear cuff") || clean.includes("earring") || clean.includes("hoop")) {
      return "Earrings";
    }
    if (clean.includes("ring") || clean.includes("signet") || clean.includes("band")) {
      return "Rings";
    }
    if (clean.includes("necklace") || clean.includes("chain") || clean.includes("pendant")) {
      return "Necklaces";
    }
    if (clean.includes("cuff") || clean.includes("bangle")) {
      return "Cuffs";
    }
    if (clean.includes("bracelet")) {
      return "Bracelets";
    }
  }

  return "Necklaces";
}

function inferMaterial(product: ShopifyProduct): string {
  const fromMeta = getMetafieldValue(product.metafields, "material");
  if (fromMeta) return fromMeta;

  const fromTag = getTagValue(product.tags, "material");
  if (fromTag) return fromTag;

  // Check if there is a Finish / Metal option on the product
  const finishOption = product.options.find((opt) =>
    /^(finish|metal|material|plating|color|colour)$/i.test(opt.name.trim()),
  );
  const firstFinish = finishOption?.values[0];
  if (firstFinish && firstFinish !== "Default Title") {
    return firstFinish;
  }

  // Fallback keyword scan in tags
  for (const tag of product.tags) {
    if (/vermeil|sterling|925|pearl|silver|gold/i.test(tag)) {
      return tag.trim();
    }
  }

  return "925 Sterling Silver";
}

function inferBadge(product: ShopifyProduct): string {
  const fromMeta = getMetafieldValue(product.metafields, "badge");
  if (fromMeta) return fromMeta;

  const fromTag = getTagValue(product.tags, "badge");
  if (fromTag) return fromTag;

  if (!product.availableForSale) return "Sold out";
  if (product.tags.some((t) => /^bestseller$/i.test(t.trim()))) return "Bestseller";
  if (product.tags.some((t) => /^signature$/i.test(t.trim()))) return "Signature";
  if (product.tags.some((t) => /^featured$/i.test(t.trim()))) return "Featured piece";
  if (product.tags.some((t) => /^new$/i.test(t.trim()))) return "New arrival";

  return "Atelier";
}

function inferFit(product: ShopifyProduct, category: ProductCategory): string {
  const fromMeta = getMetafieldValue(product.metafields, "fit");
  if (fromMeta) return fromMeta;

  const fromTag = getTagValue(product.tags, "fit");
  if (fromTag) return fromTag;

  const sizeOption = product.options.find((opt) => /^(size|length)$/i.test(opt.name.trim()));
  if (sizeOption && sizeOption.values.length > 0) {
    const cleanValues = sizeOption.values.filter((v) => v !== "Default Title");
    if (cleanValues.length > 1) {
      if (category === "Rings") {
        return `Sizes ${cleanValues[0]}–${cleanValues[cleanValues.length - 1]}`;
      }
      return cleanValues.join(" · ");
    }
    if (cleanValues.length === 1 && cleanValues[0]) {
      return cleanValues[0];
    }
  }

  return "Comfort fit";
}

function parseNumber(raw: string | undefined): number | undefined {
  if (!raw) return undefined;
  const parsed = Number.parseFloat(raw);
  return Number.isFinite(parsed) ? parsed : undefined;
}

export function mapShopifyProductToStoreProduct(product: ShopifyProduct): StoreProduct {
  const collectionHandles = product.collections.nodes.map((c) => c.handle);
  const category = inferCategory(product.productType, product.tags, collectionHandles, product.title);

  const images: ProductImage[] = product.images.nodes.map((img) => ({
    url: img.url,
    altText: img.altText ?? product.title,
  }));

  const primaryImage =
    product.featuredImage?.url ?? images[0]?.url ?? FALLBACK_IMAGE;

  const variants: ProductVariant[] = product.variants.nodes.map((variant) => {
    const mapped: ProductVariant = {
      id: variant.id,
      title: variant.title,
      price: Number.parseFloat(variant.price.amount) || 0,
      availableForSale: variant.availableForSale,
      selectedOptions: variant.selectedOptions,
    };

    if (variant.compareAtPrice?.amount) {
      const compare = Number.parseFloat(variant.compareAtPrice.amount);
      if (Number.isFinite(compare) && compare > mapped.price) {
        mapped.compareAtPrice = compare;
      }
    }
    if (typeof variant.quantityAvailable === "number") {
      mapped.quantityAvailable = variant.quantityAvailable;
    }
    if (variant.sku) {
      mapped.sku = variant.sku;
    }
    if (variant.image?.url) {
      mapped.image = variant.image.url;
    }

    return mapped;
  });

  const options: ProductOption[] = product.options
    .filter((opt) => !(opt.name === "Title" && opt.values.length === 1 && opt.values[0] === "Default Title"))
    .map((opt) => ({
      name: opt.name,
      values: opt.values,
    }));

  const minPrice =
    Number.parseFloat(product.priceRange.minVariantPrice.amount) ||
    variants[0]?.price ||
    0;
  const currencyCode =
    product.priceRange.minVariantPrice.currencyCode ||
    product.variants.nodes[0]?.price.currencyCode ||
    "INR";

  const firstAvailableVariant = variants.find((v) => v.availableForSale) ?? variants[0];

  const rating = parseNumber(getMetafieldValue(product.metafields, "rating"));
  const reviewsCount = parseNumber(getMetafieldValue(product.metafields, "reviews_count"));

  const mappedProduct: StoreProduct = {
    slug: product.handle,
    name: product.title,
    category,
    image: primaryImage,
    images: images.length > 0 ? images : [{ url: primaryImage, altText: product.title }],
    material: inferMaterial(product),
    badge: inferBadge(product),
    price: minPrice,
    currencyCode,
    description: product.description || `${product.title} by ARAYA Fine Atelier.`,
    fit: inferFit(product, category),
    inStock: product.availableForSale,
    tags: product.tags,
    vendor: product.vendor,
    shopifyId: product.id,
    options,
    variants,
  };

  if (product.descriptionHtml) {
    mappedProduct.descriptionHtml = product.descriptionHtml;
  }
  if (firstAvailableVariant?.id) {
    mappedProduct.defaultVariantId = firstAvailableVariant.id;
  }
  if (firstAvailableVariant?.compareAtPrice !== undefined) {
    mappedProduct.compareAtPrice = firstAvailableVariant.compareAtPrice;
  }
  if (rating !== undefined) {
    mappedProduct.rating = rating;
  }
  if (reviewsCount !== undefined) {
    mappedProduct.reviewsCount = Math.round(reviewsCount);
  }
  if (product.seo.title || product.seo.description) {
    const seo: { title?: string; description?: string } = {};
    if (product.seo.title) seo.title = product.seo.title;
    if (product.seo.description) seo.description = product.seo.description;
    mappedProduct.seo = seo;
  }

  return mappedProduct;
}

export function mapShopifyCartLineToProduct(line: ShopifyCartLine): StoreProduct {
  const { merchandise } = line;
  const { product } = merchandise;
  const price = Number.parseFloat(merchandise.price.amount) || 0;
  const image = merchandise.image?.url ?? product.featuredImage?.url ?? FALLBACK_IMAGE;

  const mapped: StoreProduct = {
    slug: product.handle,
    name: product.title,
    category: inferCategory(product.productType, product.tags, [], product.title),
    image,
    material: getTagValue(product.tags, "material") ?? "925 Sterling Silver",
    badge: getTagValue(product.tags, "badge") ?? "Atelier",
    price,
    currencyCode: merchandise.price.currencyCode || "INR",
    description: "",
    fit: getTagValue(product.tags, "fit") ?? "Comfort fit",
    inStock: merchandise.availableForSale,
    shopifyId: product.id,
    defaultVariantId: merchandise.id,
    tags: product.tags,
    vendor: product.vendor,
  };

  return mapped;
}

export function formatVariantLabel(line: ShopifyCartLine): string {
  const { title, selectedOptions } = line.merchandise;
  if (title === "Default Title") return "One size";
  const meaningful = selectedOptions.filter((opt) => opt.value !== "Default Title");
  if (meaningful.length === 0) return "One size";
  return meaningful.map((opt) => opt.value).join(" · ");
}
