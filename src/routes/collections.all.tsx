import { useMemo, useState, useEffect } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Check, Filter, RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { StorefrontFrame, ProductGrid, useStorefrontMode } from "@/components/storefront";
import {
  categories,
  filterAndSortProducts,
  getAvailableMaterials,
  type ProductCategory,
  type SortOption,
} from "@/data/storefront";

const packaging = { url: "/images/heirloom-packaging.jpg" };

type PriceRange = "all" | "under-1500" | "1500-2500" | "above-2500";

const validPriceRanges = new Set<string>(["all", "under-1500", "1500-2500", "above-2500"]);

type CollectionSearchParams = {
  q?: string | undefined;
  category?: string | undefined;
  sort?: string | undefined;
  material?: string | undefined;
  priceRange?: PriceRange | undefined;
};

export const Route = createFileRoute("/collections/all")({
  validateSearch: (search: Record<string, unknown>): CollectionSearchParams => {
    const rawPriceRange = search["priceRange"];
    return {
      q: typeof search["q"] === "string" ? search["q"] : "",
      category: typeof search["category"] === "string" ? search["category"] : "All",
      sort: typeof search["sort"] === "string" ? search["sort"] : "featured",
      material: typeof search["material"] === "string" ? search["material"] : "All",
      priceRange:
        typeof rawPriceRange === "string" && validPriceRanges.has(rawPriceRange)
          ? (rawPriceRange as PriceRange)
          : "all",
    };
  },
  head: () => ({
    meta: [
      {
        title: "Shop All Demi-Fine Jewellery | Rings, Hoops, Chains & Cuffs | ARAYA",
      },
      {
        name: "description",
        content:
          "Explore the complete ARAYA demi-fine jewellery catalogue. Handcrafted in certified recycled 925 sterling silver and thick 18-karat gold vermeil. Filter by category, metal purity, and price with complimentary pan-India insured delivery.",
      },
      {
        name: "keywords",
        content:
          "demi-fine rings, 18k gold vermeil earrings, recycled silver chains, hypoallergenic cuffs, jewellery collections India, ARAYA atelier",
      },
      {
        property: "og:title",
        content: "Shop All Demi-Fine Jewellery | Rings, Hoops, Chains & Cuffs | ARAYA",
      },
      {
        property: "og:description",
        content:
          "Handcrafted in certified recycled 925 sterling silver and 18K gold vermeil. Discover contemporary demi-fine jewellery from ARAYA.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/images/hero-model.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CollectionPage,
});

function CollectionPage() {
  const searchParams = Route.useSearch();
  const navigate = useNavigate();
  const { catalogProducts: products, isShopifyMode } = useStorefrontMode();
  const materials = useMemo(() => getAvailableMaterials(products), [products]);

  // Internal state initialized from URL search params
  const [query, setQuery] = useState(searchParams.q || "");
  const [category, setCategory] = useState<ProductCategory | "All">(
    (searchParams.category as ProductCategory | "All") || "All",
  );
  const [sort, setSort] = useState<SortOption>((searchParams.sort as SortOption) || "featured");
  const [material, setMaterial] = useState<string>(searchParams.material || "All");
  const [priceRange, setPriceRange] = useState<PriceRange>(
    (searchParams.priceRange as PriceRange) || "all",
  );
  const [inStockOnly, setInStockOnly] = useState(false);

  // Sync state if URL search changes externally
  useEffect(() => {
    if (searchParams.q !== undefined && searchParams.q !== query) setQuery(searchParams.q);
    if (searchParams.category && searchParams.category !== category) {
      setCategory(searchParams.category as ProductCategory | "All");
    }
    if (searchParams.sort && searchParams.sort !== sort) {
      setSort(searchParams.sort as SortOption);
    }
    if (searchParams.material && searchParams.material !== material) {
      setMaterial(searchParams.material);
    }
    if (searchParams.priceRange && searchParams.priceRange !== priceRange) {
      setPriceRange(searchParams.priceRange as PriceRange);
    }
  }, [
    searchParams.q,
    searchParams.category,
    searchParams.sort,
    searchParams.material,
    searchParams.priceRange,
    query,
    category,
    sort,
    material,
    priceRange,
  ]);

  // Keep URL updated smoothly
  const updateUrlParams = (updates: Partial<CollectionSearchParams>) => {
    navigate({
      to: "/collections/all",
      search: (prev) => ({
        ...prev,
        ...updates,
      }),
      replace: true,
    });
  };

  const handleQueryChange = (val: string) => {
    setQuery(val);
    updateUrlParams({ q: val || undefined });
  };

  const handleCategoryChange = (cat: ProductCategory | "All") => {
    setCategory(cat);
    updateUrlParams({ category: cat === "All" ? undefined : cat });
  };

  const handleSortChange = (newSort: SortOption) => {
    setSort(newSort);
    updateUrlParams({ sort: newSort === "featured" ? undefined : newSort });
  };

  const handleMaterialChange = (mat: string) => {
    setMaterial(mat);
    updateUrlParams({ material: mat === "All" ? undefined : mat });
  };

  const handlePriceRangeChange = (range: "all" | "under-1500" | "1500-2500" | "above-2500") => {
    setPriceRange(range);
    updateUrlParams({ priceRange: range === "all" ? undefined : range });
  };

  const clearAllFilters = () => {
    setQuery("");
    setCategory("All");
    setSort("featured");
    setMaterial("All");
    setPriceRange("all");
    setInStockOnly(false);
    navigate({
      to: "/collections/all",
      search: {},
      replace: true,
    });
  };

  // Filtered and sorted product list
  const filteredProducts = useMemo(() => {
    return filterAndSortProducts(products, {
      query,
      category,
      material,
      priceRange,
      inStockOnly,
      sort,
    });
  }, [query, category, material, priceRange, inStockOnly, sort]);

  const hasActiveFilters =
    Boolean(query) ||
    category !== "All" ||
    material !== "All" ||
    priceRange !== "all" ||
    inStockOnly ||
    sort !== "featured";

  return (
    <StorefrontFrame>
      <div className="section-wrap">
        <section className="page-title-block">
          <div>
            <p className="eyebrow">Curated catalogue 2026 · {products.length} limited releases</p>
            <h1 className="page-title">All Collections</h1>
            <p className="page-description">
              Thoughtfully sculpted in certified 925 recycled silver, thick 18K ethical gold
              vermeil, and hand-selected freshwater pearls. Hypoallergenic, tarnish-resistant, and
              curated for effortless daily luxury.
            </p>
          </div>
          <div className="certification-note">
            ◉ &nbsp; Hallmarked &amp; certified
            <br />
            BIS tested · 100% nickel-free
          </div>
        </section>

        {/* ================= Search & Filter Toolbar ================= */}
        <section className="collection-toolbar" aria-label="Product search and filters">
          {/* Top row: In-catalogue Search Bar */}
          <div className="mb-4">
            <div className="relative max-w-xl">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                value={query}
                onChange={(e) => handleQueryChange(e.target.value)}
                placeholder="Search jewellery by name, metal, style, or stone..."
                className="pl-10 pr-9 py-2 text-sm bg-card border-border rounded-md shadow-xs focus-visible:ring-ring"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => handleQueryChange("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-0.5"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Middle row: Category Tabs & Sort Select */}
          <div className="collection-toolbar-top">
            <div className="category-tabs" role="group" aria-label="Filter by collection">
              <Button
                size="sm"
                variant={category === "All" ? "default" : "ghost"}
                className="filter-button"
                onClick={() => handleCategoryChange("All")}
              >
                All ({products.length})
              </Button>
              {categories.map((item) => (
                <Button
                  key={item}
                  size="sm"
                  variant={category === item ? "default" : "ghost"}
                  className="filter-button"
                  onClick={() => handleCategoryChange(item)}
                >
                  {item}
                </Button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <label className="toolbar-sort">
                <span className="toolbar-label">Sort by:</span>
                <select
                  value={sort}
                  onChange={(event) => handleSortChange(event.target.value as SortOption)}
                  aria-label="Sort products"
                >
                  <option value="featured">Featured curations</option>
                  <option value="price-ascending">Price: low to high</option>
                  <option value="price-descending">Price: high to low</option>
                  <option value="name-asc">Name: A to Z</option>
                  <option value="name-desc">Name: Z to A</option>
                  <option value="bestseller">Bestsellers &amp; reviews</option>
                </select>
              </label>
            </div>
          </div>

          {/* Secondary Filter Controls */}
          <div className="collection-toolbar-bottom flex-wrap gap-3 pt-3">
            <div className="toolbar-filter-actions flex-wrap gap-2">
              {/* Material Selector */}
              <div className="inline-flex items-center gap-1.5 text-xs text-muted-foreground mr-1">
                <span>Metal:</span>
                <select
                  value={material}
                  onChange={(e) => handleMaterialChange(e.target.value)}
                  className="bg-card border border-border text-foreground rounded px-2 py-1 text-xs outline-none cursor-pointer"
                  aria-label="Filter by metal"
                >
                  <option value="All">All metals</option>
                  {materials.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Range Toggles */}
              <button
                type="button"
                className={`filter-toggle${priceRange === "under-1500" ? " is-active" : ""}`}
                onClick={() =>
                  handlePriceRangeChange(priceRange === "under-1500" ? "all" : "under-1500")
                }
                aria-pressed={priceRange === "under-1500"}
              >
                {priceRange === "under-1500" ? <Check /> : <SlidersHorizontal />} Under ₹1,500
              </button>
              <button
                type="button"
                className={`filter-toggle${priceRange === "1500-2500" ? " is-active" : ""}`}
                onClick={() =>
                  handlePriceRangeChange(priceRange === "1500-2500" ? "all" : "1500-2500")
                }
                aria-pressed={priceRange === "1500-2500"}
              >
                {priceRange === "1500-2500" ? <Check /> : <SlidersHorizontal />} ₹1,500 – ₹2,500
              </button>
              <button
                type="button"
                className={`filter-toggle${priceRange === "above-2500" ? " is-active" : ""}`}
                onClick={() =>
                  handlePriceRangeChange(priceRange === "above-2500" ? "all" : "above-2500")
                }
                aria-pressed={priceRange === "above-2500"}
              >
                {priceRange === "above-2500" ? <Check /> : <SlidersHorizontal />} Over ₹2,500
              </button>

              <button
                type="button"
                className={`filter-toggle${inStockOnly ? " is-active" : ""}`}
                onClick={() => setInStockOnly((active) => !active)}
                aria-pressed={inStockOnly}
              >
                {inStockOnly ? <Check /> : <Filter />} In stock only
              </button>
            </div>

            <div className="flex items-center gap-3 ml-auto">
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground font-medium underline underline-offset-4 cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" /> Reset all
                </button>
              )}
              <span className="results-count">
                Showing {filteredProducts.length} of {products.length} results
              </span>
            </div>
          </div>

          {/* Active Filter Chips */}
          {hasActiveFilters && (
            <div className="flex flex-wrap items-center gap-2 pt-2 text-xs">
              <span className="text-muted-foreground text-[11px] uppercase tracking-wider">
                Active filters:
              </span>
              {query && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary text-secondary-foreground">
                  &ldquo;{query}&rdquo;
                  <button
                    type="button"
                    onClick={() => handleQueryChange("")}
                    aria-label="Remove search filter"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              )}
              {category !== "All" && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary text-secondary-foreground">
                  Category: {category}
                  <button
                    type="button"
                    onClick={() => handleCategoryChange("All")}
                    aria-label="Remove category filter"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              )}
              {material !== "All" && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary text-secondary-foreground">
                  Metal: {material}
                  <button
                    type="button"
                    onClick={() => handleMaterialChange("All")}
                    aria-label="Remove metal filter"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              )}
              {priceRange !== "all" && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary text-secondary-foreground">
                  Price:{" "}
                  {priceRange === "under-1500"
                    ? "Under ₹1,500"
                    : priceRange === "1500-2500"
                      ? "₹1,500 – ₹2,500"
                      : "Over ₹2,500"}
                  <button
                    type="button"
                    onClick={() => handlePriceRangeChange("all")}
                    aria-label="Remove price filter"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              )}
              {inStockOnly && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary text-secondary-foreground">
                  In stock only
                  <button
                    type="button"
                    onClick={() => setInStockOnly(false)}
                    aria-label="Remove stock filter"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              )}
            </div>
          )}
        </section>

        {/* ================= Products Grid ================= */}
        <section className="collection-grid-wrap" aria-label="Collection products">
          {filteredProducts.length > 0 ? (
            <ProductGrid items={filteredProducts} />
          ) : isShopifyMode && products.length === 0 ? (
            <div className="text-center py-16 px-4 bg-card border border-border/50 rounded-lg my-8">
              <Search className="h-10 w-10 text-muted-foreground/60 mx-auto mb-3" />
              <h3 className="font-display text-2xl font-medium text-foreground">
                Your Shopify store is connected
              </h3>
              <p className="text-muted-foreground text-sm mt-1 max-w-md mx-auto">
                No active products are published to the Headless sales channel yet. Add or import{" "}
                <code>shopify/products-import.csv</code> in Shopify Admin and publish your pieces to
                see them appear here automatically.
              </p>
            </div>
          ) : (
            <div className="text-center py-16 px-4 bg-card border border-border/50 rounded-lg my-8">
              <Search className="h-10 w-10 text-muted-foreground/60 mx-auto mb-3" />
              <h3 className="font-display text-2xl font-medium text-foreground">
                No matching heirlooms found
              </h3>
              <p className="text-muted-foreground text-sm mt-1 max-w-md mx-auto">
                We couldn&rsquo;t find any pieces matching your current filters. Try searching for a
                different term, clearing filters, or exploring our full collection.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                <Button onClick={clearAllFilters} className="store-button">
                  <RotateCcw className="mr-1.5 h-4 w-4" /> Reset all filters
                </Button>
              </div>
            </div>
          )}
        </section>

        {/* Promotional and Craftsmanship Sections */}
        <section className="collection-promo">
          <div className="collection-promo-image">
            <img
              src={packaging.url}
              alt="ARAYA jewellery box and heirloom packaging"
              loading="lazy"
            />
            <span className="collection-promo-caption">Uncompromised ceremony</span>
          </div>
          <div className="collection-promo-copy">
            <p className="eyebrow">A tactile ritual</p>
            <h2>The Heirloom Standard</h2>
            <p>
              Every ARAYA treasure arrives encased in thoughtfully engineered, plastic-free
              protection intended to endure decades in your private vanity.
            </p>
            <div className="package-benefits">
              <div className="package-benefit">
                <strong>Unbleached linen box</strong>
                <span>Archival-grade cotton with hand-wrapped linen exterior.</span>
              </div>
              <div className="package-benefit">
                <strong>Microfibre pouch</strong>
                <span>Soft, anti-tarnish storage for safe transit.</span>
              </div>
              <div className="package-benefit">
                <strong>Authenticity card</strong>
                <span>Serialised details and a 365-day guarantee.</span>
              </div>
            </div>
          </div>
        </section>

        <section className="material-section">
          <div className="center-heading">
            <p className="eyebrow">Material integrity</p>
            <h2 className="section-title">Why 2.5-Micron Vermeil Outlives Flash Plating</h2>
            <p>
              Standard fashion jewellery uses flash gold coating less than 0.175 microns thick over
              cheap brass or nickel. ARAYA uses heavy electro-deposition over solid certified
              recycled 925 sterling silver.
            </p>
          </div>
          <div className="material-cards">
            <MaterialCard
              eyebrow="ARAYA standard"
              title="18K Gold Vermeil"
              detail="5× thicker than standard high-street gold plating. Made on a solid recycled silver core and backed by our one-year guarantee."
            />
            <MaterialCard
              eyebrow="Dermatological"
              title="Hypoallergenic certified"
              detail="Nickel-conscious, skin-kind materials formulated for sensitive skin and tested for everyday wear."
            />
            <MaterialCard
              eyebrow="Longevity ritual"
              title="Daily care & preservation"
              detail="Store dry in your microfibre pouch, apply fragrance before jewellery, and remove before bathing or swimming."
            />
          </div>
        </section>
      </div>
    </StorefrontFrame>
  );
}

function MaterialCard({
  eyebrow,
  title,
  detail,
}: {
  eyebrow: string;
  title: string;
  detail: string;
}) {
  return (
    <article className="material-card">
      <p className="small-label">{eyebrow}</p>
      <h3>{title}</h3>
      <div className="material-bar">2.5 microns · solid recycled 925 silver</div>
      <p>{detail}</p>
    </article>
  );
}
