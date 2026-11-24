import { useState, createContext, useContext, useMemo, type FormEvent, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Heart,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { formatPrice, type StoreProduct } from "@/data/storefront";

export const complimentaryShippingThreshold = 2500;

type CartLine = {
  product: StoreProduct;
  size: string;
  quantity: number;
};

type CartContextValue = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  bagOpen: boolean;
  addToBag: (product: StoreProduct, size?: string) => void;
  openBag: () => void;
  closeBag: () => void;
  changeQuantity: (key: string, delta: number) => void;
  removeLine: (key: string) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const value = useMemo<CartContextValue>(() => {
    const addToBag = (product: StoreProduct, size = "One size") => {
      setLines((current) => {
        const existing = current.find(
          (line) => line.product.slug === product.slug && line.size === size,
        );
        if (existing) {
          return current.map((line) =>
            line === existing ? { ...line, quantity: line.quantity + 1 } : line,
          );
        }
        return [...current, { product, size, quantity: 1 }];
      });
      setBagOpen(true);
    };
    const changeQuantity = (key: string, delta: number) => {
      setLines((current) =>
        current
          .map((line) =>
            `${line.product.slug}-${line.size}` === key
              ? { ...line, quantity: line.quantity + delta }
              : line,
          )
          .filter((line) => line.quantity > 0),
      );
    };
    const removeLine = (key: string) => {
      setLines((current) => current.filter((line) => `${line.product.slug}-${line.size}` !== key));
    };
    return {
      lines,
      count: lines.reduce((sum, line) => sum + line.quantity, 0),
      subtotal: lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0),
      bagOpen,
      addToBag,
      openBag: () => setBagOpen(true),
      closeBag: () => setBagOpen(false),
      changeQuantity,
      removeLine,
    };
  }, [bagOpen, lines]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("Storefront cart must be used inside CartProvider.");
  }
  return context;
}

