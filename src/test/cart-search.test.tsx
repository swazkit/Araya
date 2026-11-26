import { describe, it, expect } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { StorefrontFrame, CartProvider, WishlistProvider } from "@/components/storefront";
import { createRouter, RouterProvider, createRootRoute, createRoute } from "@tanstack/react-router";

describe("Search and Cart interactions", () => {
  it("opens the search dialog when the search button is clicked", async () => {
    const rootRoute = createRootRoute({
      component: () => (
        <WishlistProvider>
          <CartProvider>
            <StorefrontFrame>
              <div>Content</div>
            </StorefrontFrame>
          </CartProvider>
        </WishlistProvider>
      ),
    });

    const indexRoute = createRoute({
      getParentRoute: () => rootRoute,
      path: "/",
      component: () => <div>Home</div>,
    });

    const router = createRouter({
      routeTree: rootRoute.addChildren([indexRoute]),
    });
    await router.load();

    render(<RouterProvider router={router} />);

    // Click search button
    const searchBtn = screen.getByLabelText("Search collections");
    expect(searchBtn).toBeDefined();

    act(() => {
      fireEvent.click(searchBtn);
    });

    // Verify search modal / input appears
    const searchInput = await screen.findByPlaceholderText(/Search by piece name/i);
    expect(searchInput).toBeDefined();

    // Click bag button
    const bagBtn = screen.getByLabelText(/Shopping bag/i);
    expect(bagBtn).toBeDefined();

    act(() => {
      fireEvent.click(bagBtn);
    });

    // Verify cart drawer appears with bag title
    const bagTitles = await screen.findAllByText(/Your bag/i);
    expect(bagTitles.length).toBeGreaterThan(0);
  });
});
