import {
  useState,
  createContext,
  useContext,
  useMemo,
  useEffect,
  useCallback,
  useRef,
  type FormEvent,
  type ReactNode,
} from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowRight,
  ExternalLink,
  Heart,
  Loader2,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  X,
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
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { formatPrice, products as localProducts, type StoreProduct } from "@/data/storefront";
import {
  addLinesToShopifyCart,
  applyShopifyDiscountCodes,
  clearCartId,
  createShopifyCart,
  fetchSearchProducts,
  fetchShopifyCart,
  formatVariantLabel,
  getStoredCartId,
  isShopifyClientConfigured,
  mapShopifyCartLineToProduct,
  removeShopifyCartLines,
  updateShopifyCartLines,
  type ShopifyCart,
  type ShopifyDiscountCode,
} from "@/lib/shopify";

export const complimentaryShippingThreshold = 2500;

// ======================== SHOPIFY STATUS CONTEXT ========================

type StorefrontModeContextValue = {
  isShopifyMode: boolean;
  currencyCode: string;
  catalogProducts: StoreProduct[];
  storeDomain: string;
  shopName: string | null;
};

const StorefrontModeContext = createContext<StorefrontModeContextValue>({
  isShopifyMode: false,
  currencyCode: "INR",
  catalogProducts: localProducts,
  storeDomain: "",
  shopName: null,
});

export function StorefrontModeProvider({
  children,
  value,
}: {
  children: ReactNode;
  value: StorefrontModeContextValue;
}) {
  return (
    <StorefrontModeContext.Provider value={value}>{children}</StorefrontModeContext.Provider>
  );
}

export function useStorefrontMode() {
  return useContext(StorefrontModeContext);
}

// ======================== CART CONTEXT ========================

export type CartLine = {
  key: string;
  lineId?: string;
  variantId?: string;
  product: StoreProduct;
  size: string;
  quantity: number;
};

export type AddToBagOptions = {
  variantId?: string;
  quantity?: number;
  openDrawer?: boolean;
};

type CartContextValue = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  currencyCode: string;
  checkoutUrl: string | null;
  discountCodes: ShopifyDiscountCode[];
  isShopifyMode: boolean;
  isSyncing: boolean;
  cartError: string | null;
  bagOpen: boolean;
  addToBag: (product: StoreProduct, size?: string, options?: AddToBagOptions) => void;
  openBag: () => void;
  closeBag: () => void;
  changeQuantity: (key: string, delta: number) => void;
  removeLine: (key: string) => void;
  clearCart: () => void;
  applyDiscountCode: (code: string) => Promise<{ ok: boolean; error?: string }>;
  clearCartError: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

function mapShopifyCartToLines(cart: ShopifyCart): CartLine[] {
  return cart.lines.nodes.map((line) => {
    const product = mapShopifyCartLineToProduct(line);
    const size = formatVariantLabel(line);
    return {
      key: line.id,
      lineId: line.id,
      variantId: line.merchandise.id,
      product,
      size,
      quantity: line.quantity,
    };
  });
}

function getLegacyLineKey(product: StoreProduct, size: string) {
  return `${product.slug}-${size}`;
}

