import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, HelpCircle, Ruler, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StorefrontFrame } from "@/components/storefront";

export const Route = createFileRoute("/sizing")({
  head: () => ({
    meta: [
      {
        title: "Ring & Chain Sizing Chart & Fit Guide | ARAYA Fine Atelier",
      },
      {
        name: "description",
        content:
          "Find your exact ring size and ideal necklace chain length with ARAYA's comprehensive sizing conversion charts (US, UK, Indian mm standards) and printable fit guide.",
      },
      {
        name: "keywords",
        content:
          "ring size chart India, necklace length guide, how to measure ring size, chain layering lengths, ARAYA sizing guide",
      },
      {
        property: "og:title",
        content: "Ring & Chain Sizing Chart & Fit Guide | ARAYA Fine Atelier",
      },
      {
        property: "og:description",
        content:
          "Find your precise ring size and ideal necklace length with ARAYA's atelier conversion charts and measurement tips.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/images/hero-model.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SizingPage,
});

function SizingPage() {
  const [activeTab, setActiveTab] = useState<"rings" | "necklaces">("rings");

  return (
    <StorefrontFrame>
      <div className="section-wrap py-10">
        <nav className="detail-crumbs mb-6">
          <Link to="/">Home</Link>
          <span>Sizing &amp; Fit Guide</span>
        </nav>

        <section className="text-center max-w-2xl mx-auto mb-10">
          <p className="eyebrow">Atelier Precision</p>
          <h1 className="font-display text-4xl font-semibold text-foreground mt-2">
            Ring &amp; Chain Sizing Guide
          </h1>
          <p className="text-muted-foreground text-base mt-3">
            Every finger and neckline deserves an effortless, second-skin fit. Use our verified
            metrics or connect with an atelier stylist for personal guidance.
          </p>

          <div className="flex justify-center gap-2 mt-6">
            <Button
              variant={activeTab === "rings" ? "default" : "outline"}
              onClick={() => setActiveTab("rings")}
              className="store-button"
            >
              Ring Sizing
            </Button>
            <Button
              variant={activeTab === "necklaces" ? "default" : "outline"}
              onClick={() => setActiveTab("necklaces")}
              className="store-button"
            >
              Necklace Lengths
            </Button>
          </div>
        </section>

        {activeTab === "rings" ? (
          <div className="space-y-12">
            {/* Ring Size Table */}
            <div className="bg-card border border-border/70 rounded-lg overflow-hidden shadow-xs">
              <div className="p-6 border-b border-border/50">
                <h2 className="font-display text-2xl font-medium text-foreground">
                  US &amp; Indian Ring Size Chart
                </h2>
                <p className="text-xs text-muted-foreground mt-1">
                  Measure the inside diameter of your favourite ring or wrap a narrow strip of paper
                  around your knuckle.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="bg-secondary/60 text-muted-foreground text-xs uppercase tracking-wider">
                      <th className="py-3.5 px-6 font-semibold">US Size</th>
                      <th className="py-3.5 px-6 font-semibold">Indian Size</th>
                      <th className="py-3.5 px-6 font-semibold">Inside Diameter (mm)</th>
                      <th className="py-3.5 px-6 font-semibold">Finger Circumference (mm)</th>
                      <th className="py-3.5 px-6 font-semibold">Best Suited For</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/40 text-foreground">
                    <tr>
                      <td className="py-3 px-6 font-semibold">US 5</td>
                      <td className="py-3 px-6">9 – 10</td>
                      <td className="py-3 px-6 font-mono">15.7 mm</td>
                      <td className="py-3 px-6 font-mono">49.3 mm</td>
                      <td className="py-3 px-6 text-muted-foreground">
                        Pinky / Petite ring finger
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-6 font-semibold">US 6</td>
                      <td className="py-3 px-6">11 – 12</td>
                      <td className="py-3 px-6 font-mono">16.5 mm</td>
                      <td className="py-3 px-6 font-mono">51.8 mm</td>
                      <td className="py-3 px-6 text-muted-foreground">Standard ring finger</td>
                    </tr>
                    <tr className="bg-secondary/20">
                      <td className="py-3 px-6 font-semibold text-primary">US 7 (Most Popular)</td>
                      <td className="py-3 px-6 font-semibold">14</td>
                      <td className="py-3 px-6 font-mono">17.3 mm</td>
                      <td className="py-3 px-6 font-mono">54.4 mm</td>
                      <td className="py-3 px-6 text-muted-foreground">Middle / Index finger</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-6 font-semibold">US 8</td>
                      <td className="py-3 px-6">16 – 17</td>
                      <td className="py-3 px-6 font-mono">18.1 mm</td>
                      <td className="py-3 px-6 font-mono">56.9 mm</td>
                      <td className="py-3 px-6 text-muted-foreground">Index finger / Thumb</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-6 font-semibold">US 9</td>
                      <td className="py-3 px-6">18 – 19</td>
                      <td className="py-3 px-6 font-mono">18.9 mm</td>
                      <td className="py-3 px-6 font-mono">59.5 mm</td>
                      <td className="py-3 px-6 text-muted-foreground">Thumb / Statement stack</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* How to measure at home */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-card border border-border/60 rounded-lg p-6 space-y-2">
                <span className="font-mono text-xs font-bold text-primary">TIP 01</span>
                <h4 className="font-display text-lg font-medium text-foreground">
                  Measure at Room Temp
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Fingers swell in high heat and shrink when cold. Measure in the evening when
                  fingers are at their normal, resting size.
                </p>
              </div>
              <div className="bg-card border border-border/60 rounded-lg p-6 space-y-2">
                <span className="font-mono text-xs font-bold text-primary">TIP 02</span>
                <h4 className="font-display text-lg font-medium text-foreground">
                  Account for the Knuckle
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  If your knuckle is noticeably wider than your finger base, choose the size halfway
                  between your knuckle and base measurement.
                </p>
              </div>
              <div className="bg-card border border-border/60 rounded-lg p-6 space-y-2">
                <span className="font-mono text-xs font-bold text-primary">TIP 03</span>
                <h4 className="font-display text-lg font-medium text-foreground">
                  Stacking Band Advice
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Wider bands (like our Travertine Signet or double contour ring) feel snugger. We
                  recommend sizing up half a size for wide bands.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-12">
            {/* Necklace Guide */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-card border border-border/60 rounded-lg p-8">
              <div className="space-y-4">
                <span className="eyebrow">Layering Geometry</span>
                <h2 className="font-display text-3xl font-medium text-foreground">
                  The Art of the Chain Stack
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  The secret to an effortless, non-tangling necklace stack is pairing distinct chain
                  textures and staggering lengths by at least 2 inches.
                </p>

                <div className="space-y-3 pt-2">
                  <div className="p-3 rounded-md bg-secondary/40 border border-border/30">
                    <p className="font-medium text-sm text-foreground">14–15 Inches · The Choker</p>
                    <p className="text-xs text-muted-foreground">
                      Sits snug at the base of the throat. Ideal for delicate snake or herringbone
                      chains.
                    </p>
                  </div>
                  <div className="p-3 rounded-md bg-secondary/40 border border-border/30">
                    <p className="font-medium text-sm text-foreground">
                      16 Inches · Collarbone Standard
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Falls gently over the clavicle. The most versatile foundation for everyday
                      button-downs and crewnecks.
                    </p>
                  </div>
                  <div className="p-3 rounded-md bg-secondary/40 border border-border/30">
                    <p className="font-medium text-sm text-foreground">
                      18 Inches · The Drop Anchor
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Rests just below the collarbone. The ideal anchor length for baroque pearl
                      pendants or amulets.
                    </p>
                  </div>
                  <div className="p-3 rounded-md bg-secondary/40 border border-border/30">
                    <p className="font-medium text-sm text-foreground">
                      20+ Inches · Deep V Plunge
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Elongating silhouette that sits comfortably over knit sweaters and open
                      blazers.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-secondary/30 border border-border/40 rounded-lg p-6 space-y-4 text-center">
                <Ruler className="h-10 w-10 text-primary mx-auto stroke-1" />
                <h3 className="font-display text-2xl font-medium text-foreground">
                  All ARAYA Chains Include Extenders
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed max-w-sm mx-auto">
                  Our necklaces feature dual ring jump-loops (16&quot; + 2&quot; extender) so you
                  can easily adjust your drop length depending on your neckline of the day.
                </p>
                <Button asChild className="store-button mt-4">
                  <Link to="/collections/all" search={{ category: "Necklaces" }}>
                    Explore Necklaces &amp; Pendants
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Complimentary Exchange Band */}
        <section className="bg-card border border-border/70 rounded-lg p-8 my-12 text-center max-w-xl mx-auto shadow-xs">
          <Sparkles className="h-8 w-8 text-amber-600 mx-auto mb-2" />
          <h3 className="font-display text-2xl font-medium text-foreground">
            Worry-Free Size Exchange
          </h3>
          <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
            Ordered a size that doesn&rsquo;t sit just right? We provide complimentary
            reverse-pickup and size exchange within 14 days of delivery.
          </p>
          <div className="mt-4">
            <Button asChild variant="outline" className="store-button store-button-light">
              <a href="mailto:care@araya.example">Message Stylist Concierge</a>
            </Button>
          </div>
        </section>
      </div>
    </StorefrontFrame>
  );
}
