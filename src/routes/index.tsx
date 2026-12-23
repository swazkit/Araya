import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Feather } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductGrid, StorefrontFrame, useStorefrontMode } from "@/components/storefront";
import { formatPrice, products as localProducts } from "@/data/storefront";

const heroModel = { url: "/images/hero-model.jpg" };

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title:
          "ARAYA Fine Atelier | Demi-Fine Jewellery, 18K Gold Vermeil & Recycled Silver Heirlooms",
      },
      {
        name: "description",
        content:
          "Shop handcrafted demi-fine jewellery in certified recycled 925 sterling silver and 18-karat ethical gold vermeil. Discover hypoallergenic statement rings, tarnish-resistant chain necklaces, fluid cuffs, and pierce-free ear cuffs. Complimentary insured shipping across India.",
      },
      {
        name: "keywords",
        content:
          "demi-fine jewellery India, gold vermeil earrings, recycled sterling silver jewellery, hypoallergenic rings, pierce-free ear cuffs, luxury modern heirlooms atelier",
      },
      {
        property: "og:title",
        content:
          "ARAYA Fine Atelier | Demi-Fine Jewellery, 18K Gold Vermeil & Recycled Silver Heirlooms",
      },
      {
        property: "og:description",
        content:
          "Handcrafted demi-fine jewellery in recycled 925 sterling silver and thick 18K gold vermeil. Modern heirlooms designed for everyday luxury.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/images/hero-model.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "ARAYA Fine Atelier | Demi-Fine Jewellery & Modern Heirlooms",
      },
      {
        name: "twitter:description",
        content:
          "Handcrafted demi-fine jewellery in recycled 925 silver and 18K gold vermeil. Modern heirlooms sculpted for daily elegance.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const { catalogProducts } = useStorefrontMode();
  const displayProducts = catalogProducts.length > 0 ? catalogProducts : localProducts;
  const featured = displayProducts.slice(0, 4);

  const heroFeatured =
    displayProducts.find((item) => item.slug === "solis-wave-ring") ??
    displayProducts[0] ??
    localProducts[8];

  const findCategoryImage = (category: string, fallbackIndex: number) =>
    displayProducts.find((item) => item.category === category)?.image ??
    localProducts[fallbackIndex]?.image;

  const categoryItems = [
    { name: "Everyday rings", category: "Rings", image: findCategoryImage("Rings", 0) },
    {
      name: "Pierce-free cuffs",
      category: "Earrings",
      image:
        displayProducts.find((item) => item.slug.includes("cuff") && item.category === "Earrings")
          ?.image ?? localProducts[4]?.image,
    },
    {
      name: "Necklaces & pendants",
      category: "Necklaces",
      image: findCategoryImage("Necklaces", 2),
    },
    { name: "Gold & silver hoops", category: "Earrings", image: findCategoryImage("Earrings", 3) },
    { name: "Sculptural cuffs", category: "Cuffs", image: findCategoryImage("Cuffs", 1) },
  ];

  const featureCuffImage =
    displayProducts.find((item) => item.slug.includes("ear-cuff"))?.image ??
    localProducts[4]?.image;

  return (
    <StorefrontFrame>
      <section className="home-hero">
        <div className="home-hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">ARAYA fine atelier · demi-fine jewellery</p>
            <h1 className="display-title">
              Heirlooms for the <em>Modern Romantic.</em>
            </h1>
            <p className="hero-description">
              Handcrafted in certified recycled 925 sterling silver and thick 18-karat ethical gold
              vermeil. Sculpted for sensitive skin, everyday rituals, and enduring modern elegance.
            </p>
            <div className="hero-actions">
              <Button asChild className="store-button">
                <Link to="/collections/all">
                  Shop collection <ArrowRight />
                </Link>
              </Button>
              {heroFeatured && (
                <Button asChild variant="outline" className="store-button store-button-light">
                  <Link to="/products/$slug" params={{ slug: heroFeatured.slug }}>
                    Discover {heroFeatured.name}
                  </Link>
                </Button>
              )}
            </div>
            <div className="hero-stats">
              <div className="hero-stat">
                <strong>925</strong>
                <span>Recycled silver</span>
              </div>
              <div className="hero-stat">
                <strong>2.5 μm</strong>
                <span>Gold vermeil</span>
              </div>
              <div className="hero-stat">
                <strong>365 days</strong>
                <span>Atelier warranty</span>
              </div>
            </div>
          </div>
          <figure className="hero-visual">
            <img src={heroModel.url} alt="ARAYA gold jewellery, worn close to the heart" />
            {heroFeatured && (
              <figcaption className="hero-product-note">
                <div>
                  <span>Featured piece</span>
                  <strong>{heroFeatured.name}</strong>
                </div>
                <span className="hero-product-price">
                  {formatPrice(heroFeatured.price, heroFeatured.currencyCode)}
                </span>
              </figcaption>
            )}
          </figure>
        </div>
      </section>

      <section className="category-section">
        <div className="section-wrap">
          <div className="section-heading-row">
            <div>
              <p className="eyebrow">A little something for every day</p>
              <h2 className="section-title">Explore by Category</h2>
            </div>
            <p className="section-aside">
              Thoughtfully sculpted in small batches, each piece is designed to become part of your
              own story.
            </p>
          </div>
          <div className="category-grid">
            {categoryItems.map(
              (item) =>
                item.image && (
                  <Link
                    to="/collections/all"
                    search={{ category: item.category }}
                    className="category-tile"
                    key={item.name}
                  >
                    <span className="category-image">
                      <img src={item.image} alt="" loading="lazy" />
                    </span>
                    <span className="category-name">{item.name}</span>
                  </Link>
                ),
            )}
          </div>
        </div>
      </section>

      <section className="featured-section">
        <div className="section-wrap">
          <div className="section-heading-row">
            <div>
              <p className="eyebrow">Curated essentials</p>
              <h2 className="section-title">Modern Icons for Every Day</h2>
            </div>
            <Link to="/collections/all" className="section-link">
              View all pieces <ArrowRight />
            </Link>
          </div>
          <ProductGrid items={featured} />
        </div>
      </section>

      <section className="feature-split">
        <div className="section-wrap">
          <img
            className="feature-photo"
            src={featureCuffImage}
            alt="Sculptural, pierce-free silver ear cuff"
            loading="lazy"
          />
        </div>
        <div className="feature-copy">
          <p className="eyebrow">ARAYA innovation</p>
          <h2 className="feature-title">
            Pierce-free.
            <br />
            <em>Just Effortless Go.</em>
          </h2>
          <p>
            Quietly expressive demi-fine jewellery engineered for unpierced lobes and cartilage. Our
            hypoallergenic, pierce-free cuffs are precision-moulded for zero-pinch comfort and
            effortless ear stacking.
          </p>
          <div className="feature-points">
            <div className="feature-point">
              <span className="feature-point-mark">
                <Feather />
              </span>
              <div>
                <strong>Instant, pressure-free fit</strong>
                <span>Comfort-led forms that sit softly throughout the day.</span>
              </div>
            </div>
            <div className="feature-point">
              <span className="feature-point-mark">✧</span>
              <div>
                <strong>No new piercing needed</strong>
                <span>Simple silhouettes with an easy, considered hold.</span>
              </div>
            </div>
            <div className="feature-point">
              <span className="feature-point-mark">◎</span>
              <div>
                <strong>Made for stacking</strong>
                <span>Pair with your favourite hoops, cuffs, and ear stories.</span>
              </div>
            </div>
          </div>
          <Button asChild className="store-button">
            <Link to="/collections/all" search={{ category: "Earrings" }}>
              Shop pierce-free pieces <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>

      <section className="founder-section" id="story">
        <div className="founder-quote">
          <img
            className="founder-image"
            src={heroModel.url}
            alt="ARAYA atelier portrait"
            loading="lazy"
          />
          <div>
            <p className="quote-mark">“</p>
            <blockquote>
              I started ARAYA after rejecting the idea that precious things should be kept for
              special days. The most beautiful jewellery is the kind you reach for without thinking.
            </blockquote>
            <cite>
              Ananya · Founder &amp; Creative Director — Architecting conscious demi-fine jewellery
              with high-purity recycled metals and lasting heirloom design.
            </cite>
          </div>
        </div>
      </section>

      <section className="integrity-section">
        <div className="section-wrap">
          <div className="center-heading">
            <p className="eyebrow">Our commitment</p>
            <h2 className="section-title">Pure Integrity at Every Layer</h2>
          </div>
          <div className="integrity-grid">
            <Integrity
              icon="◎"
              title="Recycled Silver"
              text="Made with certified recycled 925 sterling silver, thoughtfully sourced and traceable."
            />
            <Integrity
              icon="◉"
              title="18K Gold Vermeil"
              text="A substantial 2.5-micron layer over solid silver for a lasting golden finish."
            />
            <Integrity
              icon="◇"
              title="Skin-kind & Considered"
              text="Nickel-conscious materials, made for comfort and designed to be worn close."
            />
            <Integrity
              icon="↺"
              title="Made to Be Kept"
              text="Carefully finished and supported by our one-year atelier warranty."
            />
          </div>
        </div>
      </section>

      <section className="reviews-home">
        <div className="section-wrap">
          <div className="section-heading-row">
            <div>
              <p className="eyebrow">Notes from our circle</p>
              <h2 className="section-title">Worn &amp; Revered Across India</h2>
            </div>
            <span className="rating-line">★★★★★ &nbsp; 4.9 / 5 from our collectors</span>
          </div>
          <div className="review-grid">
            <Review
              quote="The organic shape sits so naturally. I have worn it every day since it arrived."
              name="Priya R. · Bengaluru"
            />
            <Review
              quote="Four months of daily wear, zero tarnishing. It feels like something I will pass down."
              name="Radhika S. · Mumbai"
            />
            <Review
              quote="The packaging felt like a heritage atelier — thoughtful, beautiful, and made to keep."
              name="Kavya M. · New Delhi"
            />
          </div>
        </div>
      </section>

      <section className="newsletter-band">
        <p className="eyebrow">The collector's circle</p>
        <h2 className="section-title">Join The Collector’s Circle</h2>
        <p>Early access to limited pieces, atelier notes, and new heirlooms.</p>
      </section>
    </StorefrontFrame>
  );
}

function Integrity({ icon, title, text }: { icon: string; title: string; text: string }) {
  return (
    <article className="integrity-item">
      <span className="integrity-icon">{icon}</span>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

function Review({ quote, name }: { quote: string; name: string }) {
  return (
    <article className="review-card">
      <div className="review-stars">★★★★★</div>
      <blockquote>“{quote}”</blockquote>
      <cite>{name}</cite>
    </article>
  );
}
