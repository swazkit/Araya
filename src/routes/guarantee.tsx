import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Award, CheckCircle, FileCheck, Shield, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StorefrontFrame } from "@/components/storefront";

export const Route = createFileRoute("/guarantee")({
  head: () => ({
    meta: [
      {
        title: "365-Day Authenticity & Quality Guarantee | ARAYA Fine Atelier",
      },
      {
        name: "description",
        content:
          "Every ARAYA piece is backed by our comprehensive one-year atelier warranty covering tarnish resistance, 18K vermeil plating integrity, and structural craftsmanship defects.",
      },
      {
        name: "keywords",
        content:
          "jewellery warranty India, 365-day tarnish warranty, gold vermeil guarantee, certified 925 silver authenticity, ARAYA guarantee",
      },
      {
        property: "og:title",
        content: "365-Day Authenticity & Quality Guarantee | ARAYA Fine Atelier",
      },
      {
        property: "og:description",
        content:
          "Comprehensive one-year atelier warranty covering tarnish, plating wear, and craftsmanship on all demi-fine pieces.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/images/hero-model.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GuaranteePage,
});

function GuaranteePage() {
  return (
    <StorefrontFrame>
      <div className="section-wrap py-10">
        <nav className="detail-crumbs mb-6">
          <Link to="/">Home</Link>
          <span>One-Year Guarantee</span>
        </nav>

        <section className="text-center max-w-2xl mx-auto mb-12">
          <p className="eyebrow">The Atelier Pledge</p>
          <h1 className="font-display text-4xl font-semibold text-foreground mt-2">
            The 365-Day Authenticity Guarantee
          </h1>
          <p className="text-muted-foreground text-base mt-3">
            We hold ourselves to heirloom metallurgical standards. Every piece leaving our studio
            carries a full 1-year warranty backing our craftsmanship and materials.
          </p>
        </section>

        {/* Coverage Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 my-10">
          <div className="bg-card border border-border/70 rounded-lg p-8 shadow-xs space-y-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="h-6 w-6 text-emerald-700 shrink-0" />
              <h2 className="font-display text-2xl font-medium text-foreground">What Is Covered</h2>
            </div>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-foreground font-bold">✓</span>
                <span>
                  <strong>Unnatural Plating Wear:</strong> Premature fading or peeling of our
                  2.5-micron 18K gold vermeil within 12 months.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-foreground font-bold">✓</span>
                <span>
                  <strong>Structural Integrity:</strong> Defective chain clasps, jump ring
                  detachment, or snapped prongs under ordinary wear.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-foreground font-bold">✓</span>
                <span>
                  <strong>Gemstone Settings:</strong> Loose or dislodged baroque pearls resulting
                  from setting imperfection.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-foreground font-bold">✓</span>
                <span>
                  <strong>Complimentary Re-polishing:</strong> One complimentary ultrasonic cleaning
                  and inspection during your first year.
                </span>
              </li>
            </ul>
          </div>

          <div className="bg-card border border-border/70 rounded-lg p-8 shadow-xs space-y-4">
            <div className="flex items-center gap-3">
              <Shield className="h-6 w-6 text-amber-700 shrink-0" />
              <h2 className="font-display text-2xl font-medium text-foreground">
                Exclusions &amp; Lifetime Care
              </h2>
            </div>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-muted-foreground">✕</span>
                <span>
                  Accidental damage, heavy crushing, or intentional bending of delicate wire
                  silhouettes.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-muted-foreground">✕</span>
                <span>
                  Loss, theft, or exposure to harsh abrasive industrial chemicals and solvents.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-muted-foreground">✕</span>
                <span>
                  Third-party jeweller modifications, resizing, or soldering performed outside
                  ARAYA.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-foreground font-bold font-serif">✦</span>
                <span>
                  <em>Beyond 365 Days?</em> We offer affordable, at-cost lifetime re-dipping and
                  restoration for all registered ARAYA pieces.
                </span>
              </li>
            </ul>
          </div>
        </section>

        {/* Certifications Badge row */}
        <section className="bg-muted/30 border border-border/50 rounded-xl p-8 sm:p-10 my-12 text-center">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="space-y-2">
              <Award className="h-8 w-8 text-primary mx-auto stroke-1" />
              <h4 className="font-display text-lg font-medium text-foreground">
                BIS Tested &amp; Certified
              </h4>
              <p className="text-xs text-muted-foreground">
                Each silver core is stamped with the certified 925 purity hallmark.
              </p>
            </div>
            <div className="space-y-2">
              <FileCheck className="h-8 w-8 text-primary mx-auto stroke-1" />
              <h4 className="font-display text-lg font-medium text-foreground">
                Signed Authenticity Card
              </h4>
              <p className="text-xs text-muted-foreground">
                Every jewel is documented with an individual serial registry code.
              </p>
            </div>
            <div className="space-y-2">
              <Sparkles className="h-8 w-8 text-primary mx-auto stroke-1" />
              <h4 className="font-display text-lg font-medium text-foreground">
                Ethical Atelier Casting
              </h4>
              <p className="text-xs text-muted-foreground">
                100% recycled metals sourced through audited conflict-free refineries.
              </p>
            </div>
          </div>
        </section>

        <section className="text-center py-6">
          <Button asChild className="store-button">
            <Link to="/collections/all">
              Discover Certified Heirlooms <ArrowRight className="inline ml-1 h-4 w-4" />
            </Link>
          </Button>
        </section>
      </div>
    </StorefrontFrame>
  );
}
