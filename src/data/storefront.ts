export type ProductCategory = "Earrings" | "Necklaces" | "Cuffs" | "Rings" | "Bracelets";

export type StoreProduct = {
  slug: string;
  name: string;
  category: ProductCategory;
  image: string;
  material: string;
  badge: string;
  price: number;
  description: string;
  fit: string;
  rating?: number;
  reviewsCount?: number;
  inStock?: boolean;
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
    description: "A sculptural signet with the quiet character of a found heirloom.",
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
    description: "An easy, fluid cuff shaped by the rhythm of a single line.",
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
    description: "A close-to-the-skin chain with a supple, liquid finish.",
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
    description: "Softly irregular hoops with a little golden warmth.",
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
    description: "A tactile ear cuff that slips on without a piercing.",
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
    description: "A one-of-a-kind freshwater pearl, softly suspended on a fine chain.",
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
    description: "A finely textured chain that catches the light from every angle.",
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
    description: "Two polished curves meet in an understated sculptural band.",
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
      "A sculptural, hand-finished wave in recycled 925 sterling silver, dipped in 2.5 microns of 18K gold vermeil.",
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
    description: "A fine, fluid bracelet interwoven with polished gold links for everyday wear.",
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

export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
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