export function CartProvider({
  children,
  useShopify: useShopifyProp,
  defaultCurrency = "INR",
}: {
  children: ReactNode;
  useShopify?: boolean;
  defaultCurrency?: string;
}) {
  const clientShopifyReady = isShopifyClientConfigured();
  const isShopifyMode = useShopifyProp ?? clientShopifyReady;

  const [lines, setLines] = useState<CartLine[]>(() => {
    if (isShopifyMode) return [];
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("araya_cart");
        if (stored) {
          const parsed = JSON.parse(stored) as Array<{
            key?: string;
            product: StoreProduct;
            size: string;
            quantity: number;
          }>;
          return parsed.map((entry) => ({
            key: entry.key ?? getLegacyLineKey(entry.product, entry.size),
            product: entry.product,
            size: entry.size,
            quantity: entry.quantity,
          }));
        }
      } catch {
        // Fallback to empty cart
      }
    }
    return [];
  });

  const [bagOpen, setBagOpen] = useState(false);
  const [cartId, setCartId] = useState<string | null>(null);
  const [checkoutUrl, setCheckoutUrl] = useState<string | null>(null);
  const [discountCodes, setDiscountCodes] = useState<ShopifyDiscountCode[]>([]);
  const [currencyCode, setCurrencyCode] = useState<string>(defaultCurrency);
  const [isSyncing, setIsSyncing] = useState(false);
  const [cartError, setCartError] = useState<string | null>(null);
  const [shopifySubtotal, setShopifySubtotal] = useState<number | null>(null);

  const cartIdRef = useRef<string | null>(null);
  cartIdRef.current = cartId;

  const applyShopifyCartState = useCallback((cart: ShopifyCart | null) => {
    if (!cart) {
      setCartId(null);
      setCheckoutUrl(null);
      setDiscountCodes([]);
      setLines([]);
      setShopifySubtotal(null);
      return;
    }
    setCartId(cart.id);
    setCheckoutUrl(cart.checkoutUrl);
    setDiscountCodes(cart.discountCodes ?? []);
    setLines(mapShopifyCartToLines(cart));
    const parsedSub = Number.parseFloat(cart.cost.subtotalAmount.amount);
    setShopifySubtotal(Number.isFinite(parsedSub) ? parsedSub : null);
    if (cart.cost.subtotalAmount.currencyCode) {
      setCurrencyCode(cart.cost.subtotalAmount.currencyCode);
    }
  }, []);

  // Hydrate existing Shopify cart from localStorage on mount
  useEffect(() => {
    if (!isShopifyMode || typeof window === "undefined") return;
    if (!clientShopifyReady) return;

    const existingId = getStoredCartId();
    if (!existingId) return;

    let cancelled = false;
    setIsSyncing(true);
    fetchShopifyCart(existingId)
      .then((cart) => {
        if (!cancelled) {
          applyShopifyCartState(cart);
        }
      })
      .catch(() => {
        if (!cancelled) {
          clearCartId();
        }
      })
      .finally(() => {
        if (!cancelled) setIsSyncing(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isShopifyMode, clientShopifyReady, applyShopifyCartState]);

  // Persist local cart only in non-Shopify mode
  useEffect(() => {
    if (isShopifyMode || typeof window === "undefined") return;
    try {
      localStorage.setItem("araya_cart", JSON.stringify(lines));
    } catch {
      // Ignore write error
    }
  }, [lines, isShopifyMode]);

  const addToBag = useCallback(
    (product: StoreProduct, size = "One size", options?: AddToBagOptions) => {
      const quantity = Math.max(1, options?.quantity ?? 1);
      const shouldOpen = options?.openDrawer ?? true;
      const resolvedVariantId = options?.variantId ?? product.defaultVariantId;
      setCartError(null);

      // Shopify Cart API path when connected via public Storefront token
      if (isShopifyMode && clientShopifyReady && resolvedVariantId) {
        if (shouldOpen) setBagOpen(true);
        setIsSyncing(true);

        const execute = async () => {
          const activeId = cartIdRef.current ?? getStoredCartId();
          const lineInput = [{ merchandiseId: resolvedVariantId, quantity }];

          const result = activeId
            ? await addLinesToShopifyCart(activeId, lineInput)
            : await createShopifyCart(lineInput);

          // Recover automatically if the stored cart expired or was already checked out
          if (!result.cart && activeId) {
            clearCartId();
            const fresh = await createShopifyCart(lineInput);
            if (fresh.userErrors.length > 0) {
              setCartError(fresh.userErrors.map((e) => e.message).join(" "));
            }
            applyShopifyCartState(fresh.cart);
            return;
          }

          if (result.userErrors.length > 0) {
            setCartError(result.userErrors.map((e) => e.message).join(" "));
          }
          if (result.cart) {
            applyShopifyCartState(result.cart);
          }
        };

        execute()
          .catch((err) => {
            setCartError(
              err instanceof Error
                ? err.message
                : "Could not update your Shopify bag. Please try again.",
            );
          })
          .finally(() => {
            setIsSyncing(false);
          });
        return;
      }

      // Local fallback path (used before Shopify is configured & in unit tests)
      const key = getLegacyLineKey(product, size);
      setLines((current) => {
        const existing = current.find((line) => line.key === key);
        if (existing) {
          return current.map((line) =>
            line.key === key ? { ...line, quantity: line.quantity + quantity } : line,
          );
        }
        const nextLine: CartLine = { key, product, size, quantity };
        if (resolvedVariantId) {
          nextLine.variantId = resolvedVariantId;
        }
        return [...current, nextLine];
      });
      if (shouldOpen) setBagOpen(true);
    },
    [isShopifyMode, clientShopifyReady, applyShopifyCartState],
  );

  const changeQuantity = useCallback(
    (key: string, delta: number) => {
      setCartError(null);

      if (isShopifyMode && clientShopifyReady && cartIdRef.current) {
        const target = lines.find((line) => line.key === key);
        if (!target?.lineId) return;
        const nextQty = target.quantity + delta;
        const activeId = cartIdRef.current;

        setIsSyncing(true);
        const promise =
          nextQty <= 0
            ? removeShopifyCartLines(activeId, [target.lineId])
            : updateShopifyCartLines(activeId, [{ id: target.lineId, quantity: nextQty }]);

        promise
          .then((result) => {
            if (result.userErrors.length > 0) {
              setCartError(result.userErrors.map((e) => e.message).join(" "));
            }
            if (result.cart) applyShopifyCartState(result.cart);
          })
          .catch((err) => {
            setCartError(err instanceof Error ? err.message : "Could not update quantity.");
          })
          .finally(() => setIsSyncing(false));
        return;
      }

      setLines((current) =>
        current
          .map((line) => (line.key === key ? { ...line, quantity: line.quantity + delta } : line))
          .filter((line) => line.quantity > 0),
      );
    },
    [isShopifyMode, clientShopifyReady, lines, applyShopifyCartState],
  );

  const removeLine = useCallback(
    (key: string) => {
      setCartError(null);

      if (isShopifyMode && clientShopifyReady && cartIdRef.current) {
        const target = lines.find((line) => line.key === key);
        if (!target?.lineId) return;
        setIsSyncing(true);
        removeShopifyCartLines(cartIdRef.current, [target.lineId])
          .then((result) => {
            if (result.userErrors.length > 0) {
              setCartError(result.userErrors.map((e) => e.message).join(" "));
            }
            if (result.cart) applyShopifyCartState(result.cart);
          })
          .catch((err) => {
            setCartError(err instanceof Error ? err.message : "Could not remove item.");
          })
          .finally(() => setIsSyncing(false));
        return;
      }

      setLines((current) => current.filter((line) => line.key !== key));
    },
    [isShopifyMode, clientShopifyReady, lines, applyShopifyCartState],
  );

  const clearCart = useCallback(() => {
    setCartError(null);
    if (isShopifyMode && clientShopifyReady) {
      clearCartId();
      applyShopifyCartState(null);
      return;
    }
    setLines([]);
  }, [isShopifyMode, clientShopifyReady, applyShopifyCartState]);

  const applyDiscountCode = useCallback(
    async (rawCode: string): Promise<{ ok: boolean; error?: string }> => {
      const code = rawCode.trim().toUpperCase();
      if (!code) return { ok: false, error: "Enter a discount code." };

      if (!isShopifyMode || !clientShopifyReady || !cartIdRef.current) {
        return { ok: false, error: "Connect Shopify to validate live discount codes." };
      }

      setIsSyncing(true);
      setCartError(null);
      try {
        const result = await applyShopifyDiscountCodes(cartIdRef.current, [code]);
        if (result.userErrors.length > 0) {
          const msg = result.userErrors.map((e) => e.message).join(" ");
          setCartError(msg);
          return { ok: false, error: msg };
        }
        if (result.cart) {
          applyShopifyCartState(result.cart);
          const matched = result.cart.discountCodes.find(
            (dc) => dc.code.toUpperCase() === code,
          );
          if (matched && !matched.applicable) {
            return { ok: false, error: `Code '${code}' is not applicable to this cart.` };
          }
          return { ok: true };
        }
        return { ok: false, error: "Could not apply discount code." };
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Failed to apply discount code.";
        setCartError(msg);
        return { ok: false, error: msg };
      } finally {
        setIsSyncing(false);
      }
    },
    [isShopifyMode, clientShopifyReady, applyShopifyCartState],
  );

  const value = useMemo<CartContextValue>(() => {
    const computedSubtotal = lines.reduce(
      (sum, line) => sum + line.product.price * line.quantity,
      0,
    );
    return {
      lines,
      count: lines.reduce((sum, line) => sum + line.quantity, 0),
      subtotal: shopifySubtotal ?? computedSubtotal,
      currencyCode,
      checkoutUrl,
      discountCodes,
      isShopifyMode,
      isSyncing,
      cartError,
      bagOpen,
      addToBag,
      openBag: () => setBagOpen(true),
      closeBag: () => setBagOpen(false),
      changeQuantity,
      removeLine,
      clearCart,
      applyDiscountCode,
      clearCartError: () => setCartError(null),
    };
  }, [
    lines,
    shopifySubtotal,
    currencyCode,
    checkoutUrl,
    discountCodes,
    isShopifyMode,
    isSyncing,
    cartError,
    bagOpen,
    addToBag,
    changeQuantity,
    removeLine,
    clearCart,
    applyDiscountCode,
  ]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("Storefront cart must be used inside CartProvider.");
  }
  return context;
}

// ======================== WISHLIST CONTEXT ========================

type WishlistContextValue = {
  wishlist: StoreProduct[];
  wishlistCount: number;
  toggleWishlist: (product: StoreProduct) => void;
  isWishlisted: (slug: string) => boolean;
  removeFromWishlist: (slug: string) => void;
};

const WishlistContext = createContext<WishlistContextValue | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [wishlist, setWishlist] = useState<StoreProduct[]>(() => {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("araya_wishlist");
        if (stored) return JSON.parse(stored);
      } catch {
        // Fallback
      }
    }
    return [];
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("araya_wishlist", JSON.stringify(wishlist));
      } catch {
        // Ignore
      }
    }
  }, [wishlist]);

  const value = useMemo<WishlistContextValue>(() => {
    const isWishlisted = (slug: string) => wishlist.some((item) => item.slug === slug);
    const toggleWishlist = (product: StoreProduct) => {
      setWishlist((current) => {
        const exists = current.some((item) => item.slug === product.slug);
        if (exists) {
          return current.filter((item) => item.slug !== product.slug);
        }
        return [...current, product];
      });
    };
    const removeFromWishlist = (slug: string) => {
      setWishlist((current) => current.filter((item) => item.slug !== slug));
    };

    return {
      wishlist,
      wishlistCount: wishlist.length,
      toggleWishlist,
      isWishlisted,
      removeFromWishlist,
    };
  }, [wishlist]);

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error("Wishlist must be used inside WishlistProvider.");
  }
  return context;
}

