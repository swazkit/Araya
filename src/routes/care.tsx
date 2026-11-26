import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Droplets, Sparkles, Sun, ShieldAlert, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StorefrontFrame } from "@/components/storefront";

export const Route = createFileRoute("/care")({
  head: () => ({
    meta: [
      {
        title: "Jewellery Care Guide | Clean 18K Vermeil & Recycled Silver | ARAYA",
      },
      {
        name: "description",
        content:
          "Preserve the brilliant lustre and golden warmth of your 18K gold vermeil and recycled 925 sterling silver jewellery. Official cleaning, storage, and maintenance guide by ARAYA Fine Atelier.",
      },
      {
        name: "keywords",
        content:
          "how to clean gold vermeil, care for sterling silver jewellery, tarnish prevention tips, demi-fine jewelry care, ARAYA care guide",
      },
      {
        property: "og:title",
        content: "Jewellery Care Guide | Clean 18K Vermeil & Recycled Silver | ARAYA",
      },
      {
        property: "og:description",
        content:
          "Expert cleaning and maintenance tips to protect your 18K gold vermeil and recycled 925 sterling silver heirlooms.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/images/hero-model.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CarePage,
});

function CarePage() {
  return (
    <StorefrontFrame>
      <div className="section-wrap py-10">
        <nav className="detail-crumbs mb-6">
          <Link to="/">Home</Link>
          <span>Jewellery Care Guide</span>
        </nav>

        <section className="text-center max-w-2xl mx-auto mb-12">
          <p className="eyebrow">Atelier Preservation Manual</p>
          <h1 className="font-display text-4xl font-semibold text-foreground mt-2">
            How to Care for Your Modern Heirlooms
          </h1>
          <p className="text-muted-foreground text-base mt-3">
            Demi-fine jewellery is crafted with living precious metals. With a few mindful daily
            rituals, your ARAYA pieces will retain their luster and character across decades.
          </p>
        </section>

        {/* The Golden Rules */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 my-10">
          <article className="bg-card border border-border/70 rounded-lg p-6 shadow-xs space-y-3">
            <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center text-foreground">
              <Sparkles className="h-5 w-5 text-amber-600" />
            </div>
            <h3 className="font-display text-xl font-medium text-foreground">
              The &ldquo;Last On, First Off&rdquo; Ritual
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Always put on your jewellery as the finishing touch after perfumes, serums,
              hairsprays, and lotions have completely dried. Chemical alcohols and sulfur can strip
              fine gold vermeil.
            </p>
          </article>

          <article className="bg-card border border-border/70 rounded-lg p-6 shadow-xs space-y-3">
            <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center text-foreground">
              <Droplets className="h-5 w-5 text-sky-600" />
            </div>
            <h3 className="font-display text-xl font-medium text-foreground">
              Water &amp; Workout Etiquette
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              While solid 925 silver is water-safe, chlorinated pools, sea salt, and sweat
              accelerate micro-abrasion on gold vermeil. Remove rings and chains before swimming,
              sauna, or rigorous workouts.
            </p>
          </article>

          <article className="bg-card border border-border/70 rounded-lg p-6 shadow-xs space-y-3">
            <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center text-foreground">
              <Sun className="h-5 w-5 text-primary" />
            </div>
            <h3 className="font-display text-xl font-medium text-foreground">Archival Storage</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Store each piece individually in its ARAYA microfibre pouch or unbleached linen box.
              Storing metals together can cause tangles or surface micro-scratches between gemstones
              and vermeil.
            </p>
          </article>
        </section>

        {/* Step by step Cleaning Ritual */}
        <section className="my-16 bg-muted/30 border border-border/50 rounded-xl p-8 sm:p-12">
          <div className="max-w-2xl mb-8">
            <p className="eyebrow">Gentle Restoration</p>
            <h2 className="font-display text-3xl font-medium text-foreground">
              The 3-Step Cleaning Ritual
            </h2>
            <p className="text-sm text-muted-foreground mt-2">
              Avoid ultrasonic cleaners, liquid silver dips, and abrasive polishing paste on gold
              vermeil. Follow this gentle method once a month:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <span className="text-xs font-bold text-primary font-mono">STEP 01</span>
              <h4 className="font-medium text-foreground">Warm Water Soak</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Immerse your pieces in a bowl of lukewarm water with 2 drops of mild, fragrance-free
                dish soap for 5 minutes.
              </p>
            </div>
            <div className="space-y-2">
              <span className="text-xs font-bold text-primary font-mono">STEP 02</span>
              <h4 className="font-medium text-foreground">Feather-Soft Brush</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Use an extra-soft baby toothbrush to gently loosen skin oils around ring settings
                and chain links. Never rub vigorously.
              </p>
            </div>
            <div className="space-y-2">
              <span className="text-xs font-bold text-primary font-mono">STEP 03</span>
              <h4 className="font-medium text-foreground">Pat Dry &amp; Buff</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Rinse with clean water and pat completely dry with a lint-free towel. Gently buff
                using the ARAYA microfibre polishing cloth.
              </p>
            </div>
          </div>
        </section>

        {/* Concierge Re-dipping */}
        <section className="bg-card border border-border/70 rounded-lg p-8 my-10 flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="space-y-1">
            <h3 className="font-display text-2xl font-medium text-foreground">
              Need Atelier Re-polishing or Re-dipping?
            </h3>
            <p className="text-muted-foreground text-sm max-w-xl">
              All ARAYA pieces include complimentary inspection and ultrasonic steam cleaning under
              our 365-day warranty, plus discounted electro-plating service for lifetime wear.
            </p>
          </div>
          <Button asChild className="store-button shrink-0">
            <a href="mailto:care@araya.example">Contact Atelier Care</a>
          </Button>
        </section>
      </div>
    </StorefrontFrame>
  );
}
