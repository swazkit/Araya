# Shopify Setup Guide — ARAYA Fine Atelier

This entire storefront is already wired to the **Shopify Storefront API (`2026-10`)**.  
Right now (before you add credentials), it runs smoothly in **local preview mode** using the built-in catalog.  
The moment you complete the 5 short steps below, every page, search bar, product variant selector, shopping bag, discount code, and checkout automatically switches to **live Shopify**.

---

## Step 1: Create your Shopify store & set currency
1. Create or open your Shopify store at [shopify.com](https://www.shopify.com/).
2. Go to **Settings → General** and confirm:
   - **Store currency:** `INR` (Indian Rupee) — or update `VITE_SHOPIFY_CURRENCY_CODE` in `.env`.
   - **Store domain:** note your `your-store.myshopify.com` hostname.

## Step 2: Install the free **Headless** Sales Channel (easiest method)
No custom app coding or OAuth setup needed:
1. In Shopify Admin, click **Sales channels → +** (or open the Shopify App Store).
2. Search for **Headless** (by Shopify) and click **Install**.
3. Open **Headless → Create storefront**.
4. Under **Storefront API**, copy:
   - Your **Public access token**

## Step 3: Paste your 2 values into `.env`
1. Copy `.env.example` to `.env`:
   ```sh
   cp .env.example .env
   ```
   *(On Windows PowerShell: `Copy-Item .env.example .env`)*
2. Fill in the two required lines:
   ```env
   VITE_SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
   VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN=paste_your_public_token_here
   ```
3. Run the built-in connection check:
   ```sh
   npm run shopify:check
   ```
   It should print `✔ Connected to: <Your Store Name>`.

## Step 4: Import all 10 existing ARAYA products in 1 click
1. In Shopify Admin, go to **Products → Import**.
2. Upload **`shopify/products-import.csv`** from this repository.
3. Click **Upload and continue → Import products**.
4. Open each product (or bulk select all products → **Include in sales channels**) and make sure **Headless** is checked so they are visible to the Storefront API.
5. Upload each matching product photo from `public/images/` in Shopify Admin (Shopify hosts and optimizes them via its CDN).

> **Tip for adding future products:** Just create products normally in Shopify Admin, check the **Headless** sales channel, and they appear live on `/collections/all`, `/products/<handle>`, homepage, and search automatically!
>
> Optional tags to match ARAYA's editorial cards:
> - `category:Rings` / `category:Earrings` / `category:Necklaces` / `category:Cuffs` / `category:Bracelets`
> - `material:18K Gold Vermeil`
> - `badge:Bestseller`
> - `fit:Sizes 5–8`

## Step 5: Configure Checkout, Payments & Shipping inside Shopify Admin
Because checkout redirects directly to Shopify's secure hosted `checkoutUrl`:
- **Payments:** Go to **Settings → Payments** and enable Razorpay / Cashfree / PayU / Shopify Payments (for UPI, Visa/Mastercard, Netbanking, and COD).
- **Shipping:** Go to **Settings → Shipping and delivery** and set free shipping over `₹2,500` (matches the site announcement bar!).
- **Discounts:** Go to **Discounts** to create real codes (e.g. `ARAYA10`) — they work automatically on `/checkout`.
- **Taxes (GST):** Go to **Settings → Taxes and duties**.

## Deploying to Production (Cloudflare / Vercel / Netlify)
Add the same environment variables in your hosting dashboard:
- `VITE_SHOPIFY_STORE_DOMAIN`
- `VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN`
- *(Optional)* `VITE_SHOPIFY_API_VERSION=2026-10`
- *(Optional)* `VITE_SHOPIFY_COUNTRY_CODE=IN`
- *(Optional)* `VITE_SHOPIFY_CURRENCY_CODE=INR`

Never commit `.env` to Git (it is already ignored in `.gitignore`).