// ======================== SEARCH MODAL ========================

function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [remoteResults, setRemoteResults] = useState<StoreProduct[] | null>(null);
  const [searching, setSearching] = useState(false);
  const navigate = useNavigate();
  const { isShopifyMode, catalogProducts } = useStorefrontMode();
  const clientShopifyReady = isShopifyClientConfigured();

  // Live Shopify Storefront search (debounced) when connected
  useEffect(() => {
    if (!open || !isShopifyMode || !clientShopifyReady) {
      setRemoteResults(null);
      return;
    }

    const q = searchQuery.trim();
    if (!q) {
      setRemoteResults([]);
      return;
    }

    let cancelled = false;
    const timer = window.setTimeout(() => {
      setSearching(true);
      fetchSearchProducts(q, { first: 10 })
        .then((res) => {
          if (!cancelled) setRemoteResults(res.products);
        })
        .catch(() => {
          if (!cancelled) setRemoteResults(null);
        })
        .finally(() => {
          if (!cancelled) setSearching(false);
        });
    }, 220);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [open, searchQuery, isShopifyMode, clientShopifyReady]);

  const matchingProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    if (remoteResults !== null) return remoteResults;
    return catalogProducts.filter((item) => {
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.material.toLowerCase().includes(q) ||
        item.badge.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, remoteResults, catalogProducts]);

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onClose();
      navigate({
        to: "/collections/all",
        search: { q: searchQuery.trim() },
      });
    }
  };

  const selectCategoryTag = (cat: string) => {
    onClose();
    navigate({
      to: "/collections/all",
      search: { category: cat },
    });
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="max-w-2xl bg-card border-border p-6 shadow-2xl">
        <DialogHeader className="pb-3 border-b border-border/50">
          <DialogTitle className="font-display text-2xl tracking-wide text-foreground">
            Search Collections
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSearchSubmit} className="relative mt-2">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            autoFocus
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by piece name, metal, category, or style..."
            className="pl-11 pr-10 py-5 text-base rounded-md border-border bg-background focus-visible:ring-ring"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              aria-label="Clear search"
            >
              {searching ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <X className="h-4 w-4" />
              )}
            </button>
          )}
        </form>

        {/* Quick Suggestion Chips */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs">
          <span className="text-muted-foreground mr-1">Popular:</span>
          {[
            "Rings",
            "Earrings",
            "Necklaces",
            "Cuffs",
            "Bracelets",
            "Gold Vermeil",
            "925 Silver",
          ].map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => selectCategoryTag(tag)}
              className="px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground hover:bg-accent transition-colors"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Search Results Preview */}
        <div className="mt-4 max-h-80 overflow-y-auto space-y-2 pr-1">
          {searchQuery.trim() && !searching && matchingProducts.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <p>No jewellery pieces match &ldquo;{searchQuery}&rdquo;</p>
              <p className="text-xs mt-1">
                Try searching for &ldquo;ring&rdquo;, &ldquo;chain&rdquo;, or &ldquo;vermeil&rdquo;
              </p>
            </div>
          )}

          {matchingProducts.map((item) => (
            <Link
              key={item.slug}
              to="/products/$slug"
              params={{ slug: item.slug }}
              onClick={onClose}
              className="flex items-center gap-3.5 p-2.5 rounded-md hover:bg-secondary/60 transition-colors group"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-14 w-14 object-cover rounded border border-border/40 shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h4 className="font-display font-medium text-foreground truncate group-hover:text-primary">
                    {item.name}
                  </h4>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-secondary uppercase tracking-wider text-muted-foreground shrink-0">
                    {item.badge}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground truncate">{item.material}</p>
              </div>
              <span className="font-medium text-sm text-foreground shrink-0">
                {formatPrice(item.price, item.currencyCode)}
              </span>
            </Link>
          ))}
        </div>

        {searchQuery.trim() && matchingProducts.length > 0 && (
          <div className="pt-3 border-t border-border/50 text-right">
            <Button
              type="button"
              variant="link"
              onClick={handleSearchSubmit}
              className="text-xs text-foreground font-medium p-0 h-auto"
            >
              View all {matchingProducts.length} results in catalogue{" "}
              <ArrowRight className="inline ml-1 h-3.5 w-3.5" />
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

// ======================== HEADER ========================

function Header() {
  const { count, openBag } = useCart();
  const { wishlistCount } = useWishlist();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <header className="store-header">
        <div className="announcement-bar">
          <span>Complimentary shipping over ₹2,500</span>
          <span>One-year authenticity warranty</span>
          <span>
            INR (₹) <i /> Stylist concierge
          </span>
        </div>
        <div className="header-main">
          <Link to="/" className="header-kicker">
            Demi-fine atelier
          </Link>
          <Link to="/" className="wordmark" aria-label="ARAYA home">
            ARAYA
          </Link>
          <div className="header-actions">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="header-icon"
              aria-label="Search collections"
              onClick={() => setSearchOpen(true)}
            >
              <Search />
            </Button>
            <Button
              asChild
              variant="ghost"
              size="icon"
              className="header-icon relative"
              aria-label={`Wishlist, ${wishlistCount} items`}
            >
              <Link to="/wishlist" title="View wishlist">
                <Heart />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-[10px] h-4 w-4 rounded-full flex items-center justify-center font-bold">
                    {wishlistCount}
                  </span>
                )}
              </Link>
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="header-icon bag-trigger"
              onClick={openBag}
              aria-label={`Shopping bag, ${count} items`}
            >
              <ShoppingBag />
              <span>{count}</span>
            </Button>
            <Button
              type="button"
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
          <Link to="/collections/all" onClick={() => setMenuOpen(false)}>
            Shop all
          </Link>
          <Link
            to="/collections/all"
            search={{ category: "Earrings" }}
            onClick={() => setMenuOpen(false)}
          >
            Earrings
          </Link>
          <Link
            to="/collections/all"
            search={{ category: "Necklaces" }}
            onClick={() => setMenuOpen(false)}
          >
            Necklaces &amp; pendants
          </Link>
          <Link
            to="/collections/all"
            search={{ category: "Cuffs" }}
            onClick={() => setMenuOpen(false)}
          >
            Cuffs &amp; bracelets
          </Link>
          <Link
            to="/collections/all"
            search={{ category: "Rings" }}
            onClick={() => setMenuOpen(false)}
          >
            Rings
          </Link>
          <Link to="/story" onClick={() => setMenuOpen(false)}>
            Our story
          </Link>
        </nav>
      </header>

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}

