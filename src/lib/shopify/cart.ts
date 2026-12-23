import { shopifyFetch } from "./client";
import { getShopifyConfig, type ShopifyConfig } from "./config";
import {
  ADD_CART_LINES_MUTATION,
  CREATE_CART_MUTATION,
  GET_CART_QUERY,
  REMOVE_CART_LINES_MUTATION,
  UPDATE_CART_DISCOUNT_CODES_MUTATION,
  UPDATE_CART_LINES_MUTATION,
} from "./queries";
import type { ShopifyCart, ShopifyUserError } from "./types";

export const SHOPIFY_CART_ID_KEY = "araya_shopify_cart_id";

export type CartMutationResult = {
  cart: ShopifyCart | null;
  userErrors: ShopifyUserError[];
};

function getContextVariables(config: ShopifyConfig) {
  return {
    country: config.countryCode,
    language: config.languageCode,
  };
}

export function getStoredCartId(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(SHOPIFY_CART_ID_KEY);
  } catch {
    return null;
  }
}

export function saveCartId(cartId: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(SHOPIFY_CART_ID_KEY, cartId);
  } catch {
    // Ignore storage errors (private browsing, quota exceeded)
  }
}

export function clearCartId(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(SHOPIFY_CART_ID_KEY);
  } catch {
    // Ignore
  }
}

export async function fetchShopifyCart(
  cartId: string,
  config: ShopifyConfig = getShopifyConfig(),
): Promise<ShopifyCart | null> {
  const data = await shopifyFetch<{ cart: ShopifyCart | null }>({
    query: GET_CART_QUERY,
    variables: {
      cartId,
      ...getContextVariables(config),
    },
    config,
  });

  if (!data.cart) {
    clearCartId();
  }
  return data.cart;
}

export async function createShopifyCart(
  lines: Array<{ merchandiseId: string; quantity: number }> = [],
  config: ShopifyConfig = getShopifyConfig(),
): Promise<CartMutationResult> {
  const data = await shopifyFetch<{
    cartCreate: {
      cart: ShopifyCart | null;
      userErrors: ShopifyUserError[];
    };
  }>({
    query: CREATE_CART_MUTATION,
    variables: {
      input: {
        lines,
        buyerIdentity: {
          countryCode: config.countryCode,
        },
      },
      ...getContextVariables(config),
    },
    config,
  });

  const { cart, userErrors } = data.cartCreate;
  if (cart?.id) {
    saveCartId(cart.id);
  }
  return { cart, userErrors };
}

export async function addLinesToShopifyCart(
  cartId: string,
  lines: Array<{ merchandiseId: string; quantity: number }>,
  config: ShopifyConfig = getShopifyConfig(),
): Promise<CartMutationResult> {
  const data = await shopifyFetch<{
    cartLinesAdd: {
      cart: ShopifyCart | null;
      userErrors: ShopifyUserError[];
    };
  }>({
    query: ADD_CART_LINES_MUTATION,
    variables: {
      cartId,
      lines,
      ...getContextVariables(config),
    },
    config,
  });

  return data.cartLinesAdd;
}

export async function updateShopifyCartLines(
  cartId: string,
  lines: Array<{ id: string; quantity: number }>,
  config: ShopifyConfig = getShopifyConfig(),
): Promise<CartMutationResult> {
  const data = await shopifyFetch<{
    cartLinesUpdate: {
      cart: ShopifyCart | null;
      userErrors: ShopifyUserError[];
    };
  }>({
    query: UPDATE_CART_LINES_MUTATION,
    variables: {
      cartId,
      lines,
      ...getContextVariables(config),
    },
    config,
  });

  return data.cartLinesUpdate;
}

export async function removeShopifyCartLines(
  cartId: string,
  lineIds: string[],
  config: ShopifyConfig = getShopifyConfig(),
): Promise<CartMutationResult> {
  const data = await shopifyFetch<{
    cartLinesRemove: {
      cart: ShopifyCart | null;
      userErrors: ShopifyUserError[];
    };
  }>({
    query: REMOVE_CART_LINES_MUTATION,
    variables: {
      cartId,
      lineIds,
      ...getContextVariables(config),
    },
    config,
  });

  return data.cartLinesRemove;
}

export async function applyShopifyDiscountCodes(
  cartId: string,
  discountCodes: string[],
  config: ShopifyConfig = getShopifyConfig(),
): Promise<CartMutationResult> {
  const data = await shopifyFetch<{
    cartDiscountCodesUpdate: {
      cart: ShopifyCart | null;
      userErrors: ShopifyUserError[];
    };
  }>({
    query: UPDATE_CART_DISCOUNT_CODES_MUTATION,
    variables: {
      cartId,
      discountCodes,
      ...getContextVariables(config),
    },
    config,
  });

  return data.cartDiscountCodesUpdate;
}
