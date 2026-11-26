import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Clock,
  HelpCircle,
  Package,
  RefreshCw,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { StorefrontFrame } from "@/components/storefront";

export const Route = createFileRoute("/shipping")({
  head: () => ({
    meta: [
      {
        title: "Insured Shipping & Hassle-Free Returns | ARAYA Fine Atelier",
      },
      {
        name: "description",
        content:
          "Enjoy complimentary insured pan-India delivery on orders over ₹2,500. Read ARAYA's express transit times, tamper-evident packaging standards, and 14-day exchange policy.",
      },
      {
        name: "keywords",
        content:
          "jewellery shipping India, insured fine jewelry delivery, 14-day jewelry exchange, complimentary shipping threshold, ARAYA delivery",
      },
      {
        property: "og:title",
        content: "Insured Shipping & Hassle-Free Returns | ARAYA Fine Atelier",
      },
      {
        property: "og:description",
        content:
          "Complimentary insured pan-India delivery on orders over ₹2,500. Tamper-proof packaging and 14-day hassle-free exchanges.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/images/hero-model.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ShippingPage,
});

function ShippingPage() {
  return (
    <StorefrontFrame>
      <div className="section-wrap py-10">
        <nav className="detail-crumbs mb-6">
          <Link to="/">Home</Link>
          <span>Shipping &amp; Returns</span>
        </nav>

        <section className="text-center max-w-2xl mx-auto mb-12">
          <p className="eyebrow">Atelier Dispatch &amp; Logistics</p>
          <h1 className="font-display text-4xl font-semibold text-foreground mt-2">
            Shipping &amp; Exchange Policy
          </h1>
          <p className="text-muted-foreground text-base mt-3">
            Every shipment is 100% insured against loss or damage in transit, sealed with
            tamper-evident serial packaging, and delivered straight to your door.
          </p>
        </section>

        {/* 3 Key Highlights */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 my-10">
          <article className="bg-card border border-border/70 rounded-lg p-6 shadow-xs space-y-2">
            <Truck className="h-8 w-8 text-primary mb-2 stroke-1" />
            <h3 className="font-display text-xl font-medium text-foreground">
              Complimentary Shipping
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              All domestic orders over ₹2,500 qualify for complimentary insured air delivery. Orders
              under ₹2,500 ship for a flat ₹150 fee.
            </p>
          </article>

          <article className="bg-card border border-border/70 rounded-lg p-6 shadow-xs space-y-2">
            <Clock className="h-8 w-8 text-primary mb-2 stroke-1" />
            <h3 className="font-display text-xl font-medium text-foreground">2–4 Business Days</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Metro cities (Mumbai, Bengaluru, Delhi NCR, Chennai, Hyderabad, Kolkata) receive
              delivery within 48–72 hours of dispatch.
            </p>
          </article>

          <article className="bg-card border border-border/70 rounded-lg p-6 shadow-xs space-y-2">
            <RefreshCw className="h-8 w-8 text-primary mb-2 stroke-1" />
            <h3 className="font-display text-xl font-medium text-foreground">14-Day Exchanges</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Unworn pieces in original heirloom packaging with tags intact can be exchanged for
              size or store credit within 14 days of delivery.
            </p>
          </article>
        </section>

        {/* Detailed Timeline Table */}
        <section className="bg-card border border-border/70 rounded-lg overflow-hidden shadow-xs my-12">
          <div className="p-6 border-b border-border/50">
            <h2 className="font-display text-2xl font-medium text-foreground">
              Delivery Timelines Across India
            </h2>
          </div>
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-secondary/60 text-muted-foreground text-xs uppercase tracking-wider">
                <th className="py-3.5 px-6 font-semibold">Tier / Region</th>
                <th className="py-3.5 px-6 font-semibold">Estimated Transit</th>
                <th className="py-3.5 px-6 font-semibold">Logistics Partner</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/40 text-foreground">
              <tr>
                <td className="py-3.5 px-6 font-medium">
                  Metro Tier 1 (Mumbai, Delhi, BLR, HYD, MAA, CCU)
                </td>
                <td className="py-3.5 px-6 font-mono text-xs">2 – 3 Business Days</td>
                <td className="py-3.5 px-6 text-muted-foreground">
                  Bluedart Air / Delhivery Express
                </td>
              </tr>
              <tr>
                <td className="py-3.5 px-6 font-medium">
                  Tier 2 State Capitals &amp; Major Cities
                </td>
                <td className="py-3.5 px-6 font-mono text-xs">3 – 4 Business Days</td>
                <td className="py-3.5 px-6 text-muted-foreground">
                  Bluedart Surface / DTDC Premium
                </td>
              </tr>
              <tr>
                <td className="py-3.5 px-6 font-medium">
                  Rest of India &amp; Special Postal Zones
                </td>
                <td className="py-3.5 px-6 font-mono text-xs">4 – 6 Business Days</td>
                <td className="py-3.5 px-6 text-muted-foreground">
                  India Post Speed Post / Delhivery
                </td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* How to Initiate an Exchange */}
        <section className="my-16 bg-muted/30 border border-border/50 rounded-xl p-8 sm:p-10">
          <h2 className="font-display text-2xl font-medium text-foreground mb-4">
            How to Request a Size Exchange or Return
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-muted-foreground">
            <div className="space-y-1.5">
              <span className="font-mono font-bold text-primary">01</span>
              <h4 className="font-medium text-foreground text-sm">Notify Concierge</h4>
              <p>
                Email care@araya.example with your order reference (e.g. #ARY-12345) and requested
                ring size or exchange reason.
              </p>
            </div>
            <div className="space-y-1.5">
              <span className="font-mono font-bold text-primary">02</span>
              <h4 className="font-medium text-foreground text-sm">Complimentary Pickup</h4>
              <p>
                Our courier partner arranges doorstep collection from your address within 24–48
                hours.
              </p>
            </div>
            <div className="space-y-1.5">
              <span className="font-mono font-bold text-primary">03</span>
              <h4 className="font-medium text-foreground text-sm">Dispatch of Replacement</h4>
              <p>
                Once received and verified at our atelier vault, your fresh piece ships within 24
                hours.
              </p>
            </div>
          </div>
        </section>

        <section className="text-center py-6">
          <Button asChild className="store-button">
            <Link to="/collections/all">
              Return to Catalog <ArrowRight className="inline ml-1 h-4 w-4" />
            </Link>
          </Button>
        </section>
      </div>
    </StorefrontFrame>
  );
}
