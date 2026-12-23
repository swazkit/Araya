import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Heart, Minus, Plus, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  ProductGrid,
  StorefrontFrame,
  useCart,
  useStorefrontMode,
  useWishlist,
} from "@/components/storefront";
import {
  formatPrice,
  getProduct,
  products as localProducts,
  type ProductVariant,
  type StoreProduct,
} from "@/data/storefront";
import { getProductByHandleServerFn } from "@/lib/shopify/server";

const packaging = { url: "/images/heirloom-packaging.jpg" };

export const Route = createFileRoute("/products/$slug")({
  loader: async ({ params, context }) => {
    try {
      return await context.queryClient.ensureQueryData({
        queryKey: ["shopify", "product", params.slug],
        queryFn: () => getProductByHandleServerFn({ data: params.slug }),
        staleTime: 60_000,
      });
    } catch {
      const product = getProduct(params.slug, localProducts);
      return {
        product,
        related: localProducts.filter((item) => item.slug !== params.slug).slice(0, 3),
        source: "local" as const,
        currencyCode: "INR",
      };
    }
  },
  head: ({ params, loaderData }) => {
    const product = loaderData?.product ?? getProduct(params.slug);
    const title = product?.seo?.title
      ? product.seo.title
      : product
        ? `${product.name} | Demi-Fine Jewellery | ARAYA Fine Atelier`
        : "Fine Jewellery Piece | ARAYA Fine Atelier";
    const description = product?.seo?.description
      ? product.seo.description
      : product
        ? `${product.description} Handcrafted in ${product.material}. Hypoallergenic, nickel-free, and covered by our one-year atelier guarantee.`
        : "Discover contemporary demi-fine jewellery from ARAYA Fine Atelier.";
    const image = product?.image || "/images/hero-model.jpg";
    const keywords = product
      ? `${product.name}, ${product.category}, ${product.material}, demi-fine jewellery, ethical jewelry India, ARAYA`
      : "demi-fine jewellery, 18k gold vermeil, recycled silver, ARAYA";

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { name: "keywords", content: keywords },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "product" },
        { property: "og:image", content: image },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: image },
      ],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const { slug } = Route.useParams();
  const loaderData = Route.useLoaderData();
  const { catalogProducts } = useStorefrontMode();
  const product = loaderData?.product ?? getProduct(slug, catalogProducts);

  if (!product) {
    return (
      <StorefrontFrame>
        <div className="section-wrap page-title-block">
          <div>
            <p className="eyebrow">ARAYA fine atelier</p>
            <h1 className="page-title">Piece not found</h1>
            <Button asChild className="store-button">
              <Link to="/collections/all">Explore all collections</Link>
            </Button>
          </div>
        </div>
      </StorefrontFrame>
    );
  }

  const related =
    loaderData?.related && loaderData.related.length > 0
      ? loaderData.related
      : catalogProducts.filter((item) => item.slug !== product.slug).slice(0, 3);

  return <ProductDetail key={product.slug} product={product} related={related} />;
}

function resolveSelectedVariant(
  product: StoreProduct,
  selectedOptions: Record<string, string>,
): ProductVariant | undefined {
  const variants = product.variants;
  if (!variants || variants.length === 0) return undefined;

  const exact = variants.find((variant) =>
    variant.selectedOptions.every((opt) => selectedOptions[opt.name] === opt.value),
  );
  return exact ?? variants.find((v) => v.availableForSale) ?? variants[0];
}

