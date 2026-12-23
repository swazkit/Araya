export {
  getShopifyConfig,
  getShopifyEndpoint,
  isShopifyClientConfigured,
  isShopifyConfigured,
  normalizeShopifyDomain,
} from "./config";
export type { ShopifyConfig } from "./config";

export { ShopifyApiError, shopifyFetch } from "./client";
export type { ShopifyFetchOptions, ShopifyGraphQLError } from "./client";

export {
  fetchCatalogProducts,
  fetchCollections,
  fetchProductByHandle,
  fetchSearchProducts,
  fetchShopInfo,
} from "./catalog";
export type { CatalogResult, DataSource, ProductDetailResult } from "./catalog";

export {
  SHOPIFY_CART_ID_KEY,
  addLinesToShopifyCart,
  applyShopifyDiscountCodes,
  clearCartId,
  createShopifyCart,
  fetchShopifyCart,
  getStoredCartId,
  removeShopifyCartLines,
  saveCartId,
  updateShopifyCartLines,
} from "./cart";
export type { CartMutationResult } from "./cart";

export {
  formatVariantLabel,
  inferCategory,
  mapShopifyCartLineToProduct,
  mapShopifyProductToStoreProduct,
} from "./mappers";

export type {
  ShopifyCart,
  ShopifyCartLine,
  ShopifyCollection,
  ShopifyDiscountCode,
  ShopifyImage,
  ShopifyMoney,
  ShopifyProduct,
  ShopifyProductOption,
  ShopifyProductVariant,
  ShopifyShopInfo,
  ShopifyUserError,
} from "./types";
