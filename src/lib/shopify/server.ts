import { createServerFn } from "@tanstack/react-start";
import {
  addLinesToShopifyCart,
  applyShopifyDiscountCodes,
  createShopifyCart,
  fetchShopifyCart,
  removeShopifyCartLines,
  updateShopifyCartLines,
} from "./cart";
import {
  fetchCatalogProducts,
  fetchCollections,
  fetchProductByHandle,
  fetchSearchProducts,
  fetchShopInfo,
} from "./catalog";
import { getShopifyConfig, isShopifyConfigured } from "./config";

/**
 * Server functions allow the storefront to read non-VITE_* server secrets
 * (such as SHOPIFY_PRIVATE_STOREFRONT_API_TOKEN) without exposing them to browsers.
 */
export const getShopifyStatusServerFn = createServerFn({ method: "GET" }).handler(async () => {
  const config = getShopifyConfig();
  const configured = isShopifyConfigured(config);

  if (!configured) {
    return {
      configured: false,
      mode: "local" as const,
      apiVersion: config.apiVersion,
      currencyCode: config.currencyCode,
      countryCode: config.countryCode,
      storeDomain: "",
      shopName: null as string | null,
    };
  }

  let shopName: string | null = null;
  let currencyCode = config.currencyCode;
  try {
    const info = await fetchShopInfo({ config });
    shopName = info?.name ?? null;
    currencyCode = info?.paymentSettings.currencyCode ?? config.currencyCode;
  } catch {
    // Status endpoint stays resilient even if credentials are invalid
  }

  return {
    configured: true,
    mode: "shopify" as const,
    apiVersion: config.apiVersion,
    currencyCode,
    countryCode: config.countryCode,
    storeDomain: config.storeDomain,
    shopName,
  };
});

export const getCatalogProductsServerFn = createServerFn({ method: "GET" }).handler(async () => {
  return fetchCatalogProducts();
});

export const getProductByHandleServerFn = createServerFn({ method: "GET" })
  .validator((input: string) => {
    if (typeof input !== "string" || !input.trim()) {
      throw new Error("Product handle is required.");
    }
    return input.trim();
  })
  .handler(async ({ data: handle }) => {
    return fetchProductByHandle(handle);
  });

export const searchProductsServerFn = createServerFn({ method: "GET" })
  .validator((input: string) => (typeof input === "string" ? input : ""))
  .handler(async ({ data: query }) => {
    return fetchSearchProducts(query);
  });

export const getCollectionsServerFn = createServerFn({ method: "GET" }).handler(async () => {
  return fetchCollections();
});

export const getCartServerFn = createServerFn({ method: "POST" })
  .validator((input: { cartId: string }) => input)
  .handler(async ({ data }) => {
    return fetchShopifyCart(data.cartId);
  });

export const createCartServerFn = createServerFn({ method: "POST" })
  .validator((input: { lines?: Array<{ merchandiseId: string; quantity: number }> }) => input)
  .handler(async ({ data }) => {
    return createShopifyCart(data.lines ?? []);
  });

export const addCartLinesServerFn = createServerFn({ method: "POST" })
  .validator(
    (input: { cartId: string; lines: Array<{ merchandiseId: string; quantity: number }> }) => input,
  )
  .handler(async ({ data }) => {
    return addLinesToShopifyCart(data.cartId, data.lines);
  });

export const updateCartLinesServerFn = createServerFn({ method: "POST" })
  .validator((input: { cartId: string; lines: Array<{ id: string; quantity: number }> }) => input)
  .handler(async ({ data }) => {
    return updateShopifyCartLines(data.cartId, data.lines);
  });

export const removeCartLinesServerFn = createServerFn({ method: "POST" })
  .validator((input: { cartId: string; lineIds: string[] }) => input)
  .handler(async ({ data }) => {
    return removeShopifyCartLines(data.cartId, data.lineIds);
  });

export const applyDiscountCodesServerFn = createServerFn({ method: "POST" })
  .validator((input: { cartId: string; discountCodes: string[] }) => input)
  .handler(async ({ data }) => {
    return applyShopifyDiscountCodes(data.cartId, data.discountCodes);
  });
