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

export const products: StoreProduct[] = [
  {
    slug: "travertine-signet-ring",
    name: "The Travertine Signet Ring",
    category: "Rings",
    image: "/images/signet-ring.jpg",
    material: "18K Gold Vermeil",
    badge: "Signature",
    price: 2450,
    description:
      "A modern sculptural signet ring sculpted in certified recycled 925 sterling silver and plated with heavy 2.5-micron 18K gold vermeil. Features a tactile architectural face with smooth bevelled contours, engineered for comfortable everyday stacking and sensitive skin.",
    fit: "Sizes 5–8",
    rating: 4.9,
    reviewsCount: 142,
    inStock: true,
  },
  {
    slug: "sculptural-wave-cuff",
    name: "Sculptural Wave Cuff",
    category: "Cuffs",
    image: "/images/wave-cuff.jpg",
    material: "925 Sterling Silver",
    badge: "Sculptural",
    price: 1850,
    description:
      "An ergonomic open-silhouette cuff bracelet sculpted from high-purity recycled 925 sterling silver. Hand-finished with mirror-polished fluidity, this hypoallergenic silver cuff adjusts seamlessly to wrists for effortless daily luxury.",
    fit: "Comfort fit · adjustable",
    rating: 4.8,
    reviewsCount: 96,
    inStock: true,
  },
  {
    slug: "herringbone-fluid-chain",
    name: "Herringbone Fluid Chain",
    category: "Necklaces",
    image: "/images/herringbone-chain.jpg",
    material: "925 Sterling Silver",
    badge: "Classic",
    price: 1650,
    description:
      "An ultra-flat herringbone liquid chain necklace crafted in recycled 925 sterling silver. Designed to lie flush against collarbones with a supple silk-like drape, making it an essential tarnish-resistant foundation piece for layering.",
    fit: "16 in · 18 in",
    rating: 4.9,
    reviewsCount: 118,
    inStock: true,
  },
  {
    slug: "fluid-molten-hoops",
    name: "Fluid Molten Hoops",
    category: "Earrings",
    image: "/images/molten-hoops.jpg",
    material: "18K Gold Vermeil",
    badge: "Bestseller",
    price: 1250,
    description:
      "Artisanal molten gold hoop earrings hand-cast in recycled 925 sterling silver and finished in a radiant 18K gold vermeil coat. Lightweight, hollow-form construction guarantees all-day comfort without earlobe pulling.",
    fit: "Lightweight · pair",
    rating: 5.0,
    reviewsCount: 204,
    inStock: true,
  },
  {
    slug: "ribbed-pierce-free-ear-cuff",
    name: "Ribbed Pierce-Free Ear Cuff",
    category: "Earrings",
    image: "/images/ear-cuff.jpg",
    material: "Solid 925 Silver",
    badge: "Pierce-free",
    price: 950,
    description:
      "A comfort-fit, no-piercing ribbed ear cuff crafted from solid recycled 925 sterling silver. Slips effortlessly over the ear cartilage with zero pinch or pressure, creating an instant stacked ear look.",
    fit: "No piercing needed",
    rating: 4.7,
    reviewsCount: 88,
    inStock: true,
  },
  {
    slug: "baroque-pearl-droplet-pendant",
    name: "Baroque Pearl Droplet Pendant",
    category: "Necklaces",
    image: "/images/pearl-pendant.jpg",
    material: "Cultured Freshwater Pearl",
    badge: "Unique gem",
    price: 2150,
    description:
      "An organically irregular genuine freshwater baroque pearl softly suspended from a delicate 18K gold vermeil box chain. Each lustrous natural pearl is hand-selected for unique iridescence and timeless atelier elegance.",
    fit: "Natural pearl silhouette",
    rating: 4.9,
    reviewsCount: 164,
    inStock: true,
  },
  {
    slug: "diamond-cut-rope-chain",
    name: "Diamond-Cut Rope Chain",
    category: "Necklaces",
    image: "/images/rope-chain.jpg",
    material: "925 Sterling Silver",
    badge: "Everyday",
    price: 1100,
    description:
      "A classic diamond-cut rope chain necklace precision-crafted in solid recycled 925 sterling silver. Micro-faceted interlocking links catch ambient light from every angle, offering durable, waterproof daily wear.",
    fit: "Essential foundation layer",
    rating: 4.8,
    reviewsCount: 76,
    inStock: true,
  },
  {
    slug: "dual-contour-sculpted-band",
    name: "Dual Contour Sculpted Band",
    category: "Rings",
    image: "/images/contour-band.jpg",
    material: "18K Gold Vermeil",
    badge: "Modern heirloom",
    price: 1350,
    description:
      "An architectural double-contour crossover band ring hand-finished in 18K gold vermeil over recycled silver. Two intertwining minimalist curves create the illusion of a curated ring stack in one sleek, comfortable silhouette.",
    fit: "Sizes 6–8",
    rating: 4.8,
    reviewsCount: 92,
    inStock: true,
  },
  {
    slug: "solis-wave-ring",
    name: "The Solis Wave Ring",
    category: "Rings",
    image: "/images/solis-wave-ring.jpg",
    material: "18K Gold Vermeil · 925 Silver",
    badge: "Featured piece",
    price: 2850,
    description:
      "ARAYA's signature heirloom statement piece: an undulating oceanic wave sculpted in recycled 925 sterling silver and dipped in a rich 2.5-micron 18K gold vermeil coating. Hypoallergenic, nickel-free, and sculpted for comfortable daily wear.",
    fit: "Sizes 5–9",
    rating: 4.9,
    reviewsCount: 128,
    inStock: true,
  },
  {
    slug: "celestial-cable-bracelet",
    name: "Celestial Petite Cable Bracelet",
    category: "Bracelets",
    image: "/images/cable-bracelet.jpg",
    material: "18K Gold Vermeil",
    badge: "Delicate",
    price: 1750,
    description:
      "A whisper-light delicate cable chain bracelet hand-finished in warm 18K gold vermeil. Includes an adjustable 1-inch extender and secure lobster clasp, ideal for minimalists and layered wristwear.",
    fit: "6.5 in with 1 in extender",
    rating: 4.9,
    reviewsCount: 65,
    inStock: true,
  },
];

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
