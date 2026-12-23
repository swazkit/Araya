import { products as localProducts, type StoreProduct } from "@/data/storefront";
import { shopifyFetch } from "./client";
import { getShopifyConfig, isShopifyConfigured, type ShopifyConfig } from "./config";
import { mapShopifyProductToStoreProduct } from "./mappers";
import {
  GET_COLLECTIONS_QUERY,
  GET_PRODUCTS_QUERY,
  GET_PRODUCT_BY_HANDLE_QUERY,
  GET_PRODUCT_RECOMMENDATIONS_QUERY,
  GET_SHOP_INFO_QUERY,
  SEARCH_PRODUCTS_QUERY,
} from "./queries";
import type {
  ShopifyCollection,
  ShopifyPageInfo,
  ShopifyProduct,
  ShopifyShopInfo,
} from "./types";

export type DataSource = "shopify" | "local";

export type CatalogResult = {
  products: StoreProduct[];
  source: DataSource;
  currencyCode: string;
  error?: string;
};

export type ProductDetailResult = {
  product: StoreProduct | undefined;
  related: StoreProduct[];
  source: DataSource;
  currencyCode: string;
  error?: string;
};

type GetProductsResponse = {
  products: {
    pageInfo: ShopifyPageInfo;
    nodes: ShopifyProduct[];
  };
};

type GetProductByHandleResponse = {
  product: ShopifyProduct | null;
};

type GetProductRecommendationsResponse = {
  productRecommendations: ShopifyProduct[] | null;
};

type GetCollectionsResponse = {
  collections: {
    nodes: ShopifyCollection[];
  };
};

type SearchProductsResponse = {
  search: {
    nodes: ShopifyProduct[];
  };
};

type GetShopInfoResponse = {
  shop: ShopifyShopInfo;
};

function getContextVariables(config: ShopifyConfig) {
  return {
    country: config.countryCode,
    language: config.languageCode,
  };
}

/**
 * Fetches all active Shopify products (handles cursor pagination automatically).
 * Falls back gracefully to the curated local ARAYA catalog when Shopify isn't configured yet.
 */
