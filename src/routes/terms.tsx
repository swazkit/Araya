import { createFileRoute, Link } from "@tanstack/react-router";
import { StorefrontFrame } from "@/components/storefront";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service & Purchasing Charter | ARAYA Fine Atelier" },
      {
        name: "description",
        content:
          "Official terms of service, bespoke order terms, and client agreement for acquisitions from ARAYA Fine Atelier.",
      },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <StorefrontFrame>
      <div className="section-wrap py-10 max-w-3xl mx-auto">
        <nav className="detail-crumbs mb-6">
          <Link to="/">Home</Link>
          <span>Terms of Service</span>
        </nav>

        <section className="mb-10">
          <p className="eyebrow">Storefront Conditions</p>
          <h1 className="font-display text-4xl font-semibold text-foreground mt-2">
            Terms of Service
          </h1>
          <p className="text-xs text-muted-foreground mt-2">Last updated: November 2026</p>
        </section>

        <article className="prose prose-stone text-sm text-muted-foreground space-y-6 leading-relaxed">
          <p>
            Welcome to ARAYA Fine Atelier. By accessing our website, placing an order, or utilizing
            our stylist concierge services, you agree to be bound by the following Terms of Service.
          </p>

          <h2 className="font-display text-2xl font-medium text-foreground pt-4">
            1. Atelier Craftsmanship &amp; Organic Variation
          </h2>
          <p>
            ARAYA pieces are sculpted in small artisanal batches utilizing 925 certified recycled
            silver, 18-karat gold vermeil, and genuine cultured freshwater baroque pearls. Because
            pearls and molten forms are organically shaped, slight natural variations in texture,
            luster, and silhouette are hallmarks of authentic atelier handwork.
          </p>

          <h2 className="font-display text-2xl font-medium text-foreground pt-4">
            2. Pricing &amp; Currency
          </h2>
          <p>
            All listed prices are displayed in Indian Rupees (INR, ₹) inclusive of applicable goods
            and services taxes (GST). We reserve the right to correct accidental pricing errors
            before order dispatch.
          </p>

          <h2 className="font-display text-2xl font-medium text-foreground pt-4">
            3. Shipping &amp; Insured Risk of Loss
          </h2>
          <p>
            Every order is fully insured by ARAYA until delivery confirmation at your nominated
            shipping destination. Risk of loss passes to the purchaser upon verified delivery by our
            logistics carrier.
          </p>

          <h2 className="font-display text-2xl font-medium text-foreground pt-4">
            4. 14-Day Exchanges &amp; Warranty
          </h2>
          <p>
            Unworn items with intact hygiene tags and original packaging may be exchanged within 14
            days of delivery. All purchases are backed by our 365-day authenticity guarantee
            covering manufacturing and plating integrity.
          </p>

          <h2 className="font-display text-2xl font-medium text-foreground pt-4">
            5. Intellectual Property
          </h2>
          <p>
            All jewellery designs, imagery, typography, editorial text, and marks are the exclusive
            intellectual property of ARAYA Fine Atelier and protected under applicable copyright and
            industrial design laws.
          </p>
        </article>
      </div>
    </StorefrontFrame>
  );
}
