import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { filterAndSortProducts, type StoreProduct } from "@/data/storefront";

const sampleProducts: StoreProduct[] = [
  {
    slug: "travertine-signet-ring",
    name: "The Travertine Signet Ring",
    category: "Rings",
    image: "/images/signet-ring.jpg",
    material: "18K Gold Vermeil",
    badge: "Signature",
    price: 2450,
    description: "Sculptural signet ring.",
    fit: "Sizes 5–8",
    inStock: true,
  },
  {
    slug: "solis-wave-ring",
    name: "The Solis Wave Ring",
    category: "Rings",
    image: "/images/solis-wave-ring.jpg",
    material: "18K Gold Vermeil",
    badge: "Featured",
    price: 2850,
    description: "Wave statement ring.",
    fit: "Sizes 5–9",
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
    description: "No-piercing ear cuff.",
    fit: "No piercing needed",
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
    description: "Double-contour ring.",
    fit: "Sizes 6–8",
    inStock: true,
  },
];

describe("App routing", () => {
  const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

  const routesToTest = [
    "/",
    "/collections/all",
    "/products/solis-wave-ring",
    "/wishlist",
    "/checkout",
    "/story",
    "/care",
    "/sizing",
    "/shipping",
    "/guarantee",
    "/privacy",
    "/terms",
  ];

  routesToTest.forEach((path) => {
    it(`matches a page for ${path} without falling back to not found`, () => {
      const matches = router.matchRoutes(path);
      expect(matches.length).toBeGreaterThan(0);
      expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
    });
  });
});

describe("Storefront Search and Filter System", () => {
  it("filters products by search keyword", () => {
    const results = filterAndSortProducts(sampleProducts, { query: "signet" });
    expect(results.length).toBe(1);
    expect(results[0]?.slug).toBe("travertine-signet-ring");
  });

  it("filters products by category", () => {
    const rings = filterAndSortProducts(sampleProducts, { category: "Rings" });
    expect(rings.every((p) => p.category === "Rings")).toBe(true);
    expect(rings.length).toBeGreaterThanOrEqual(3);
  });

  it("filters products by price range", () => {
    const budget = filterAndSortProducts(sampleProducts, { priceRange: "under-1500" });
    expect(budget.every((p) => p.price < 1500)).toBe(true);
  });

  it("sorts products by price low to high", () => {
    const sorted = filterAndSortProducts(sampleProducts, { sort: "price-ascending" });
    for (let i = 0; i < sorted.length - 1; i++) {
      expect(sorted[i]!.price).toBeLessThanOrEqual(sorted[i + 1]!.price);
    }
  });

  it("sorts products by price high to low", () => {
    const sorted = filterAndSortProducts(sampleProducts, { sort: "price-descending" });
    for (let i = 0; i < sorted.length - 1; i++) {
      expect(sorted[i]!.price).toBeGreaterThanOrEqual(sorted[i + 1]!.price);
    }
  });

  it("sorts products alphabetically by name", () => {
    const sorted = filterAndSortProducts(sampleProducts, { sort: "name-asc" });
    for (let i = 0; i < sorted.length - 1; i++) {
      expect(sorted[i]!.name.localeCompare(sorted[i + 1]!.name)).toBeLessThanOrEqual(0);
    }
  });
});