export async function fetchCatalogProducts(options?: {
  config?: ShopifyConfig;
  maxPages?: number;
}): Promise<CatalogResult> {
  const config = options?.config ?? getShopifyConfig();

  if (!isShopifyConfigured(config)) {
    return {
      products: localProducts,
      source: "local",
      currencyCode: config.currencyCode,
    };
  }

  try {
    const allNodes: ShopifyProduct[] = [];
    let after: string | null = null;
    let hasNextPage = true;
    let page = 0;
    const maxPages = options?.maxPages ?? 10;

    while (hasNextPage && page < maxPages) {
      const data: GetProductsResponse = await shopifyFetch<GetProductsResponse>({
        query: GET_PRODUCTS_QUERY,
        variables: {
          first: 50,
          after,
          sortKey: "BEST_SELLING",
          reverse: false,
          ...getContextVariables(config),
        },
        config,
      });

      allNodes.push(...data.products.nodes);
      hasNextPage = data.products.pageInfo.hasNextPage;
      after = data.products.pageInfo.endCursor;
      page += 1;
    }

    const mapped = allNodes.map(mapShopifyProductToStoreProduct);
    const currencyCode = mapped[0]?.currencyCode ?? config.currencyCode;

    // If the Shopify store is connected but no products have been added/published yet,
    // keep showing empty array only if intentional — OR let the caller know via `source: "shopify"`.
    return {
      products: mapped,
      source: "shopify",
      currencyCode,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to fetch Shopify catalog.";
    console.error("[Shopify] fetchCatalogProducts failed, falling back to local catalog:", message);
    return {
      products: localProducts,
      source: "local",
      currencyCode: config.currencyCode,
      error: message,
    };
  }
}

/**
 * Fetches a single product by handle plus Shopify native recommendations.
 * Falls back gracefully to local catalog when Shopify is not yet configured.
 */
export async function fetchProductByHandle(
  handle: string,
  options?: { config?: ShopifyConfig },
): Promise<ProductDetailResult> {
  const config = options?.config ?? getShopifyConfig();

  if (!isShopifyConfigured(config)) {
    const product = localProducts.find((item) => item.slug === handle);
    const related = localProducts.filter((item) => item.slug !== handle).slice(0, 3);
    return {
      product,
      related,
      source: "local",
      currencyCode: config.currencyCode,
    };
  }

  try {
    const data = await shopifyFetch<GetProductByHandleResponse>({
      query: GET_PRODUCT_BY_HANDLE_QUERY,
      variables: {
        handle,
        ...getContextVariables(config),
      },
      config,
    });

    if (!data.product) {
      return {
        product: undefined,
        related: [],
        source: "shopify",
        currencyCode: config.currencyCode,
      };
    }

    const product = mapShopifyProductToStoreProduct(data.product);
    let related: StoreProduct[] = [];

    try {
      const recData = await shopifyFetch<GetProductRecommendationsResponse>({
        query: GET_PRODUCT_RECOMMENDATIONS_QUERY,
        variables: {
          productId: data.product.id,
          ...getContextVariables(config),
        },
        config,
      });
      related = (recData.productRecommendations ?? [])
        .filter((item) => item.handle !== handle)
        .slice(0, 3)
        .map(mapShopifyProductToStoreProduct);
    } catch {
      // Recommendations are optional; fall back to catalog peers below.
    }

    if (related.length === 0) {
      const fallbackCatalog = await fetchCatalogProducts({ config, maxPages: 1 });
      related = fallbackCatalog.products.filter((item) => item.slug !== handle).slice(0, 3);
    }

    return {
      product,
      related,
      source: "shopify",
      currencyCode: product.currencyCode ?? config.currencyCode,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to fetch Shopify product.";
    console.error("[Shopify] fetchProductByHandle failed:", message);
    const product = localProducts.find((item) => item.slug === handle);
    const related = localProducts.filter((item) => item.slug !== handle).slice(0, 3);
    return {
      product,
      related,
      source: "local",
      currencyCode: config.currencyCode,
      error: message,
    };
  }
}

export async function fetchSearchProducts(
  query: string,
  options?: { config?: ShopifyConfig; first?: number },
): Promise<CatalogResult> {
  const config = options?.config ?? getShopifyConfig();
  const cleanQuery = query.trim();

  if (!isShopifyConfigured(config)) {
    const q = cleanQuery.toLowerCase();
    const matched = q
      ? localProducts.filter(
          (item) =>
            item.name.toLowerCase().includes(q) ||
            item.description.toLowerCase().includes(q) ||
            item.category.toLowerCase().includes(q) ||
            item.material.toLowerCase().includes(q) ||
            item.badge.toLowerCase().includes(q),
        )
      : [];
    return {
      products: matched,
      source: "local",
      currencyCode: config.currencyCode,
    };
  }

  if (!cleanQuery) {
    return {
      products: [],
      source: "shopify",
      currencyCode: config.currencyCode,
    };
  }

  try {
    const data = await shopifyFetch<SearchProductsResponse>({
      query: SEARCH_PRODUCTS_QUERY,
      variables: {
        query: cleanQuery,
        first: options?.first ?? 12,
        ...getContextVariables(config),
      },
      config,
    });

    const mapped = data.search.nodes
      .filter((node) => Boolean(node && node.id && node.handle))
      .map(mapShopifyProductToStoreProduct);

    return {
      products: mapped,
      source: "shopify",
      currencyCode: mapped[0]?.currencyCode ?? config.currencyCode,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to search Shopify products.";
    console.error("[Shopify] fetchSearchProducts failed:", message);
    return {
      products: [],
      source: "shopify",
      currencyCode: config.currencyCode,
      error: message,
    };
  }
}

export async function fetchCollections(options?: {
  config?: ShopifyConfig;
}): Promise<ShopifyCollection[]> {
  const config = options?.config ?? getShopifyConfig();
  if (!isShopifyConfigured(config)) return [];

  try {
    const data = await shopifyFetch<GetCollectionsResponse>({
      query: GET_COLLECTIONS_QUERY,
      variables: {
        first: 20,
        ...getContextVariables(config),
      },
      config,
    });
    return data.collections.nodes;
  } catch (err) {
    console.error("[Shopify] fetchCollections failed:", err);
    return [];
  }
}

export async function fetchShopInfo(options?: {
  config?: ShopifyConfig;
}): Promise<ShopifyShopInfo | null> {
  const config = options?.config ?? getShopifyConfig();
  if (!isShopifyConfigured(config)) return null;

  const data = await shopifyFetch<GetShopInfoResponse>({
    query: GET_SHOP_INFO_QUERY,
    config,
  });

  return data.shop;
}
