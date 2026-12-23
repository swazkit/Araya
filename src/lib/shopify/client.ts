import {
  getShopifyConfig,
  getShopifyEndpoint,
  isShopifyConfigured,
  type ShopifyConfig,
} from "./config";

export type ShopifyGraphQLError = {
  message: string;
  locations?: Array<{ line: number; column: number }>;
  path?: Array<string | number>;
  extensions?: Record<string, unknown>;
};

export class ShopifyApiError extends Error {
  readonly status?: number;
  readonly graphqlErrors?: ShopifyGraphQLError[];

  constructor(
    message: string,
    options?: { status?: number; graphqlErrors?: ShopifyGraphQLError[] },
  ) {
    super(message);
    this.name = "ShopifyApiError";
    if (options?.status !== undefined) {
      this.status = options.status;
    }
    if (options?.graphqlErrors !== undefined) {
      this.graphqlErrors = options.graphqlErrors;
    }
  }
}

export type ShopifyFetchOptions<TVariables> = {
  query: string;
  variables?: TVariables;
  config?: ShopifyConfig;
  buyerIp?: string;
  signal?: AbortSignal;
};

type ShopifyGraphQLResponse<TData> = {
  data?: TData;
  errors?: ShopifyGraphQLError[];
};

export async function shopifyFetch<TData, TVariables extends Record<string, unknown> = Record<string, unknown>>(
  options: ShopifyFetchOptions<TVariables>,
): Promise<TData> {
  const config = options.config ?? getShopifyConfig();

  if (!isShopifyConfigured(config)) {
    throw new ShopifyApiError(
      "Shopify Storefront API is not configured. Add VITE_SHOPIFY_STORE_DOMAIN and VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN to your .env file.",
    );
  }

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Accept: "application/json",
  };

  // Prefer server-only private token when executing on the server
  if (typeof window === "undefined" && config.privateAccessToken) {
    headers["Shopify-Storefront-Private-Token"] = config.privateAccessToken;
    if (options.buyerIp) {
      headers["Shopify-Storefront-Buyer-IP"] = options.buyerIp;
    }
  } else if (config.publicAccessToken) {
    headers["X-Shopify-Storefront-Access-Token"] = config.publicAccessToken;
  } else {
    throw new ShopifyApiError("Missing Shopify Storefront API access token.");
  }

  const fetchInit: RequestInit = {
    method: "POST",
    headers,
    body: JSON.stringify({
      query: options.query,
      variables: options.variables ?? {},
    }),
  };

  if (options.signal) {
    fetchInit.signal = options.signal;
  }

  const response = await fetch(getShopifyEndpoint(config), fetchInit);

  if (!response.ok) {
    let errorDetail = "";
    try {
      errorDetail = await response.text();
    } catch {
      // Ignore body parse failure
    }
    throw new ShopifyApiError(
      `Shopify API request failed (${response.status} ${response.statusText})${errorDetail ? `: ${errorDetail.slice(0, 300)}` : ""}`,
      { status: response.status },
    );
  }

  const payload = (await response.json()) as ShopifyGraphQLResponse<TData>;

  if (payload.errors && payload.errors.length > 0) {
    const message = payload.errors.map((err) => err.message).join(" | ");
    throw new ShopifyApiError(`Shopify GraphQL error: ${message}`, {
      graphqlErrors: payload.errors,
    });
  }

  if (!payload.data) {
    throw new ShopifyApiError("Shopify API returned an empty response payload.");
  }

  return payload.data;
}