function Header() {
  const { count, openBag } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="store-header">
      <div className="announcement-bar">
        <span>Complimentary shipping over ₹2,500</span>
        <span>One-year authenticity warranty</span>
        <span>INR (₹) <i /> Stylist concierge</span>
      </div>
      <div className="header-main">
        <Link to="/" className="header-kicker">Demi-fine atelier</Link>
        <Link to="/" className="wordmark" aria-label="ARAYA home">ARAYA</Link>
        <div className="header-actions">
          <Button asChild variant="ghost" size="icon" className="header-icon" aria-label="Search collections">
            <Link to="/collections/all" title="Search collections"><Search /></Link>
          </Button>
          <Button asChild variant="ghost" size="icon" className="header-icon" aria-label="Browse collections">
            <Link to="/collections/all" title="Browse collections"><Heart /></Link>
          </Button>
          <Button variant="ghost" size="icon" className="header-icon bag-trigger" onClick={openBag} aria-label={`Shopping bag, ${count} items`}>
            <ShoppingBag />
            <span>{count}</span>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="header-icon mobile-menu-trigger"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <Menu />
          </Button>
        </div>
      </div>
      <nav className={`main-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
        <Link to="/collections/all" onClick={() => setMenuOpen(false)}>Shop all</Link>
        <Link to="/collections/all" onClick={() => setMenuOpen(false)}>Earrings</Link>
        <Link to="/collections/all" onClick={() => setMenuOpen(false)}>Necklaces &amp; pendants</Link>
        <Link to="/collections/all" onClick={() => setMenuOpen(false)}>Bracelets &amp; cuffs</Link>
        <Link to="/collections/all" onClick={() => setMenuOpen(false)}>Rings</Link>
        <Link to="/" hash="story" onClick={() => setMenuOpen(false)}>Our story</Link>
      </nav>
    </header>
  );
}

export function StorefrontFrame({ children }: { children: ReactNode }) {
  return (
    <div className="storefront">
      <Header />
      <main>{children}</main>
      <Footer />
      <CartDrawer />
      <a className="concierge-float" href="mailto:concierge@araya.example" aria-label="Contact stylist concierge">
        <span className="concierge-dot" />
      </a>
    </div>
  );
}

function Footer() {
  const [subscribed, setSubscribed] = useState(false);
  const submitEmail = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubscribed(true);
  };

  return (
    <footer className="store-footer">
      <div className="footer-columns">
        <div className="footer-brand">
          <Link to="/" className="footer-wordmark">ARAYA</Link>
          <p>Contemporary demi-fine jewellery crafted with certified recycled 925 sterling silver and 18-karat ethical gold vermeil. Modern heirlooms sculpted for daily poetry.</p>
          <span className="footer-certification">◎ Certified recycled &nbsp; ◉ 18K vermeil</span>
        </div>
        <div className="footer-links">
          <p className="footer-heading">Collections</p>
          <Link to="/collections/all">New releases</Link>
          <Link to="/collections/all">Earrings &amp; studs</Link>
          <Link to="/collections/all">Chains &amp; pendants</Link>
          <Link to="/collections/all">Signets &amp; stacking rings</Link>
          <Link to="/collections/all">Solid cuffs &amp; bangles</Link>
        </div>
        <div className="footer-links">
          <p className="footer-heading">Client care</p>
          <a href="mailto:care@araya.example">Jewellery care guide</a>
          <a href="mailto:care@araya.example">Complimentary sizing</a>
          <a href="mailto:care@araya.example">Shipping &amp; returns</a>
          <a href="mailto:care@araya.example">One-year guarantee</a>
          <a href="mailto:concierge@araya.example">Stylist concierge</a>
        </div>
        <div className="footer-gazette">
          <p className="footer-heading">The gazette</p>
          <p>Receive private previews of limited edition archive drops, gemstone origins, and tactile styling notes.</p>
          <form onSubmit={submitEmail} className="newsletter-form">
            <Input aria-label="Email address" type="email" placeholder="Enter your email address" required />
            <Button type="submit" variant="default" className="newsletter-submit">{subscribed ? "Joined" : "Join"}</Button>
          </form>
          <span className="newsletter-note">By subscribing, you accept our Privacy Policy.</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 ARAYA Fine Atelier. All rights reserved.</span>
        <div><a href="mailto:care@araya.example">Privacy</a><a href="mailto:care@araya.example">Terms</a></div>
        <span className="payment-note">UPI &nbsp; · &nbsp; Visa / Mastercard &nbsp; · &nbsp; Netbanking</span>
      </div>
    </footer>
  );
}

function CartDrawer() {
  const { lines, subtotal, bagOpen, closeBag, changeQuantity, removeLine } = useCart();
  const [checkoutMessage, setCheckoutMessage] = useState(false);
  const amountToFreeShipping = Math.max(complimentaryShippingThreshold - subtotal, 0);

  return (
    <Sheet open={bagOpen} onOpenChange={(open) => !open && closeBag()}>
      <SheetContent side="right" className="bag-sheet">
        <SheetHeader className="bag-heading">
          <SheetTitle>Your bag <span>({lines.reduce((sum, line) => sum + line.quantity, 0)})</span></SheetTitle>
          <SheetDescription>Thoughtfully chosen, made to be kept.</SheetDescription>
        </SheetHeader>
        {lines.length === 0 ? (
          <div className="bag-empty">
            <ShoppingBag aria-hidden="true" />
            <p>Your bag is waiting for a little something.</p>
            <Button asChild className="store-button">
              <Link to="/collections/all" onClick={closeBag}>Explore the collection</Link>
            </Button>
          </div>
        ) : (
          <>
            {amountToFreeShipping > 0 ? (
              <p className="shipping-note">You are {formatPrice(amountToFreeShipping)} away from complimentary shipping.</p>
            ) : (
              <p className="shipping-note">Your order ships complimentary.</p>
            )}
            <div className="bag-lines">
              {lines.map((line) => {
                const key = `${line.product.slug}-${line.size}`;
                return (
                  <article className="bag-line" key={key}>
                    <Link to="/products/$slug" params={{ slug: line.product.slug }} onClick={closeBag} className="bag-line-image">
                      <img src={line.product.image} alt={line.product.name} />
                    </Link>
                    <div className="bag-line-content">
                      <Link to="/products/$slug" params={{ slug: line.product.slug }} onClick={closeBag} className="bag-line-name">{line.product.name}</Link>
                      <span className="bag-line-size">{line.size}</span>
                      <span className="bag-line-price">{formatPrice(line.product.price)}</span>
                      <div className="bag-line-controls">
                        <div className="quantity-control" aria-label={`Quantity for ${line.product.name}`}>
                          <Button variant="ghost" size="icon" onClick={() => changeQuantity(key, -1)} aria-label="Decrease quantity"><Minus /></Button>
                          <span>{line.quantity}</span>
                          <Button variant="ghost" size="icon" onClick={() => changeQuantity(key, 1)} aria-label="Increase quantity"><Plus /></Button>
                        </div>
                        <Button variant="ghost" size="icon" onClick={() => removeLine(key)} aria-label={`Remove ${line.product.name}`}>
                          <Trash2 />
                        </Button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
            <div className="bag-summary">
              <div><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
              <p>Shipping and taxes calculated at checkout.</p>
              <Button type="button" className="store-button checkout-button" onClick={() => setCheckoutMessage(true)}>
                Continue to checkout <ArrowRight />
              </Button>
              {checkoutMessage && <p className="checkout-note">Checkout is not connected in this preview.</p>}
              <Button variant="link" className="continue-shopping" onClick={closeBag}>Continue shopping</Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

export function ProductCard({ product }: { product: StoreProduct }) {
  const { addToBag } = useCart();
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <article className="product-card">
      <div className="product-visual">
        <Link to="/products/$slug" params={{ slug: product.slug }} className="product-image-link" aria-label={`View ${product.name}`}>
          <img src={product.image} alt={product.name} loading="lazy" />
        </Link>
        <span className="product-badge">{product.badge}</span>
        <Button
          variant="ghost"
          size="icon"
          className={`favorite-button${isFavorite ? " is-favorite" : ""}`}
          onClick={() => setIsFavorite((favorite) => !favorite)}
          aria-label={isFavorite ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
        >
          <Heart fill={isFavorite ? "currentColor" : "none"} />
        </Button>
      </div>
      <div className="product-card-info">
        <div className="product-meta"><span>{product.material}</span><span><i /> In stock</span></div>
        <h3><Link to="/products/$slug" params={{ slug: product.slug }}>{product.name}</Link></h3>
        <p className="product-price">{formatPrice(product.price)}</p>
        <div className="product-fit"><span>{product.fit}</span></div>
        <Button className="store-button card-add-button" onClick={() => addToBag(product, product.category === "Rings" ? "Size 6" : "One size")}>
          <ShoppingBag /> Add to bag
        </Button>
      </div>
    </article>
  );
}

export function ProductGrid({ items }: { items: StoreProduct[] }) {
  return <div className="product-grid">{items.map((product) => <ProductCard key={product.slug} product={product} />)}</div>;
}