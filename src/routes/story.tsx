import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Feather, Gem, Heart, Leaf, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StorefrontFrame } from "@/components/storefront";

const heroImage = "/images/hero-model.jpg";
const packagingImage = "/images/heirloom-packaging.jpg";

export const Route = createFileRoute("/story")({
  head: () => ({
    meta: [
      {
        title: "Our Story & Craftsmanship Philosophy | ARAYA Demi-Fine Atelier",
      },
      {
        name: "description",
        content:
          "Explore the story of ARAYA Fine Atelier. Learn how we craft ethical demi-fine jewellery with certified recycled 925 sterling silver and 2.5-micron 18K gold vermeil for timeless daily wear.",
      },
      {
        name: "keywords",
        content:
          "ARAYA story, demi-fine jewelry brand India, ethical jewelry atelier, recycled silver jewelry, 18k gold vermeil craft, artisan fine jewelry",
      },
      {
        property: "og:title",
        content: "Our Story & Craftsmanship Philosophy | ARAYA Demi-Fine Atelier",
      },
      {
        property: "og:description",
        content:
          "Discover the story of ARAYA Fine Atelier: crafting ethical demi-fine heirlooms with recycled 925 sterling silver and 18-karat gold vermeil.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/images/hero-model.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: StoryPage,
});

function StoryPage() {
  return (
    <StorefrontFrame>
      <div className="section-wrap py-10">
        <nav className="detail-crumbs mb-6">
          <Link to="/">Home</Link>
          <span>Our Story</span>
        </nav>

        {/* Hero Section */}
        <section className="text-center max-w-3xl mx-auto py-8">
          <p className="eyebrow">ARAYA Atelier heritage</p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-foreground mt-2">
            Heirlooms for Ordinary Days
          </h1>
          <p className="text-muted-foreground text-lg mt-4 leading-relaxed font-serif italic">
            “We rejected the outdated myth that fine jewellery belongs in a bank vault waiting for
            an anniversary. The most intimate jewellery is the piece you touch absentmindedly at
            your desk.”
          </p>
        </section>

        {/* Editorial Split Banner */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center my-12 bg-card border border-border/60 rounded-xl overflow-hidden p-6 sm:p-10 shadow-xs">
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">
              The Genesis
            </span>
            <h2 className="font-display text-3xl font-medium text-foreground">
              A Quiet Rebellion Against Fast Fashion Jewellery
            </h2>
            <p className="text-muted-foreground leading-relaxed text-sm">
              ARAYA was founded in 2024 to bridge the hollow divide between fleeting fashion
              trinkets that tarnish into green residue after three wears, and inaccessible
              high-karat ceremonial jewellery too precious to touch.
            </p>
            <p className="text-muted-foreground leading-relaxed text-sm">
              We asked: What if jewellery could carry genuine fine-metal integrity — solid recycled
              925 silver and heavy 2.5-micron gold vermeil — while remaining fluid, comfortable, and
              wearable every single morning?
            </p>
            <div className="pt-2">
              <Button asChild className="store-button">
                <Link to="/collections/all">
                  Explore our pieces <ArrowRight className="inline ml-1 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
          <div className="relative rounded-lg overflow-hidden border border-border/40 aspect-4/3">
            <img
              src={heroImage}
              alt="ARAYA jewellery artisan workshop"
              className="w-full h-full object-cover"
            />
          </div>
        </section>

        {/* Pillars of Integrity */}
        <section className="my-16">
          <div className="text-center max-w-xl mx-auto mb-10">
            <p className="eyebrow">The Atelier Standards</p>
            <h2 className="section-title">Four Uncompromised Commitments</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <article className="bg-card border border-border/60 rounded-lg p-6 shadow-xs space-y-3">
              <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center text-foreground">
                <Leaf className="h-5 w-5" />
              </div>
              <h3 className="font-display text-xl font-medium text-foreground">
                100% Recycled Silver
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                We cast exclusively in certified recycled 925 sterling silver, minimizing the
                ecological toll of mining without compromising metallic luster.
              </p>
            </article>

            <article className="bg-card border border-border/60 rounded-lg p-6 shadow-xs space-y-3">
              <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center text-foreground">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="font-display text-xl font-medium text-foreground">
                2.5-Micron Vermeil
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Standard flash plating is under 0.175 microns. Our electro-deposition lays down 5×
                thicker 18K gold layers that defy tarnish through years of daily rituals.
              </p>
            </article>

            <article className="bg-card border border-border/60 rounded-lg p-6 shadow-xs space-y-3">
              <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center text-foreground">
                <Gem className="h-5 w-5" />
              </div>
              <h3 className="font-display text-xl font-medium text-foreground">
                Singular Baroque Pearls
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Every freshwater pearl is hand-selected for its organic iridescence and natural
                contour. No two droplets are ever identical.
              </p>
            </article>

            <article className="bg-card border border-border/60 rounded-lg p-6 shadow-xs space-y-3">
              <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center text-foreground">
                <Feather className="h-5 w-5" />
              </div>
              <h3 className="font-display text-xl font-medium text-foreground">
                Pierce-Free Ergonomics
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Our cuff architecture is contoured to the ear&rsquo;s natural cartilage curve,
                providing featherweight stability without needles or pain.
              </p>
            </article>
          </div>
        </section>

        {/* The Packaging Ritual */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center my-16 bg-muted/40 rounded-xl p-8 sm:p-12 border border-border/50">
          <div className="rounded-lg overflow-hidden border border-border/40 aspect-4/3">
            <img
              src={packagingImage}
              alt="Archival linen packaging"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-4">
            <p className="eyebrow">Archival Unboxing</p>
            <h2 className="font-display text-3xl font-medium text-foreground">
              Designed for Your Vanity, Not the Bin
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              We banned polybags, synthetic foam, and glossy plastic coatings. Every ARAYA piece
              arrives nestled inside an unbleached cotton-lined linen drawer box, secured with
              anti-tarnish microfibre and sealed with an artisan signature card.
            </p>
            <div className="space-y-2 text-xs text-foreground font-medium pt-2">
              <p className="flex items-center gap-2">✓ 100% Plastic-free materials</p>
              <p className="flex items-center gap-2">✓ Certified skin-kind &amp; hypoallergenic</p>
              <p className="flex items-center gap-2">✓ Supported by a 365-day atelier warranty</p>
            </div>
          </div>
        </section>
      </div>
    </StorefrontFrame>
  );
}
