import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Heart, ShoppingBag, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StorefrontFrame, useCart, useStorefrontMode, useWishlist } from "@/components/storefront";
import { formatPrice } from "@/data/storefront";

export const Route = createFileRoute("/wishlist")({
  head: () => ({
    meta: [
      {
        title: "Your Curated Wishlist | Saved Heirlooms | ARAYA Fine Atelier",
      },
      {
        name: "description",
        content:
          "Review and curate your favourite handcrafted demi-fine jewellery pieces. Saved 18K gold vermeil and recycled 925 sterling silver heirlooms ready for your atelier bag.",
      },
      {
        property: "og:title",
        content: "Your Curated Wishlist | Saved Heirlooms | ARAYA Fine Atelier",
      },
      {
        property: "og:description",
        content:
          "Review and curate your favourite handcrafted demi-fine jewellery pieces from ARAYA Fine Atelier.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/images/hero-model.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WishlistPage,
});

function WishlistPage() {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToBag } = useCart();
  const { catalogProducts } = useStorefrontMode();

  // Keep wishlisted items synced with live Shopify price / stock / variantId
  const syncedWishlist = wishlist.map(
    (saved) => catalogProducts.find((live) => live.slug === saved.slug) ?? saved,
  );

  const handleAddAllToBag = () => {
    syncedWishlist.forEach((item) => {
      addToBag(
        item,
        item.category === "Rings" ? "Size 7" : "One size",
        item.defaultVariantId
          ? { variantId: item.defaultVariantId, openDrawer: true }
          : undefined,
      );
    });
  };

  const recommendations = catalogProducts.slice(0, 3);

  return (
    <StorefrontFrame>
      <div className="section-wrap">
        <section className="page-title-block">
          <div>
            <p className="eyebrow">Personal curations · Saved pieces</p>
            <h1 className="page-title">Your Wishlist</h1>
            <p className="page-description">
              Treasured designs kept close. Add them to your bag whenever you are ready.
            </p>
          </div>
          {wishlist.length > 0 && (
            <Button onClick={handleAddAllToBag} className="store-button">
              <ShoppingBag className="mr-1.5 h-4 w-4" /> Move all to bag ({wishlist.length})
            </Button>
          )}
        </section>

        {wishlist.length === 0 ? (
          <div className="text-center py-20 px-4 bg-card border border-border/50 rounded-lg my-8 max-w-xl mx-auto shadow-xs">
            <Heart className="h-12 w-12 text-muted-foreground/40 mx-auto mb-4 stroke-1" />
            <h2 className="font-display text-2xl font-medium text-foreground">
              Your wishlist is waiting
            </h2>
            <p className="text-muted-foreground text-sm mt-2 max-w-md mx-auto">
              Tap the heart icon on any demi-fine creation while exploring our catalogue to keep it
              saved here for future layering rituals.
            </p>
            <div className="mt-6">
              <Button asChild className="store-button">
                <Link to="/collections/all">
                  Discover the collection <ArrowRight className="inline ml-1 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        ) : (
          <div className="product-grid my-8">
            {syncedWishlist.map((product) => (
              <article className="product-card" key={product.slug}>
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
                    className="favorite-button is-favorite"
                    onClick={() => removeFromWishlist(product.slug)}
                    aria-label={`Remove ${product.name} from wishlist`}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
                <div className="product-card-info">
                  <div className="product-meta">
                    <span>{product.material}</span>
                    <span>
                      <i /> {product.inStock === false ? "Sold out" : "In stock"}
                    </span>
                  </div>
                  <h3>
                    <Link to="/products/$slug" params={{ slug: product.slug }}>
                      {product.name}
                    </Link>
                  </h3>
                  <p className="product-price">
                    {formatPrice(product.price, product.currencyCode)}
                  </p>
                  <div className="product-fit">
                    <span>{product.fit}</span>
                  </div>
                  <div className="flex gap-2 mt-2">
                    <Button
                      className="store-button flex-1"
                      disabled={product.inStock === false}
                      onClick={() =>
                        addToBag(
                          product,
                          product.category === "Rings" ? "Size 7" : "One size",
                          product.defaultVariantId
                            ? { variantId: product.defaultVariantId }
                            : undefined,
                        )
                      }
                    >
                      <ShoppingBag className="mr-1.5 h-4 w-4" />{" "}
                      {product.inStock === false ? "Sold out" : "Add to bag"}
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="border-border text-muted-foreground hover:text-destructive"
                      onClick={() => removeFromWishlist(product.slug)}
                      aria-label="Remove"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Recommended Stack */}
        <section className="my-16 pt-12 border-t border-border/60">
          <div className="section-heading-row mb-6">
            <div>
              <p className="eyebrow">Atelier recommendations</p>
              <h2 className="section-title">Pieces Worth Layering</h2>
            </div>
            <Link to="/collections/all" className="section-link">
              Shop entire catalogue <ArrowRight />
            </Link>
          </div>
          <div className="product-grid">
            {recommendations.map((item) => (
              <article className="product-card" key={item.slug}>
                <div className="product-visual">
                  <Link
                    to="/products/$slug"
                    params={{ slug: item.slug }}
                    className="product-image-link"
                  >
                    <img src={item.image} alt={item.name} loading="lazy" />
                  </Link>
                  <span className="product-badge">{item.badge}</span>
                </div>
                <div className="product-card-info">
                  <div className="product-meta">
                    <span>{item.material}</span>
                  </div>
                  <h3>
                    <Link to="/products/$slug" params={{ slug: item.slug }}>
                      {item.name}
                    </Link>
                  </h3>
                  <p className="product-price">{formatPrice(item.price, item.currencyCode)}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </StorefrontFrame>
  );
}
