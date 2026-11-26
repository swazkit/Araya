import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Feather } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductGrid, StorefrontFrame } from "@/components/storefront";
import { products } from "@/data/storefront";

const heroModel = { url: "/images/hero-model.jpg" };

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ARAYA | Heirlooms for the Modern Romantic" },
      {
        name: "description",
        content:
          "Explore demi-fine jewellery in recycled silver and ethical gold vermeil, sculpted for everyday rituals.",
      },
      { property: "og:title", content: "ARAYA | Heirlooms for the Modern Romantic" },
      {
        property: "og:description",
        content:
          "Explore demi-fine jewellery in recycled silver and ethical gold vermeil, sculpted for everyday rituals.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const featured = products.slice(0, 4);
  const categoryItems = [
    { name: "Everyday rings", category: "Rings", image: products[0]?.image },
    { name: "Pierce-free cuffs", category: "Earrings", image: products[4]?.image },
    { name: "Necklaces & pendants", category: "Necklaces", image: products[2]?.image },
    { name: "Gold & silver hoops", category: "Earrings", image: products[3]?.image },
    { name: "Sculptural cuffs", category: "Cuffs", image: products[1]?.image },
  ];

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
              A little poetry for the everyday. Sculpted in recycled silver and 18-karat gold
              vermeil — made to become yours.
            </p>
            <div className="hero-actions">
              <Button asChild className="store-button">
                <Link to="/collections/all">
                  Shop collection <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="outline" className="store-button store-button-light">
                <Link to="/products/$slug" params={{ slug: "solis-wave-ring" }}>
                  Discover the Solis Wave Ring
                </Link>
              </Button>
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
            <figcaption className="hero-product-note">
              <div>
                <span>Featured piece</span>
                <strong>The Solis Wave Ring</strong>
              </div>
              <span className="hero-product-price">₹2,850</span>
            </figcaption>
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
            src={products[4]?.image}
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
            Quietly expressive jewellery for every kind of ear. Our no-piercing pieces are shaped
            for comfort and made to feel like they have always belonged.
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
            <cite>Ananya · Founder &amp; Creative Director</cite>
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