function ProductDetail({
  product,
  related,
}: {
  product: StoreProduct;
  related: StoreProduct[];
}) {
  const { addToBag } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const isFavorite = isWishlisted(product.slug);

  const hasShopifyVariants = Boolean(product.variants && product.variants.length > 0);
  const shopifyOptions = useMemo(() => product.options ?? [], [product.options]);

  const initialOptions = useMemo(() => {
    const map: Record<string, string> = {};
    const firstAvailable =
      product.variants?.find((v) => v.availableForSale) ?? product.variants?.[0];
    if (firstAvailable) {
      for (const opt of firstAvailable.selectedOptions) {
        map[opt.name] = opt.value;
      }
    } else {
      for (const opt of shopifyOptions) {
        if (opt.values[0]) map[opt.name] = opt.values[0];
      }
    }
    return map;
  }, [product.variants, shopifyOptions]);

  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(initialOptions);
  const [selectedSize, setSelectedSize] = useState("7");
  const [quantity, setQuantity] = useState(1);

  const activeVariant = useMemo(
    () => (hasShopifyVariants ? resolveSelectedVariant(product, selectedOptions) : undefined),
    [hasShopifyVariants, product, selectedOptions],
  );

  const thumbnails = useMemo(() => {
    if (product.images && product.images.length > 0) {
      return product.images.map((img) => img.url).slice(0, 6);
    }
    return [product.image, ...related.map((item) => item.image)].slice(0, 4);
  }, [product.images, product.image, related]);

  const [selectedImage, setSelectedImage] = useState(product.image);

  useEffect(() => {
    if (activeVariant?.image) {
      setSelectedImage(activeVariant.image);
    }
  }, [activeVariant?.image]);

  const isRing = product.category === "Rings";
  const fallbackSizes = isRing
    ? ["5", "6", "7", "8", "9"]
    : product.category === "Necklaces"
      ? ["16 in", "18 in"]
      : [];

  const displayPrice = activeVariant?.price ?? product.price;
  const compareAtPrice = activeVariant?.compareAtPrice ?? product.compareAtPrice;
  const isAvailable = activeVariant ? activeVariant.availableForSale : product.inStock !== false;
  const currencyCode = product.currencyCode ?? "INR";

  const ratingValue = product.rating ?? 4.9;
  const reviewCountValue = product.reviewsCount ?? 128;

  const selectedLabel = hasShopifyVariants
    ? activeVariant && activeVariant.title !== "Default Title"
      ? activeVariant.title
      : "One size"
    : isRing
      ? `Size ${selectedSize}`
      : fallbackSizes.length > 0
        ? selectedSize
        : "One size";

  const addSelectedToBag = () => {
    if (!isAvailable) return;
    const optionsPayload = activeVariant?.id
      ? { variantId: activeVariant.id, quantity }
      : { quantity };
    addToBag(product, selectedLabel, optionsPayload);
  };

  return (
    <StorefrontFrame>
      <div className="section-wrap">
        <nav className="detail-crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>
            <Link to="/collections/all">Shop all</Link>
          </span>
          <span>{product.category}</span>
          <span>{product.name}</span>
        </nav>
        <section className="product-detail-grid">
          <div className="product-gallery">
            <div className="product-thumbnails" aria-label="Product views">
              {thumbnails.map((image, index) => (
                <button
                  type="button"
                  key={`${image}-${index}`}
                  className={`product-thumb${selectedImage === image ? " is-active" : ""}`}
                  onClick={() => setSelectedImage(image)}
                  aria-label={`Show product view ${index + 1}`}
                >
                  <img src={image} alt="" />
                </button>
              ))}
            </div>
            <div className="product-main-image">
              <img src={selectedImage} alt={product.name} />
              <span className="image-material-stamp">Recycled 925 silver · 2.5 micron vermeil</span>
            </div>
          </div>

          <div className="product-detail-info">
            <p className="product-overline">
              {product.badge} · {isAvailable ? "Ready to ship from atelier vault" : "Currently sold out"}
            </p>
            <h1 className="detail-title">{product.name}</h1>
            <p className="detail-description">{product.description}</p>
            <div className="detail-price-row">
              <span className="detail-price">
                {formatPrice(displayPrice, currencyCode)}
                {compareAtPrice && compareAtPrice > displayPrice && (
                  <span className="ml-2 text-base font-normal text-muted-foreground line-through">
                    {formatPrice(compareAtPrice, currencyCode)}
                  </span>
                )}
              </span>
              <div className="rating-compact">
                ★★★★★ <span>{ratingValue} · {reviewCountValue} reviews</span>
              </div>
            </div>

            {hasShopifyVariants && shopifyOptions.length > 0 ? (
              shopifyOptions.map((option) => {
                const isMetalOption = /^(finish|metal|material|plating|color|colour)$/i.test(
                  option.name.trim(),
                );
                const isSizeOption = /^(size|length)$/i.test(option.name.trim());
                const selectedVal = selectedOptions[option.name] ?? option.values[0];

                return (
                  <div className="detail-options" key={option.name}>
                    <div className="option-heading">
                      <span>{option.name}</span>
                      {isSizeOption ? (
                        <Link
                          to="/sizing"
                          className="underline underline-offset-2 hover:text-foreground"
                        >
                          Find your size
                        </Link>
                      ) : (
                        <strong>{selectedVal}</strong>
                      )}
                    </div>
                    <div
                      className={isMetalOption ? "metal-options" : "size-options"}
                      role="group"
                      aria-label={`Choose ${option.name}`}
                    >
                      {option.values.map((val) => {
                        const active = selectedVal === val;
                        if (isMetalOption) {
                          const isSilver = /silver|925|rhodium/i.test(val);
                          return (
                            <Button
                              key={val}
                              type="button"
                              variant="outline"
                              className={`metal-option${active ? " is-selected" : ""}`}
                              onClick={() =>
                                setSelectedOptions((prev) => ({ ...prev, [option.name]: val }))
                              }
                              aria-pressed={active}
                            >
                              <span className={`metal-swatch${isSilver ? " silver" : ""}`} />
                              {val}
                            </Button>
                          );
                        }
                        return (
                          <Button
                            key={val}
                            type="button"
                            variant="outline"
                            className={`size-option${active ? " is-selected" : ""}`}
                            onClick={() =>
                              setSelectedOptions((prev) => ({ ...prev, [option.name]: val }))
                            }
                            aria-pressed={active}
                          >
                            {val}
                          </Button>
                        );
                      })}
                    </div>
                    {isSizeOption && isRing && (
                      <p className="size-help">
                        Between sizes? We recommend choosing the next size up.
                      </p>
                    )}
                  </div>
                );
              })
            ) : (
              <>
                <div className="detail-options">
                  <div className="option-heading">
                    <span>Finish &amp; metal</span>
                    <strong>{product.material}</strong>
                  </div>
                  <div className="metal-options">
                    <Button variant="outline" className="metal-option is-selected">
                      <span className="metal-swatch" />
                      18K Gold Vermeil
                    </Button>
                    <Button variant="outline" className="metal-option">
                      <span className="metal-swatch silver" />
                      Solid 925 Silver
                    </Button>
                  </div>
                </div>

                {fallbackSizes.length > 0 && (
                  <div className="detail-options">
                    <div className="option-heading">
                      <span>{isRing ? "Ring size (US)" : "Chain length"}</span>
                      <Link
                        to="/sizing"
                        className="underline underline-offset-2 hover:text-foreground"
                      >
                        Find your size
                      </Link>
                    </div>
                    <div
                      className="size-options"
                      role="group"
                      aria-label={isRing ? "Choose ring size" : "Choose chain length"}
                    >
                      {fallbackSizes.map((size) => (
                        <Button
                          key={size}
                          variant="outline"
                          className={`size-option${selectedSize === size ? " is-selected" : ""}`}
                          onClick={() => setSelectedSize(size)}
                          aria-pressed={selectedSize === size}
                        >
                          {size}
                        </Button>
                      ))}
                    </div>
                    <p className="size-help">
                      {isRing
                        ? "Between sizes? We recommend choosing the next size up."
                        : "An easy everyday length, designed for layering."}
                    </p>
                  </div>
                )}
              </>
            )}

            <div className="detail-buy-row">
              <div className="detail-quantity" aria-label="Quantity">
                <Button
                  variant="ghost"
                  size="icon"
                  className="quantity-action"
                  onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                  aria-label="Decrease quantity"
                >
                  <Minus />
                </Button>
                <span>{quantity}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="quantity-action"
                  onClick={() => setQuantity((value) => value + 1)}
                  aria-label="Increase quantity"
                >
                  <Plus />
                </Button>
              </div>
              <Button
                className="store-button detail-buy-button"
                disabled={!isAvailable}
                onClick={addSelectedToBag}
              >
                {isAvailable
                  ? `Add to bag · ${formatPrice(displayPrice * quantity, currencyCode)}`
                  : "Currently sold out"}{" "}
                {isAvailable && <ArrowRight />}
              </Button>
              <Button
                variant="outline"
                size="icon"
                className={`detail-wishlist${isFavorite ? " is-favorite" : ""}`}
                onClick={() => toggleWishlist(product)}
                aria-label={isFavorite ? "Remove from wishlist" : "Add to wishlist"}
              >
                <Heart fill={isFavorite ? "currentColor" : "none"} />
              </Button>
            </div>
            <p className="delivery-line">
              <Truck /> Complimentary delivery on orders over ₹2,500 · Arrives in 2–4 business days.
            </p>
            <div className="product-assurances">
              <div className="product-assurance">
                <span>◎</span>Complimentary gift packaging
              </div>
              <div className="product-assurance">
                <span>◇</span>365-day atelier warranty
              </div>
              <div className="product-assurance">
                <span>↺</span>Easy exchange on sizing
              </div>
              <div className="product-assurance">
                <span>✧</span>Skin-kind materials
              </div>
            </div>
            <div className="detail-accordions">
              <details className="details-accordion" open>
                <summary>Description &amp; craftsmanship</summary>
                <p>
                  {product.description} Every piece is hand-finished in small batches, with soft
                  curves that catch the light without asking for it. A modern heirloom for all your
                  ordinary days.
                </p>
              </details>
              <details className="details-accordion">
                <summary>Materials &amp; hallmarking</summary>
                <p>
                  Made with certified recycled 925 sterling silver and a 2.5-micron layer of 18K
                  gold vermeil. Each piece is quality checked and arrives with an authenticity card.
                </p>
              </details>
              <details className="details-accordion">
                <summary>Sizing &amp; fit advice</summary>
                <p>
                  {product.fit}. For a personal fit recommendation, our atelier stylist is happy to
                  help before you order.
                </p>
              </details>
              <details className="details-accordion">
                <summary>Shipping, returns &amp; packaging</summary>
                <p>
                  Complimentary shipping over ₹2,500, gift-ready heirloom packaging, and an easy
                  exchange on sizing within 14 days of delivery.
                </p>
              </details>
            </div>
          </div>
        </section>
      </div>

      <section className="packaging-section">
        <div className="section-wrap packaging-copy">
          <p className="eyebrow">The unboxing experience</p>
          <h2 className="packaging-title">The Heirloom Packaging Ritual</h2>
          <p>
            Every ARAYA piece arrives in a jewellery box, thoughtfully wrapped and ready to become
            part of your own story. Plastic-free, archival-grade, and made to protect what you
            treasure.
          </p>
          <div className="packaging-checks">
            <span>✓ &nbsp; 100% biodegradable linen &amp; raw cotton</span>
            <span>✓ &nbsp; Hand-signed authenticity card</span>
            <span>✓ &nbsp; Gift-ready, even when it is for you</span>
          </div>
        </div>
        <div className="section-wrap packaging-photo-wrap">
          <img
            className="packaging-photo"
            src={packaging.url}
            alt="Linen ARAYA jewellery box and gift wrapping"
            loading="lazy"
          />
          <span className="packaging-caption">
            “Designed to be kept on your vanity, not discarded.”
          </span>
        </div>
      </section>

      <section className="section-wrap recommendations-section">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">Tactile harmonisation</p>
            <h2 className="section-title">Complete the Modern Warmth Stack</h2>
          </div>
          <Link to="/collections/all" className="section-link">
            Shop all pieces <ArrowRight />
          </Link>
        </div>
        <ProductGrid items={related} />
      </section>

      <section className="section-wrap">
        <div className="review-summary">
          <div>
            <p className="eyebrow">Verified experience</p>
            <div className="review-score">
              {ratingValue} <span>★★★★★</span>
            </div>
            <p className="results-count">Based on {reviewCountValue} documented reviews</p>
          </div>
          <div className="rating-bars">
            <RatingBar stars="5 stars" width="88%" count="113" />
            <RatingBar stars="4 stars" width="10%" count="13" />
            <RatingBar stars="3 stars" width="3%" count="2" />
          </div>
          <Button variant="outline" className="store-button store-button-light">
            Write an atelier review
          </Button>
        </div>
        <div className="review-list">
          <CustomerReview
            quote="The organic shape sits so naturally. I have worn it every day since it arrived."
            name="Ananya R. · Bengaluru"
          />
          <CustomerReview
            quote="Four months of daily wear and zero tarnishing. It feels like something I will pass down."
            name="Radhika S. · Mumbai"
          />
          <CustomerReview
            quote="The packaging felt like a heritage atelier — beautiful, thoughtful, and made to keep."
            name="Kavya M. · New Delhi"
          />
        </div>
        <div className="sizing-help-band">
          <div>
            <p className="eyebrow">Atelier client care</p>
            <h2>Unsure About Ring Sizing or Finger Stacking?</h2>
            <p>
              Connect with an ARAYA jewellery stylist for a complimentary fit consultation, a custom
              sizing guide, and a personal recommendation.
            </p>
          </div>
          <div className="sizing-actions">
            <Button asChild className="store-button">
              <a href="mailto:concierge@araya.example">Chat with a stylist</a>
            </Button>
            <Button asChild variant="outline" className="store-button store-button-light">
              <Link to="/sizing">View size guide</Link>
            </Button>
          </div>
        </div>
      </section>
    </StorefrontFrame>
  );
}

function RatingBar({ stars, width, count }: { stars: string; width: string; count: string }) {
  return (
    <div className="rating-bar-row">
      <span>{stars}</span>
      <span className="rating-track">
        <span style={{ width }} />
      </span>
      <span>{count}</span>
    </div>
  );
}

function CustomerReview({ quote, name }: { quote: string; name: string }) {
  return (
    <article className="review-card">
      <div className="review-stars">
        ★★★★★ &nbsp; <span>Verified purchase</span>
      </div>
      <blockquote>“{quote}”</blockquote>
      <cite>
        {name} · Purchased {formatPrice(2850)}
      </cite>
    </article>
  );
}