// ======================== FRAME ========================

export function StorefrontFrame({ children }: { children: ReactNode }) {
  return (
    <div className="storefront">
      <Header />
      <main>{children}</main>
      <Footer />
      <CartDrawer />
      <a
        className="concierge-float"
        href="mailto:concierge@araya.example"
        aria-label="Contact stylist concierge"
      >
        <span className="concierge-dot" />
      </a>
    </div>
  );
}

// ======================== FOOTER ========================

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
          <Link to="/" className="footer-wordmark">
            ARAYA
          </Link>
          <p>
            An independent demi-fine atelier creating modern heirloom jewellery. Each piece is
            sculpted in certified recycled 925 sterling silver and plated in thick 18-karat gold
            vermeil — hypoallergenic, nickel-free, and crafted for daily wear across India.
          </p>
          <span className="footer-certification">◎ Certified recycled &nbsp; ◉ 18K vermeil</span>
        </div>
        <div className="footer-links">
          <p className="footer-heading">Collections</p>
          <Link to="/collections/all">New releases</Link>
          <Link to="/collections/all" search={{ category: "Earrings" }}>
            Earrings &amp; studs
          </Link>
          <Link to="/collections/all" search={{ category: "Necklaces" }}>
            Chains &amp; pendants
          </Link>
          <Link to="/collections/all" search={{ category: "Rings" }}>
            Signets &amp; stacking rings
          </Link>
          <Link to="/collections/all" search={{ category: "Cuffs" }}>
            Solid cuffs &amp; bangles
          </Link>
        </div>
        <div className="footer-links">
          <p className="footer-heading">Client care</p>
          <Link to="/care">Jewellery care guide</Link>
          <Link to="/sizing">Complimentary sizing</Link>
          <Link to="/shipping">Shipping &amp; returns</Link>
          <Link to="/guarantee">One-year guarantee</Link>
          <a href="mailto:concierge@araya.example">Stylist concierge</a>
        </div>
        <div className="footer-gazette">
          <p className="footer-heading">The gazette</p>
          <p>
            Receive private previews of limited edition archive drops, gemstone origins, and tactile
            styling notes.
          </p>
          <form onSubmit={submitEmail} className="newsletter-form">
            <Input
              aria-label="Email address"
              type="email"
              placeholder="Enter your email address"
              required
            />
            <Button type="submit" variant="default" className="newsletter-submit">
              {subscribed ? "Joined" : "Join"}
            </Button>
          </form>
          <span className="newsletter-note">By subscribing, you accept our Privacy Policy.</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 ARAYA Fine Atelier. All rights reserved.</span>
        <div>
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
        </div>
        <span className="payment-note">
          UPI &nbsp; · &nbsp; Visa / Mastercard &nbsp; · &nbsp; Netbanking
        </span>
      </div>
    </footer>
  );
}

