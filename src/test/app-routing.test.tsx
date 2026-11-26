import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { filterAndSortProducts, products } from "@/data/storefront";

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
    const results = filterAndSortProducts(products, { query: "signet" });
    expect(results.length).toBe(1);
    expect(results[0].slug).toBe("travertine-signet-ring");
  });

  it("filters products by category", () => {
    const rings = filterAndSortProducts(products, { category: "Rings" });
    expect(rings.every((p) => p.category === "Rings")).toBe(true);
    expect(rings.length).toBeGreaterThanOrEqual(3);
  });

  it("filters products by price range", () => {
    const budget = filterAndSortProducts(products, { priceRange: "under-1500" });
    expect(budget.every((p) => p.price < 1500)).toBe(true);
  });

  it("sorts products by price low to high", () => {
    const sorted = filterAndSortProducts(products, { sort: "price-ascending" });
    for (let i = 0; i < sorted.length - 1; i++) {
      expect(sorted[i].price).toBeLessThanOrEqual(sorted[i + 1].price);
    }
  });

  it("sorts products by price high to low", () => {
    const sorted = filterAndSortProducts(products, { sort: "price-descending" });
    for (let i = 0; i < sorted.length - 1; i++) {
      expect(sorted[i].price).toBeGreaterThanOrEqual(sorted[i + 1].price);
    }
  });

  it("sorts products alphabetically by name", () => {
    const sorted = filterAndSortProducts(products, { sort: "name-asc" });
    for (let i = 0; i < sorted.length - 1; i++) {
      expect(sorted[i].name.localeCompare(sorted[i + 1].name)).toBeLessThanOrEqual(0);
    }
  });
});
