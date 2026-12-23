export type ShopifyMoney = {
  amount: string;
  currencyCode: string;
};

export type ShopifyImage = {
  id?: string | null;
  url: string;
  altText: string | null;
  width?: number | null;
  height?: number | null;
};

export type ShopifySeo = {
  title: string | null;
  description: string | null;
};

export type ShopifyMetafield = {
  key: string;
  namespace: string;
  value: string;
  type: string;
};

export type ShopifySelectedOption = {
  name: string;
  value: string;
};

export type ShopifyProductOption = {
  id: string;
  name: string;
  values: string[];
};

export type ShopifyProductVariant = {
  id: string;
  title: string;
  availableForSale: boolean;
  quantityAvailable?: number | null;
  sku?: string | null;
  price: ShopifyMoney;
  compareAtPrice?: ShopifyMoney | null;
  selectedOptions: ShopifySelectedOption[];
  image?: ShopifyImage | null;
};

export type ShopifyCollectionSummary = {
  id: string;
  handle: string;
  title: string;
};

export type ShopifyCollection = {
  id: string;
  handle: string;
  title: string;
  description: string;
  image?: ShopifyImage | null;
  seo?: ShopifySeo | null;
};

export type ShopifyProduct = {
  id: string;
  handle: string;
  title: string;
  description: string;
  descriptionHtml: string;
  vendor: string;
  productType: string;
  tags: string[];
  availableForSale: boolean;
  featuredImage: ShopifyImage | null;
  images: {
    nodes: ShopifyImage[];
  };
  options: ShopifyProductOption[];
  priceRange: {
    minVariantPrice: ShopifyMoney;
    maxVariantPrice: ShopifyMoney;
  };
  variants: {
    nodes: ShopifyProductVariant[];
  };
  collections: {
    nodes: ShopifyCollectionSummary[];
  };
  seo: ShopifySeo;
  metafields?: Array<ShopifyMetafield | null> | null;
};

export type ShopifyPageInfo = {
  hasNextPage: boolean;
  endCursor: string | null;
};

export type ShopifyUserError = {
  field?: string[] | null;
  message: string;
  code?: string | null;
};

export type ShopifyCartLineMerchandise = {
  id: string;
  title: string;
  availableForSale: boolean;
  price: ShopifyMoney;
  compareAtPrice?: ShopifyMoney | null;
  selectedOptions: ShopifySelectedOption[];
  image?: ShopifyImage | null;
  product: {
    id: string;
    handle: string;
    title: string;
    productType: string;
    vendor: string;
    tags: string[];
    featuredImage: ShopifyImage | null;
    options?: ShopifyProductOption[];
  };
};

export type ShopifyCartLine = {
  id: string;
  quantity: number;
  merchandise: ShopifyCartLineMerchandise;
  cost: {
    amountPerQuantity: ShopifyMoney;
    totalAmount: ShopifyMoney;
    subtotalAmount: ShopifyMoney;
    compareAtAmountPerQuantity?: ShopifyMoney | null;
  };
};

export type ShopifyDiscountCode = {
  code: string;
  applicable: boolean;
};

export type ShopifyCart = {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  note?: string | null;
  discountCodes: ShopifyDiscountCode[];
  cost: {
    subtotalAmount: ShopifyMoney;
    totalAmount: ShopifyMoney;
    totalTaxAmount?: ShopifyMoney | null;
    totalDutyAmount?: ShopifyMoney | null;
  };
  lines: {
    nodes: ShopifyCartLine[];
  };
};

export type ShopifyShopInfo = {
  name: string;
  description: string | null;
  primaryDomain: {
    url: string;
    host: string;
  };
  paymentSettings: {
    currencyCode: string;
    acceptedCardBrands: string[];
  };
  shipsToCountries?: string[];
};
