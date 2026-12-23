import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Loader2,
  Lock,
  Package,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { StorefrontFrame, useCart } from "@/components/storefront";
import { formatPrice } from "@/data/storefront";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      {
        title: "Secure Checkout | Encrypted Payment | ARAYA Fine Atelier",
      },
      {
        name: "description",
        content:
          "Complete your ARAYA demi-fine jewellery acquisition. 256-bit SSL encrypted checkout with UPI, cards, and net banking. Includes insured gift packaging and certificate of authenticity.",
      },
      { name: "robots", content: "noindex, follow" },
      {
        property: "og:title",
        content: "Secure Checkout | ARAYA Fine Atelier",
      },
    ],
  }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const {
    lines,
    subtotal,
    currencyCode,
    checkoutUrl,
    discountCodes,
    isShopifyMode,
    isSyncing,
    applyDiscountCode,
    clearCart,
  } = useCart();

  // Form State (used in local preview mode before Shopify is connected)
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [address, setAddress] = useState("");
  const [apartment, setApartment] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("Maharashtra");
  const [pinCode, setPinCode] = useState("");

  const [shippingMethod, setShippingMethod] = useState<"standard" | "express">("standard");
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card" | "netbanking" | "cod">("upi");
  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");

  // Promo code
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; discount: number } | null>(null);
  const [promoError, setPromoError] = useState("");
  const [applyingPromo, setApplyingPromo] = useState(false);

  // Order Complete state (local preview mode)
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [orderId, setOrderId] = useState("");

  // Shipping calculation (preview mode)
  const standardShippingCost = subtotal >= 2500 ? 0 : 150;
  const shippingCost = shippingMethod === "express" ? 250 : standardShippingCost;

  // Discount calculation (preview mode)
  const discountAmount = appliedPromo ? appliedPromo.discount : 0;
  const totalAmount = Math.max(0, subtotal - discountAmount + shippingCost);

  const applyPromo = async (e?: FormEvent) => {
    if (e) e.preventDefault();
    setPromoError("");
    const clean = promoCode.trim().toUpperCase();
    if (!clean) return;

    if (isShopifyMode && checkoutUrl) {
      setApplyingPromo(true);
      const res = await applyDiscountCode(clean);
      setApplyingPromo(false);
      if (!res.ok) {
        setPromoError(res.error ?? "This discount code could not be applied.");
      } else {
        setPromoCode("");
      }
      return;
    }

    if (clean === "ARAYA10") {
      const discount = Math.round(subtotal * 0.1);
      setAppliedPromo({ code: "ARAYA10", discount });
    } else if (clean === "WELCOME") {
      setAppliedPromo({ code: "WELCOME", discount: 250 });
    } else {
      setPromoError("Invalid code. Try 'ARAYA10' for 10% off.");
    }
  };

  const handlePlaceOrder = (e: FormEvent) => {
    e.preventDefault();
    if (!firstName || !address || !city || !pinCode || !email) {
      alert("Please fill in all required shipping fields.");
      return;
    }
    const generatedId = `ARY-${Math.floor(10000 + Math.random() * 90000)}`;
    setOrderId(generatedId);
    setIsSubmitted(true);
    clearCart();
  };

  if (isSubmitted) {
    return (
      <StorefrontFrame>
        <div className="section-wrap max-w-2xl mx-auto py-16 px-4 text-center">
          <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-moss/10 text-moss mb-6">
            <CheckCircle2 className="h-10 w-10 text-emerald-700" />
          </div>
          <p className="eyebrow">Order confirmed · Atelier dispatch queue</p>
          <h1 className="font-display text-4xl font-semibold text-foreground mt-2">
            Thank you, {firstName || "Collector"}
          </h1>
          <p className="text-muted-foreground text-base mt-3 max-w-md mx-auto">
            Your heirloom is being hand-inspected, wrapped in our unbleached linen gift box, and
            prepared for dispatch.
          </p>

          <div className="bg-card border border-border/70 rounded-lg p-6 my-8 text-left shadow-xs space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-border/50">
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  Order Reference
                </p>
                <p className="font-display text-xl font-semibold text-foreground">{orderId}</p>
              </div>
              <span className="px-3 py-1 rounded-full bg-moss/15 text-moss text-xs font-medium">
                Confirmed &amp; Insured
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-xs text-muted-foreground uppercase">Recipient</p>
                <p className="font-medium text-foreground">
                  {firstName} {lastName}
                </p>
                <p className="text-muted-foreground">{email}</p>
                <p className="text-muted-foreground">{phone}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase">Shipping destination</p>
                <p className="text-foreground">
                  {address} {apartment}
                </p>
                <p className="text-muted-foreground">
                  {city}, {stateName} - {pinCode}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-border/50 flex justify-between text-sm">
              <span>Estimated Delivery</span>
              <strong className="text-foreground">2–4 Business Days via Insured Courier</strong>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild className="store-button">
              <Link to="/collections/all">
                Continue browsing heirlooms <ArrowRight className="inline ml-1 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="store-button store-button-light">
              <Link to="/">Return to home</Link>
            </Button>
          </div>
        </div>
      </StorefrontFrame>
    );
  }

  if (lines.length === 0) {
    return (
      <StorefrontFrame>
        <div className="section-wrap max-w-lg mx-auto py-20 px-4 text-center">
          <ShoppingBag className="h-14 w-14 text-muted-foreground/40 mx-auto mb-4 stroke-1" />
          <h1 className="font-display text-3xl font-semibold text-foreground">Your bag is empty</h1>
          <p className="text-muted-foreground text-sm mt-2">
            You don&rsquo;t have any items in your shopping bag to checkout.
          </p>
          <div className="mt-6">
            <Button asChild className="store-button">
              <Link to="/collections/all">
                Explore our collections <ArrowRight className="inline ml-1 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </StorefrontFrame>
    );
  }

  // ======================== LIVE SHOPIFY CHECKOUT HANDOFF ========================
  if (isShopifyMode && checkoutUrl) {
    return (
      <StorefrontFrame>
        <div className="section-wrap py-8 max-w-5xl mx-auto">
          <nav className="detail-crumbs mb-6">
            <Link to="/">Home</Link>
            <span>
              <Link to="/collections/all">Catalog</Link>
            </span>
            <span>Checkout</span>
          </nav>

          <h1 className="font-display text-3xl font-semibold text-foreground mb-2">
            Review &amp; Secure Checkout
          </h1>
          <p className="text-sm text-muted-foreground mb-8">
            Complete your shipping address, UPI / card / netbanking payment, and GST invoice
            securely on Shopify&rsquo;s encrypted checkout page.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-card border border-border/70 rounded-lg p-6 shadow-xs space-y-5">
              <h2 className="font-display text-xl font-medium text-foreground pb-3 border-b border-border/50">
                Your Bag ({lines.reduce((acc, l) => acc + l.quantity, 0)})
              </h2>
              <div className="space-y-4">
                {lines.map((line) => (
                  <div
                    key={line.key}
                    className="flex items-center gap-4 pb-4 border-b border-border/40 last:border-0 last:pb-0"
                  >
                    <img
                      src={line.product.image}
                      alt={line.product.name}
                      className="h-18 w-18 object-cover rounded border border-border/40 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <Link
                        to="/products/$slug"
                        params={{ slug: line.product.slug }}
                        className="font-medium text-foreground hover:underline truncate block"
                      >
                        {line.product.name}
                      </Link>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {line.size} · Qty {line.quantity}
                      </p>
                    </div>
                    <span className="font-medium text-foreground shrink-0">
                      {formatPrice(
                        line.product.price * line.quantity,
                        line.product.currencyCode ?? currencyCode,
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-card border border-border/70 rounded-lg p-6 shadow-xs sticky top-28 space-y-6">
                <h2 className="font-display text-xl font-medium text-foreground pb-3 border-b border-border/50">
                  Order Summary
                </h2>

                <form onSubmit={applyPromo} className="space-y-2">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Shopify discount code"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="text-xs uppercase"
                    />
                    <Button
                      type="submit"
                      variant="outline"
                      disabled={applyingPromo || isSyncing}
                      className="shrink-0 text-xs px-3"
                    >
                      {applyingPromo ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : "Apply"}
                    </Button>
                  </div>
                  {discountCodes.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {discountCodes.map((dc) => (
                        <span
                          key={dc.code}
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs ${
                            dc.applicable
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                              : "bg-destructive/10 text-destructive border border-destructive/20"
                          }`}
                        >
                          <Sparkles className="h-3 w-3" />
                          {dc.code} {dc.applicable ? "applied" : "(not applicable)"}
                        </span>
                      ))}
                    </div>
                  )}
                  {promoError && <p className="text-xs text-destructive">{promoError}</p>}
                </form>

                <div className="space-y-2 pt-3 border-t border-border/50 text-sm">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal, currencyCode)}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Shipping &amp; Taxes</span>
                    <span>Calculated at next step</span>
                  </div>
                  <div className="flex justify-between text-foreground font-semibold text-base pt-2 border-t border-border/50">
                    <span>Estimated Total</span>
                    <span>{formatPrice(subtotal, currencyCode)}</span>
                  </div>
                </div>

                <Button
                  asChild
                  className="w-full store-button py-6 text-base"
                  disabled={isSyncing}
                >
                  <a href={checkoutUrl}>
                    <Lock className="mr-2 h-4 w-4" /> Proceed to Shopify Checkout{" "}
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>

                <div className="pt-4 border-t border-border/40 grid grid-cols-2 gap-3 text-[11px] text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
                    <span>365-Day Guarantee</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Package className="h-4 w-4 text-primary shrink-0" />
                    <span>Heirloom Gift Box</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Truck className="h-4 w-4 text-primary shrink-0" />
                    <span>Insured Transit</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Lock className="h-4 w-4 text-primary shrink-0" />
                    <span>Shopify Encrypted</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </StorefrontFrame>
    );
  }

  // ======================== PREVIEW CHECKOUT (BEFORE SHOPIFY IS CONNECTED) ========================
  return (
    <StorefrontFrame>
      <div className="section-wrap py-8">
        <nav className="detail-crumbs mb-6">
          <Link to="/">Home</Link>
          <span>
            <Link to="/collections/all">Catalog</Link>
          </span>
          <span>Checkout</span>
        </nav>

        <h1 className="font-display text-3xl font-semibold text-foreground mb-2">
          Checkout &amp; Delivery
        </h1>
        <p className="text-xs text-muted-foreground mb-8">
          Preview checkout mode — once Shopify credentials are added to <code>.env</code>, this
          automatically redirects shoppers to your live encrypted Shopify checkout.
        </p>

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Checkout Inputs */}
          <div className="lg:col-span-7 space-y-8">
            {/* 1. Contact Information */}
            <section className="bg-card border border-border/60 rounded-lg p-6 shadow-xs">
              <h2 className="font-display text-xl font-medium text-foreground mb-4 flex items-center gap-2">
                <span className="h-6 w-6 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-bold">
                  1
                </span>
                Contact Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-muted-foreground font-medium block mb-1">
                    Email address *
                  </label>
                  <Input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                  />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground font-medium block mb-1">
                    Phone number *
                  </label>
                  <Input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>
            </section>

            {/* 2. Shipping Address */}
            <section className="bg-card border border-border/60 rounded-lg p-6 shadow-xs">
              <h2 className="font-display text-xl font-medium text-foreground mb-4 flex items-center gap-2">
                <span className="h-6 w-6 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-bold">
                  2
                </span>
                Delivery Destination
              </h2>
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-muted-foreground font-medium block mb-1">
                      First name *
                    </label>
                    <Input
                      required
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="Ananya"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground font-medium block mb-1">
                      Last name *
                    </label>
                    <Input
                      required
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Roy"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-muted-foreground font-medium block mb-1">
                    Street address *
                  </label>
                  <Input
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House/flat number, building, street"
                  />
                </div>

                <div>
                  <label className="text-xs text-muted-foreground font-medium block mb-1">
                    Apartment, landmark (optional)
                  </label>
                  <Input
                    value={apartment}
                    onChange={(e) => setApartment(e.target.value)}
                    placeholder="Apartment, suite, landmark"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs text-muted-foreground font-medium block mb-1">
                      City *
                    </label>
                    <Input
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Mumbai"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground font-medium block mb-1">
                      State *
                    </label>
                    <Input
                      required
                      value={stateName}
                      onChange={(e) => setStateName(e.target.value)}
                      placeholder="Maharashtra"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground font-medium block mb-1">
                      PIN Code *
                    </label>
                    <Input
                      required
                      value={pinCode}
                      onChange={(e) => setPinCode(e.target.value)}
                      placeholder="400001"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* 3. Shipping Method */}
            <section className="bg-card border border-border/60 rounded-lg p-6 shadow-xs">
              <h2 className="font-display text-xl font-medium text-foreground mb-4 flex items-center gap-2">
                <span className="h-6 w-6 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-bold">
                  3
                </span>
                Shipping Option
              </h2>
              <div className="space-y-3">
                <label
                  className={`flex items-center justify-between p-3.5 border rounded-md cursor-pointer transition-colors ${
                    shippingMethod === "standard"
                      ? "border-primary bg-primary/5"
                      : "border-border/60 hover:bg-muted/40"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="shippingMethod"
                      checked={shippingMethod === "standard"}
                      onChange={() => setShippingMethod("standard")}
                      className="accent-primary"
                    />
                    <div>
                      <p className="font-medium text-sm text-foreground">
                        Standard Atelier Delivery
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Hand-packed with wax seal · 3–5 business days
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-foreground">
                    {standardShippingCost === 0 ? "Complimentary" : formatPrice(150)}
                  </span>
                </label>

                <label
                  className={`flex items-center justify-between p-3.5 border rounded-md cursor-pointer transition-colors ${
                    shippingMethod === "express"
                      ? "border-primary bg-primary/5"
                      : "border-border/60 hover:bg-muted/40"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="shippingMethod"
                      checked={shippingMethod === "express"}
                      onChange={() => setShippingMethod("express")}
                      className="accent-primary"
                    />
                    <div>
                      <p className="font-medium text-sm text-foreground">
                        Priority Insured Express
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Expedited air transit · 1–2 business days
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-foreground">{formatPrice(250)}</span>
                </label>
              </div>
            </section>

            {/* 4. Payment Method */}
            <section className="bg-card border border-border/60 rounded-lg p-6 shadow-xs">
              <h2 className="font-display text-xl font-medium text-foreground mb-4 flex items-center gap-2">
                <span className="h-6 w-6 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-bold">
                  4
                </span>
                Payment Method
              </h2>
              <div className="space-y-3">
                <label
                  className={`flex items-start gap-3 p-3.5 border rounded-md cursor-pointer transition-colors ${
                    paymentMethod === "upi"
                      ? "border-primary bg-primary/5"
                      : "border-border/60 hover:bg-muted/40"
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === "upi"}
                    onChange={() => setPaymentMethod("upi")}
                    className="accent-primary mt-1"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-sm text-foreground">
                        Instant UPI (GPay / PhonePe / Paytm)
                      </p>
                      <span className="text-xs bg-moss/10 text-moss px-2 py-0.5 rounded font-medium">
                        Fastest
                      </span>
                    </div>
                    {paymentMethod === "upi" && (
                      <div className="mt-3">
                        <Input
                          placeholder="Enter your VPA / UPI ID (e.g. mobile@okaxis)"
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          className="text-xs"
                        />
                      </div>
                    )}
                  </div>
                </label>

                <label
                  className={`flex items-start gap-3 p-3.5 border rounded-md cursor-pointer transition-colors ${
                    paymentMethod === "card"
                      ? "border-primary bg-primary/5"
                      : "border-border/60 hover:bg-muted/40"
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === "card"}
                    onChange={() => setPaymentMethod("card")}
                    className="accent-primary mt-1"
                  />
                  <div className="flex-1">
                    <p className="font-medium text-sm text-foreground">
                      Credit / Debit Card (Visa, MasterCard, Amex)
                    </p>
                    {paymentMethod === "card" && (
                      <div className="mt-3 space-y-2">
                        <Input
                          placeholder="Card number (16 digits)"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          maxLength={19}
                          className="text-xs"
                        />
                        <div className="grid grid-cols-2 gap-2">
                          <Input
                            placeholder="MM/YY"
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value)}
                            maxLength={5}
                            className="text-xs"
                          />
                          <Input
                            placeholder="CVV"
                            type="password"
                            value={cardCvv}
                            onChange={(e) => setCardCvv(e.target.value)}
                            maxLength={4}
                            className="text-xs"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </label>

                <label
                  className={`flex items-center gap-3 p-3.5 border rounded-md cursor-pointer transition-colors ${
                    paymentMethod === "netbanking"
                      ? "border-primary bg-primary/5"
                      : "border-border/60 hover:bg-muted/40"
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === "netbanking"}
                    onChange={() => setPaymentMethod("netbanking")}
                    className="accent-primary"
                  />
                  <div>
                    <p className="font-medium text-sm text-foreground">Netbanking</p>
                    <p className="text-xs text-muted-foreground">
                      HDFC, ICICI, SBI, Axis &amp; 40+ banks
                    </p>
                  </div>
                </label>

                <label
                  className={`flex items-center gap-3 p-3.5 border rounded-md cursor-pointer transition-colors ${
                    paymentMethod === "cod"
                      ? "border-primary bg-primary/5"
                      : "border-border/60 hover:bg-muted/40"
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === "cod"}
                    onChange={() => setPaymentMethod("cod")}
                    className="accent-primary"
                  />
                  <div>
                    <p className="font-medium text-sm text-foreground">Cash on Delivery (COD)</p>
                    <p className="text-xs text-muted-foreground">
                      Pay with cash or UPI upon delivery
                    </p>
                  </div>
                </label>
              </div>
            </section>
          </div>

          {/* Right Column: Order Summary */}
          <div className="lg:col-span-5">
            <div className="bg-card border border-border/70 rounded-lg p-6 shadow-xs sticky top-28 space-y-6">
              <h2 className="font-display text-xl font-medium text-foreground pb-3 border-b border-border/50">
                Order Summary ({lines.reduce((acc, l) => acc + l.quantity, 0)})
              </h2>

              {/* Line items list */}
              <div className="space-y-3.5 max-h-72 overflow-y-auto pr-1">
                {lines.map((line) => (
                  <div
                    key={line.key}
                    className="flex items-center gap-3 text-sm pb-3 border-b border-border/30 last:border-0 last:pb-0"
                  >
                    <img
                      src={line.product.image}
                      alt={line.product.name}
                      className="h-14 w-14 object-cover rounded border border-border/40 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground truncate">{line.product.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {line.size} · Qty {line.quantity}
                      </p>
                    </div>
                    <span className="font-medium text-foreground shrink-0">
                      {formatPrice(
                        line.product.price * line.quantity,
                        line.product.currencyCode ?? currencyCode,
                      )}
                    </span>
                  </div>
                ))}
              </div>

              {/* Promo Code Box */}
              <div className="pt-2">
                <div className="flex gap-2">
                  <Input
                    placeholder="Promo code (try 'ARAYA10')"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="text-xs uppercase"
                  />
                  <Button
                    type="button"
                    onClick={() => void applyPromo()}
                    variant="outline"
                    className="shrink-0 text-xs px-3"
                  >
                    Apply
                  </Button>
                </div>
                {appliedPromo && (
                  <p className="text-xs text-emerald-700 mt-1.5 flex items-center gap-1">
                    <Sparkles className="h-3 w-3" /> Code &lsquo;{appliedPromo.code}&rsquo; applied
                    (-{formatPrice(appliedPromo.discount, currencyCode)})
                  </p>
                )}
                {promoError && <p className="text-xs text-destructive mt-1.5">{promoError}</p>}
              </div>

              {/* Price Calculation */}
              <div className="space-y-2 pt-3 border-t border-border/50 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal, currencyCode)}</span>
                </div>
                {appliedPromo && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Discount</span>
                    <span>-{formatPrice(appliedPromo.discount, currencyCode)}</span>
                  </div>
                )}
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping</span>
                  <span>{shippingCost === 0 ? "Complimentary" : formatPrice(shippingCost)}</span>
                </div>
                <div className="flex justify-between text-foreground font-semibold text-base pt-2 border-t border-border/50">
                  <span>Total Amount</span>
                  <span>{formatPrice(totalAmount, currencyCode)}</span>
                </div>
              </div>

              {/* Submit Button */}
              <Button type="submit" className="w-full store-button py-6 text-base">
                <Lock className="mr-2 h-4 w-4" /> Place Order ·{" "}
                {formatPrice(totalAmount, currencyCode)}
              </Button>

              {/* Trust Badges */}
              <div className="pt-4 border-t border-border/40 grid grid-cols-2 gap-3 text-[11px] text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
                  <span>365-Day Guarantee</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Package className="h-4 w-4 text-primary shrink-0" />
                  <span>Heirloom Gift Box</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Truck className="h-4 w-4 text-primary shrink-0" />
                  <span>Insured Transit</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Lock className="h-4 w-4 text-primary shrink-0" />
                  <span>256-bit Encrypted</span>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </StorefrontFrame>
  );
}
