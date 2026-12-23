import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

import appCss from "../styles.css?url";
import {
  CartProvider,
  StorefrontModeProvider,
  WishlistProvider,
} from "@/components/storefront";
import { products as localProducts } from "@/data/storefront";
import {
  getCatalogProductsServerFn,
  getShopifyStatusServerFn,
} from "@/lib/shopify/server";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  loader: async ({ context }) => {
    const [status, catalog] = await Promise.all([
      context.queryClient
        .ensureQueryData({
          queryKey: ["shopify", "status"],
          queryFn: () => getShopifyStatusServerFn(),
          staleTime: 60_000,
        })
        .catch(() => ({
          configured: false,
          mode: "local" as const,
          apiVersion: "2026-10",
          currencyCode: "INR",
          countryCode: "IN",
          storeDomain: "",
          shopName: null as string | null,
        })),
      context.queryClient
        .ensureQueryData({
          queryKey: ["shopify", "catalog"],
          queryFn: () => getCatalogProductsServerFn(),
          staleTime: 60_000,
        })
        .catch(() => ({
          products: localProducts,
          source: "local" as const,
          currencyCode: "INR",
        })),
    ]);

    return {
      status,
      catalog,
    };
  },
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "ARAYA Fine Atelier | Demi-Fine Jewellery & Modern Heirlooms" },
      {
        name: "description",
        content:
          "Contemporary demi-fine jewellery handcrafted in certified recycled 925 sterling silver and thick 18-karat gold vermeil. Hypoallergenic, tarnish-resistant modern heirlooms designed for effortless everyday luxury.",
      },
      {
        name: "keywords",
        content:
          "demi-fine jewellery India, 18k gold vermeil jewellery, recycled 925 sterling silver, sculptural rings, everyday fine jewellery, hypoallergenic jewellery, pierce-free ear cuffs, modern heirlooms atelier, sustainable artisan jewellery",
      },
      { name: "author", content: "ARAYA Fine Atelier" },
      { name: "theme-color", content: "#0E0D0B" },
      { property: "og:site_name", content: "ARAYA Fine Atelier" },
      {
        property: "og:title",
        content: "ARAYA Fine Atelier | Demi-Fine Jewellery & Modern Heirlooms",
      },
      {
        property: "og:description",
        content:
          "Contemporary demi-fine jewellery handcrafted in certified recycled 925 sterling silver and 18-karat gold vermeil. Modern heirlooms sculpted for daily elegance.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/images/hero-model.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@ArayaAtelier" },
      { name: "twitter:creator", content: "@ArayaAtelier" },
      {
        name: "twitter:title",
        content: "ARAYA Fine Atelier | Demi-Fine Jewellery & Modern Heirlooms",
      },
      {
        name: "twitter:description",
        content:
          "Contemporary demi-fine jewellery handcrafted in recycled 925 silver & 18K gold vermeil. Timeless heirlooms for everyday wear.",
      },
      { name: "twitter:image", content: "/images/hero-model.jpg" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=DM+Sans:wght@400;500;600&display=swap",
      },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "alternate icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "apple-touch-icon", href: "/favicon.svg" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const { status, catalog } = Route.useLoaderData();
  const isShopifyMode = status.configured || catalog.source === "shopify";
  const currencyCode = catalog.currencyCode || status.currencyCode || "INR";

  return (
    <QueryClientProvider client={queryClient}>
      <StorefrontModeProvider
        value={{
          isShopifyMode,
          currencyCode,
          catalogProducts: catalog.products,
          storeDomain: status.storeDomain,
          shopName: status.shopName,
        }}
      >
        <WishlistProvider>
          <CartProvider useShopify={isShopifyMode} defaultCurrency={currencyCode}>
            {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
            <Outlet />
          </CartProvider>
        </WishlistProvider>
      </StorefrontModeProvider>
    </QueryClientProvider>
  );
}