// ======================== CART DRAWER ========================

function CartDrawer() {
  const {
    lines,
    subtotal,
    currencyCode,
    checkoutUrl,
    isShopifyMode,
    isSyncing,
    cartError,
    bagOpen,
    closeBag,
    changeQuantity,
    removeLine,
    clearCartError,
  } = useCart();
  const amountToFreeShipping = Math.max(complimentaryShippingThreshold - subtotal, 0);

  return (
    <Sheet open={bagOpen} onOpenChange={(open) => !open && closeBag()}>
      <SheetContent side="right" className="bag-sheet">
        <SheetHeader className="bag-heading">
          <SheetTitle>
            Your bag <span>({lines.reduce((sum, line) => sum + line.quantity, 0)})</span>
            {isSyncing && <Loader2 className="inline ml-2 h-4 w-4 animate-spin opacity-60" />}
          </SheetTitle>
          <SheetDescription>Thoughtfully chosen, made to be kept.</SheetDescription>
        </SheetHeader>

        {cartError && (
          <div className="mx-4 mt-3 flex items-start gap-2 rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <span className="flex-1">{cartError}</span>
            <button type="button" onClick={clearCartError} aria-label="Dismiss bag error">
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {lines.length === 0 ? (
          <div className="bag-empty">
            <ShoppingBag aria-hidden="true" />
            <p>
              {isSyncing
                ? "Updating your bag..."
                : "Your bag is waiting for a little something."}
            </p>
            <Button asChild className="store-button">
              <Link to="/collections/all" onClick={closeBag}>
                Explore the collection
              </Link>
            </Button>
          </div>
        ) : (
          <>
            {amountToFreeShipping > 0 ? (
              <p className="shipping-note">
                You are {formatPrice(amountToFreeShipping, currencyCode)} away from complimentary
                shipping.
              </p>
            ) : (
              <p className="shipping-note">Your order ships complimentary.</p>
            )}
            <div className="bag-lines">
              {lines.map((line) => (
                <article className="bag-line" key={line.key}>
                  <Link
                    to="/products/$slug"
                    params={{ slug: line.product.slug }}
                    onClick={closeBag}
                    className="bag-line-image"
                  >
                    <img src={line.product.image} alt={line.product.name} />
                  </Link>
                  <div className="bag-line-content">
                    <Link
                      to="/products/$slug"
                      params={{ slug: line.product.slug }}
                      onClick={closeBag}
                      className="bag-line-name"
                    >
                      {line.product.name}
                    </Link>
                    <span className="bag-line-size">{line.size}</span>
                    <span className="bag-line-price">
                      {formatPrice(line.product.price, line.product.currencyCode ?? currencyCode)}
                    </span>
                    <div className="bag-line-controls">
                      <div
                        className="quantity-control"
                        aria-label={`Quantity for ${line.product.name}`}
                      >
                        <Button
                          variant="ghost"
                          size="icon"
                          disabled={isSyncing}
                          onClick={() => changeQuantity(line.key, -1)}
                          aria-label="Decrease quantity"
                        >
                          <Minus />
                        </Button>
                        <span>{line.quantity}</span>
                        <Button
                          variant="ghost"
                          size="icon"
                          disabled={isSyncing}
                          onClick={() => changeQuantity(line.key, 1)}
                          aria-label="Increase quantity"
                        >
                          <Plus />
                        </Button>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        disabled={isSyncing}
                        onClick={() => removeLine(line.key)}
                        aria-label={`Remove ${line.product.name}`}
                      >
                        <Trash2 />
                      </Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="bag-summary">
              <div>
                <span>Subtotal</span>
                <strong>{formatPrice(subtotal, currencyCode)}</strong>
              </div>
              <p>
                {isShopifyMode
                  ? "Taxes, discounts & shipping calculated securely at Shopify checkout."
                  : "Shipping and taxes calculated at checkout."}
              </p>
              {isShopifyMode && checkoutUrl ? (
                <div className="space-y-2">
                  <Button asChild className="store-button checkout-button" disabled={isSyncing}>
                    <a href={checkoutUrl}>
                      Proceed to Shopify Checkout <ExternalLink className="inline ml-1 h-4 w-4" />
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="w-full text-xs"
                    onClick={closeBag}
                  >
                    <Link to="/checkout">Review bag &amp; apply promo code</Link>
                  </Button>
                </div>
              ) : (
                <Button asChild className="store-button checkout-button" onClick={closeBag}>
                  <Link to="/checkout">
                    Continue to checkout <ArrowRight className="inline ml-1 h-4 w-4" />
                  </Link>
                </Button>
              )}
              <Button variant="link" className="continue-shopping" onClick={closeBag}>
                Continue shopping
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

// ======================== PRODUCT CARD ========================

export function ProductCard({ product }: { product: StoreProduct }) {
  const { addToBag } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const isFavorite = isWishlisted(product.slug);
  const inStock = product.inStock !== false;
  const defaultSize =
    product.variants?.find((v) => v.availableForSale)?.title &&
    product.variants.find((v) => v.availableForSale)?.title !== "Default Title"
      ? (product.variants.find((v) => v.availableForSale)?.title ?? "One size")
      : product.category === "Rings"
        ? "Size 6"
        : "One size";

  return (
    <article className="product-card">
      <div className="product-visual">
        <Link
          to="/products/$slug"
          params={{ slug: product.slug }}
          className="product-image-link"
          aria-label={`View ${product.name}`}
        >
          <img src={product.image} alt={product.name} loading="lazy" />
        </Link>
        <span className="product-badge">{product.badge}</span>
        <Button
          variant="ghost"
          size="icon"
          className={`favorite-button${isFavorite ? " is-favorite" : ""}`}
          onClick={() => toggleWishlist(product)}
          aria-label={
            isFavorite ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`
          }
        >
          <Heart fill={isFavorite ? "currentColor" : "none"} />
        </Button>
      </div>
      <div className="product-card-info">
        <div className="product-meta">
          <span>{product.material}</span>
          <span>
            <i /> {inStock ? "In stock" : "Sold out"}
          </span>
        </div>
        <h3>
          <Link to="/products/$slug" params={{ slug: product.slug }}>
            {product.name}
          </Link>
        </h3>
        <p className="product-price">{formatPrice(product.price, product.currencyCode)}</p>
        <div className="product-fit">
          <span>{product.fit}</span>
        </div>
        <Button
          className="store-button card-add-button"
          disabled={!inStock}
          onClick={() =>
            addToBag(
              product,
              defaultSize,
              product.defaultVariantId ? { variantId: product.defaultVariantId } : undefined,
            )
          }
        >
          <ShoppingBag /> {inStock ? "Add to bag" : "Sold out"}
        </Button>
      </div>
    </article>
  );
}

export function ProductGrid({ items }: { items: StoreProduct[] }) {
  return (
    <div className="product-grid">
      {items.map((product) => (
        <ProductCard key={product.slug} product={product} />
      ))}
    </div>
  );
}
