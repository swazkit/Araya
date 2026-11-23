import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Check, Heart, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StorefrontFrame, ProductGrid } from "@/components/storefront";
import { categories, products, type ProductCategory, type StoreProduct } from "@/data/storefront";
import packaging from "@/assets/heirloom-packaging.jpg.asset.json";

export const Route = createFileRoute("/collections/all")({
  head: () => ({
    meta: [
      { title: "All Collections | ARAYA Fine Atelier" },
      { name: "description", content: "Shop ARAYA's demi-fine rings, earrings, necklaces, and sculptural cuffs in recycled silver and 18K gold vermeil." },
      { property: "og:title", content: "All Collections | ARAYA Fine Atelier" },
      { property: "og:description", content: "Shop ARAYA's demi-fine rings, earrings, necklaces, and sculptural cuffs in recycled silver and 18K gold vermeil." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CollectionPage,
});

type SortMode = "featured" | "price-ascending" | "price-descending" | "name";

function CollectionPage() {
  const [category, setCategory] = useState<ProductCategory | "All">("All");
  const [under2500, setUnder2500] = useState(false);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState<SortMode>("featured");
  const collectionProducts = products.filter((product) => product.slug !== "solis-wave-ring");
  const filteredProducts = useMemo(() => {
    let visible = collectionProducts.filter((product) => category === "All" || product.category === category);
    if (under2500) visible = visible.filter((product) => product.price < 2500);
    if (inStockOnly) visible = visible.filter((product) => product.price > 0);
    const sorted = [...visible];
    if (sort === "price-ascending") sorted.sort((a, b) => a.price - b.price);
    if (sort === "price-descending") sorted.sort((a, b) => b.price - a.price);
    if (sort === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));
    return sorted;
  }, [category, collectionProducts, inStockOnly, sort, under2500]);

  return (
    <StorefrontFrame>
      <div className="section-wrap">
        <section className="page-title-block">
          <div>
            <p className="eyebrow">Curated catalogue 2026 · 8 limited releases</p>
            <h1 className="page-title">All Collections</h1>
            <p className="page-description">Thoughtfully sculpted in 925 recycled silver, 18K ethical gold vermeil, and genuine baroque pearls.</p>
          </div>
          <div className="certification-note">◉ &nbsp; Hallmarked &amp; certified<br />BIS tested · 100% nickel-free</div>
        </section>

        <section className="collection-toolbar" aria-label="Product filters">
          <div className="collection-toolbar-top">
            <div className="category-tabs" role="group" aria-label="Filter by collection">
              <Button size="sm" variant={category === "All" ? "default" : "ghost"} className="filter-button" onClick={() => setCategory("All")}>All ({collectionProducts.length})</Button>
              {categories.map((item) => <Button key={item} size="sm" variant={category === item ? "default" : "ghost"} className="filter-button" onClick={() => setCategory(item)}>{item}</Button>)}
            </div>
            <label className="toolbar-sort"><span className="toolbar-label">Sort by:</span>
              <select value={sort} onChange={(event) => setSort(event.target.value as SortMode)} aria-label="Sort products">
                <option value="featured">Featured curations</option>
                <option value="price-ascending">Price: low to high</option>
                <option value="price-descending">Price: high to low</option>
                <option value="name">Name</option>
              </select>
            </label>
          </div>
          <div className="collection-toolbar-bottom">
            <div className="toolbar-filter-actions">
              <button type="button" className={`filter-toggle${under2500 ? " is-active" : ""}`} onClick={() => setUnder2500((active) => !active)} aria-pressed={under2500}>
                {under2500 ? <Check /> : <SlidersHorizontal />} Price: under ₹2,500
              </button>
              <button type="button" className={`filter-toggle${inStockOnly ? " is-active" : ""}`} onClick={() => setInStockOnly((active) => !active)} aria-pressed={inStockOnly}>
                {inStockOnly ? <Check /> : <Heart />} In stock only
              </button>
            </div>
            <span className="results-count">Showing {filteredProducts.length} of {collectionProducts.length} results</span>
          </div>
        </section>

        <section className="collection-grid-wrap" aria-label="Collection products">
          {filteredProducts.length > 0 ? <ProductGrid items={filteredProducts} /> : <p className="empty-results">No pieces match those filters.</p>}
        </section>

        <section className="collection-promo">
          <div className="collection-promo-image">
            <img src={packaging.url} alt="ARAYA jewellery box and heirloom packaging" loading="lazy" />
            <span className="collection-promo-caption">Uncompromised ceremony</span>
          </div>
          <div className="collection-promo-copy">
            <p className="eyebrow">A tactile ritual</p>
            <h2>The Heirloom Standard</h2>
            <p>Every ARAYA treasure arrives encased in thoughtfully engineered, plastic-free protection intended to endure decades in your private vanity.</p>
            <div className="package-benefits">
              <div className="package-benefit"><strong>Unbleached linen box</strong><span>Archival-grade cotton with hand-wrapped linen exterior.</span></div>
              <div className="package-benefit"><strong>Microfibre pouch</strong><span>Soft, anti-tarnish storage for safe transit.</span></div>
              <div className="package-benefit"><strong>Authenticity card</strong><span>Serialised details and a 365-day guarantee.</span></div>
            </div>
          </div>
        </section>

        <section className="material-section">
          <div className="center-heading">
            <p className="eyebrow">Material integrity</p>
            <h2 className="section-title">Why 2.5-Micron Vermeil Outlives Flash Plating</h2>
            <p>Standard fashion jewellery uses flash gold coating less than 0.175 microns thick over cheap brass or nickel. ARAYA uses heavy electro-deposition over solid certified recycled 925 sterling silver.</p>
          </div>
          <div className="material-cards">
            <MaterialCard eyebrow="ARAYA standard" title="18K Gold Vermeil" detail="5× thicker than standard high-street gold plating. Made on a solid recycled silver core and backed by our one-year guarantee." />
            <MaterialCard eyebrow="Dermatological" title="Hypoallergenic certified" detail="Nickel-conscious, skin-kind materials formulated for sensitive skin and tested for everyday wear." />
            <MaterialCard eyebrow="Longevity ritual" title="Daily care & preservation" detail="Store dry in your microfibre pouch, apply fragrance before jewellery, and remove before bathing or swimming." />
          </div>
        </section>
      </div>
    </StorefrontFrame>
  );
}

function MaterialCard({ eyebrow, title, detail }: { eyebrow: string; title: string; detail: string }) {
  return <article className="material-card"><p className="small-label">{eyebrow}</p><h3>{title}</h3><div className="material-bar">2.5 microns · solid recycled 925 silver</div><p>{detail}</p></article>;
}

void (null as StoreProduct | null);