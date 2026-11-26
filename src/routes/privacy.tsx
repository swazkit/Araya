import { createFileRoute, Link } from "@tanstack/react-router";
import { StorefrontFrame } from "@/components/storefront";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy & Client Data Protection | ARAYA Fine Atelier" },
      {
        name: "description",
        content:
          "Read ARAYA's comprehensive client privacy charter, data protection protocols, and secure acquisition standards.",
      },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <StorefrontFrame>
      <div className="section-wrap py-10 max-w-3xl mx-auto">
        <nav className="detail-crumbs mb-6">
          <Link to="/">Home</Link>
          <span>Privacy Policy</span>
        </nav>

        <section className="mb-10">
          <p className="eyebrow">Client confidentiality</p>
          <h1 className="font-display text-4xl font-semibold text-foreground mt-2">
            Privacy Policy
          </h1>
          <p className="text-xs text-muted-foreground mt-2">Last updated: November 2026</p>
        </section>

        <article className="prose prose-stone text-sm text-muted-foreground space-y-6 leading-relaxed">
          <p>
            At ARAYA Fine Atelier, your privacy is treated with the same discretion and reverence as
            our jewellery crafting. This Privacy Policy details how we collect, safeguard, and use
            your personal information when you explore our digital storefront, purchase an heirloom,
            or consult with our stylists.
          </p>

          <h2 className="font-display text-2xl font-medium text-foreground pt-4">
            1. Information We Collect
          </h2>
          <p>
            We collect information provided directly by you during the ordering and styling process:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>Contact details:</strong> Name, email address, phone number, and physical
              shipping address.
            </li>
            <li>
              <strong>Order records:</strong> Purchased pieces, sizing history, warranty
              registrations, and payment transaction IDs (we never store raw credit card numbers or
              CVVs).
            </li>
            <li>
              <strong>Concierge styling notes:</strong> Inquiries, ring fit preferences, and custom
              stack requests.
            </li>
          </ul>

          <h2 className="font-display text-2xl font-medium text-foreground pt-4">
            2. How Your Information Is Used
          </h2>
          <p>
            Your details are used strictly to fulfill your orders, provide dispatch tracking
            notifications, facilitate size exchanges, and—if opted in—send private editions of our
            archival Gazette newsletter. We will never sell, rent, or monetize your personal data to
            third-party ad networks or brokers.
          </p>

          <h2 className="font-display text-2xl font-medium text-foreground pt-4">
            3. Payment &amp; Security Standards
          </h2>
          <p>
            All checkout transactions are processed through PCI-DSS Level 1 compliant payment
            gateways utilizing 256-bit SSL encryption. We support verified payment rails including
            UPI, major card networks, and secure netbanking.
          </p>

          <h2 className="font-display text-2xl font-medium text-foreground pt-4">
            4. Your Data Rights
          </h2>
          <p>
            You have the right to request a complete record of your stored data or request its
            permanent erasure from our customer records at any time by emailing our concierge at{" "}
            <code>care@araya.example</code>.
          </p>
        </article>
      </div>
    </StorefrontFrame>
  );
}
