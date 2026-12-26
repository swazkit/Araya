export type ProductCategory = "Earrings" | "Necklaces" | "Cuffs" | "Rings" | "Bracelets";

export type ProductSelectedOption = {
  name: string;
  value: string;
};

export type ProductOption = {
  name: string;
  values: string[];
};

export type ProductImage = {
  url: string;
  altText: string;
};

export type ProductVariant = {
  id: string;
  title: string;
  price: number;
  compareAtPrice?: number;
  availableForSale: boolean;
  quantityAvailable?: number;
  sku?: string;
  selectedOptions: ProductSelectedOption[];
  image?: string;
};

export type StoreProduct = {
  slug: string;
  name: string;
  category: ProductCategory;
  image: string;
  images?: ProductImage[];
  material: string;
  badge: string;
  price: number;
  compareAtPrice?: number;
  currencyCode?: string;
  description: string;
  descriptionHtml?: string;
  fit: string;
  rating?: number;
  reviewsCount?: number;
  inStock?: boolean;
  tags?: string[];
  vendor?: string;
  shopifyId?: string;
  defaultVariantId?: string;
  options?: ProductOption[];
  variants?: ProductVariant[];
  seo?: {
    title?: string;
    description?: string;
  };
};

export const products: StoreProduct[] = [];

export const categories: ProductCategory[] = [
  "Earrings",
  "Cuffs",
  "Necklaces",
  "Rings",
  "Bracelets",
];

export const materials: string[] = [
  "18K Gold Vermeil",
  "925 Sterling Silver",
  "Solid 925 Silver",
  "Cultured Freshwater Pearl",
];

export function formatPrice(price: number, currencyCode = "INR") {
  const locale = currencyCode === "INR" ? "en-IN" : "en-US";
  const hasDecimals = currencyCode !== "INR" && !Number.isInteger(price);
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: currencyCode,
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: hasDecimals ? 2 : 0,
  }).format(price);
}

export function getProduct(slug: string, catalog: StoreProduct[] = products) {
  return catalog.find((product) => product.slug === slug);
}

/**
 * Returns the unique list of available materials from a product list,
 * falling back to the curated atelier list when empty.
 */
export function getAvailableMaterials(catalog: StoreProduct[]): string[] {
  const set = new Set<string>();
  for (const item of catalog) {
    if (item.material && item.material.trim().length > 0) {
      set.add(item.material.trim());
    }
  }
  return set.size > 0 ? Array.from(set) : materials;
}

export type SortOption =
  "featured" | "price-ascending" | "price-descending" | "name-asc" | "name-desc" | "bestseller";

export type FilterOptions = {
  query?: string;
  category?: ProductCategory | "All";
  material?: string | "All";
  priceRange?: "all" | "under-1500" | "1500-2500" | "above-2500";
  inStockOnly?: boolean;
  sort?: SortOption;
};

export function filterAndSortProducts(
  items: StoreProduct[],
  options: FilterOptions = {},
): StoreProduct[] {
  const {
    query = "",
    category = "All",
    material = "All",
    priceRange = "all",
    inStockOnly = false,
    sort = "featured",
  } = options;

  let result = items.slice();

  // Search filter
  const cleanQuery = query.trim().toLowerCase();
  if (cleanQuery) {
    result = result.filter((item) => {
      return (
        item.name.toLowerCase().includes(cleanQuery) ||
        item.description.toLowerCase().includes(cleanQuery) ||
        item.category.toLowerCase().includes(cleanQuery) ||
        item.material.toLowerCase().includes(cleanQuery) ||
        item.badge.toLowerCase().includes(cleanQuery)
      );
    });
  }

  // Category filter
  if (category && category !== "All") {
    result = result.filter((item) => item.category === category);
  }

  // Material filter
  if (material && material !== "All") {
    result = result.filter((item) => item.material.toLowerCase().includes(material.toLowerCase()));
  }

  // Price range filter
  if (priceRange === "under-1500") {
    result = result.filter((item) => item.price < 1500);
  } else if (priceRange === "1500-2500") {
    result = result.filter((item) => item.price >= 1500 && item.price <= 2500);
  } else if (priceRange === "above-2500") {
    result = result.filter((item) => item.price > 2500);
  }

  // In-stock filter
  if (inStockOnly) {
    result = result.filter((item) => item.inStock !== false);
  }

  // Sorting
  switch (sort) {
    case "price-ascending":
      result.sort((a, b) => a.price - b.price);
      break;
    case "price-descending":
      result.sort((a, b) => b.price - a.price);
      break;
    case "name-asc":
      result.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "name-desc":
      result.sort((a, b) => b.name.localeCompare(a.name));
      break;
    case "bestseller":
      result.sort((a, b) => (b.reviewsCount ?? 0) - (a.reviewsCount ?? 0));
      break;
    case "featured":
    default:
      // Preserve original editorial order
      break;
  }

  return result;
}
