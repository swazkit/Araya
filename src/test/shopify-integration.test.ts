import { describe, expect, it } from "vitest";
import { formatPrice } from "@/data/storefront";
import {
  formatVariantLabel,
  inferCategory,
  isShopifyConfigured,
  mapShopifyProductToStoreProduct,
  normalizeShopifyDomain,
  type ShopifyCartLine,
  type ShopifyProduct,
} from "@/lib/shopify";

const sampleShopifyProduct: ShopifyProduct = {
  id: "gid://shopify/Product/1001",
  handle: "solis-wave-ring",
  title: "The Solis Wave Ring",
  description: "Signature undulating wave ring.",
  descriptionHtml: "<p>Signature undulating wave ring.</p>",
  vendor: "ARAYA Fine Atelier",
  productType: "Rings",
  tags: ["category:Rings", "material:18K Gold Vermeil", "badge:Featured piece", "fit:Sizes 5–9"],
  availableForSale: true,
  featuredImage: {
    id: "gid://shopify/ProductImage/1",
    url: "https://cdn.shopify.com/solis.jpg",
    altText: "The Solis Wave Ring",
  },
  images: {
    nodes: [
      {
        id: "gid://shopify/ProductImage/1",
        url: "https://cdn.shopify.com/solis.jpg",
        altText: "The Solis Wave Ring",
      },
      {
        id: "gid://shopify/ProductImage/2",
        url: "https://cdn.shopify.com/solis-side.jpg",
        altText: "Side angle",
      },
    ],
  },
  options: [
    { id: "opt1", name: "Size", values: ["5", "6", "7"] },
    { id: "opt2", name: "Finish", values: ["18K Gold Vermeil"] },
  ],
  priceRange: {
    minVariantPrice: { amount: "2850.00", currencyCode: "INR" },
    maxVariantPrice: { amount: "2850.00", currencyCode: "INR" },
  },
  variants: {
    nodes: [
      {
        id: "gid://shopify/ProductVariant/2001",
        title: "5 / 18K Gold Vermeil",
        availableForSale: false,
        quantityAvailable: 0,
        sku: "ARY-SOL-5",
        price: { amount: "2850.00", currencyCode: "INR" },
        compareAtPrice: { amount: "3200.00", currencyCode: "INR" },
        selectedOptions: [
          { name: "Size", value: "5" },
          { name: "Finish", value: "18K Gold Vermeil" },
        ],
      },
      {
        id: "gid://shopify/ProductVariant/2002",
        title: "6 / 18K Gold Vermeil",
        availableForSale: true,
        quantityAvailable: 4,
        sku: "ARY-SOL-6",
        price: { amount: "2850.00", currencyCode: "INR" },
        compareAtPrice: { amount: "3200.00", currencyCode: "INR" },
        selectedOptions: [
          { name: "Size", value: "6" },
          { name: "Finish", value: "18K Gold Vermeil" },
        ],
      },
    ],
  },
  collections: {
    nodes: [{ id: "gid://shopify/Collection/1", handle: "rings", title: "Rings" }],
  },
  seo: {
    title: "The Solis Wave Ring | ARAYA",
    description: "SEO description",
  },
  metafields: [
    { namespace: "custom", key: "rating", value: "4.9", type: "number_decimal" },
    { namespace: "custom", key: "reviews_count", value: "128", type: "number_integer" },
  ],
};

describe("Shopify helpers", () => {
  it("normalizes store domains cleanly", () => {
    expect(normalizeShopifyDomain("https://Araya.MyShopify.com/admin")).toBe("araya.myshopify.com");
    expect(normalizeShopifyDomain("araya-shop.myshopify.com/")).toBe("araya-shop.myshopify.com");
  });

  it("ignores placeholder env values when checking configuration", () => {
    expect(
      isShopifyConfigured({
        storeDomain: "your-store.myshopify.com",
        publicAccessToken: "your_public_storefront_access_token",
        privateAccessToken: "",
        apiVersion: "2026-10",
        countryCode: "IN",
        languageCode: "EN",
        currencyCode: "INR",
      }),
    ).toBe(false);

    expect(
      isShopifyConfigured({
        storeDomain: "araya-atelier.myshopify.com",
        publicAccessToken: "shpat_real_token_123",
        privateAccessToken: "",
        apiVersion: "2026-10",
        countryCode: "IN",
        languageCode: "EN",
        currencyCode: "INR",
      }),
    ).toBe(true);
  });

  it("classifies ear cuffs under Earrings instead of Cuffs", () => {
    expect(inferCategory("Ear Cuff", [], [], "Ribbed Pierce-Free Ear Cuff")).toBe("Earrings");
    expect(inferCategory("Cuffs", [], [], "Sculptural Wave Cuff")).toBe("Cuffs");
    expect(inferCategory("", ["category:Bracelets"], [], "Delicate Piece")).toBe("Bracelets");
  });

  it("maps a Shopify product into StoreProduct with first available variant selected", () => {
    const mapped = mapShopifyProductToStoreProduct(sampleShopifyProduct);

    expect(mapped.slug).toBe("solis-wave-ring");
    expect(mapped.category).toBe("Rings");
    expect(mapped.material).toBe("18K Gold Vermeil");
    expect(mapped.badge).toBe("Featured piece");
    expect(mapped.fit).toBe("Sizes 5–9");
    expect(mapped.price).toBe(2850);
    expect(mapped.compareAtPrice).toBe(3200);
    expect(mapped.currencyCode).toBe("INR");
    expect(mapped.defaultVariantId).toBe("gid://shopify/ProductVariant/2002");
    expect(mapped.rating).toBe(4.9);
    expect(mapped.reviewsCount).toBe(128);
    expect(mapped.images?.length).toBe(2);
    expect(mapped.variants?.length).toBe(2);
    expect(mapped.seo?.title).toBe("The Solis Wave Ring | ARAYA");
  });

  it("formats Shopify cart variant labels cleanly", () => {
    const line: ShopifyCartLine = {
      id: "gid://shopify/CartLine/1",
      quantity: 1,
      cost: {
        amountPerQuantity: { amount: "2850", currencyCode: "INR" },
        subtotalAmount: { amount: "2850", currencyCode: "INR" },
        totalAmount: { amount: "2850", currencyCode: "INR" },
      },
      merchandise: {
        id: "gid://shopify/ProductVariant/2002",
        title: "6 / 18K Gold Vermeil",
        availableForSale: true,
        price: { amount: "2850", currencyCode: "INR" },
        selectedOptions: [
          { name: "Size", value: "6" },
          { name: "Finish", value: "18K Gold Vermeil" },
        ],
        product: {
          id: "gid://shopify/Product/1001",
          handle: "solis-wave-ring",
          title: "The Solis Wave Ring",
          productType: "Rings",
          vendor: "ARAYA",
          tags: [],
          featuredImage: null,
        },
      },
    };

    expect(formatVariantLabel(line)).toBe("6 · 18K Gold Vermeil");
    expect(formatPrice(2850, "INR")).toContain("2,850");
  });
});
