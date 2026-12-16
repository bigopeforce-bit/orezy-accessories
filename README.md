# OREZY ACCESSORIES

Luxury accessories boutique — **Style • Trend • Elegance**.

**Live site:** https://bigopeforce-bit.github.io/orezy-accessories/
**Source:** https://github.com/bigopeforce-bit/orezy-accessories

## Current deployment (GitHub Pages)

The site is a **fully static Next.js export** served directly by GitHub Pages from the `docs/` folder on `main`. There is no tunnel, sandbox process or server that can stop: GitHub hosts the files themselves.

- `npm run build` writes the prerendered site into `out/`.
- The contents of `out/` are copied into `docs/` and committed; `docs/.nojekyll` keeps GitHub from filtering the `_next` assets.
- `basePath` is `/orezy-accessories`, so every asset and link works under the project Pages URL.

### What works on GitHub Pages

- Homepage, shop, category pages, product detail pages, about, contact, policies and SEO files (`sitemap.xml`, `robots.txt`).
- Search, filters and sorting run in the browser, so query strings such as `?category=watches` and `?q=gold` work on a static host.
- Cart and wishlist persist in `localStorage`.
- Checkout composes a complete order message (customer, items, quantities, prices, subtotal, delivery/collection, address, instructions) and opens WhatsApp. Each order is saved in the browser with a reference, so **View order** and **Track an order** work on this device.
- Contact and newsletter forms open WhatsApp with the message ready to send.

### What needs a server (not available on GitHub Pages)

GitHub Pages cannot run Node, a database or authenticated endpoints. The database-backed admin dashboard, server-side order tracking across devices, image uploads and stored contact messages require a Node host. Those routes are preserved under `self-hosted/` for reference; they are intentionally excluded from the static build. Seed prices and content are editable demo data baked into the export at build time.

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export in out/
npx tsc --noEmit
```

## Self-hosting the dynamic version (optional)

To run the database-backed version with admin auth, copy `self-hosted/api` back to `src/app/api` and `self-hosted/admin` back to `src/app/admin`, remove `output`, `basePath` and `trailingSlash` from `next.config.ts`, restore the server-side page code from git history, then:

```bash
npm run build
npm start
```

Set `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `SESSION_SECRET` and `SITE_URL`. Persist `data/` (SQLite) and `public/uploads/` (images). Default demo admin: `admin@orezyaccessories.com` / `OrezyAdmin2026!` — change it immediately.

## Brand configuration

The WhatsApp number is `+2348163607805` (`https://wa.me/2348163607805`). Delivery fees, payment methods, business address and social URLs are deliberately left unconfigured rather than invented; set them in `src/lib/seed.ts` (static build) or in the admin settings (self-hosted build) when the real details are known.

## Project structure

```
src/app/                 Static storefront pages
src/components/          UI components (storefront and forms)
src/lib/db.ts            Seed-backed read layer used at build time
src/lib/seed.ts          Demo catalog, banners and default settings
src/lib/local-orders.ts  Browser-side order storage for the static site
src/lib/paths.ts         GitHub Pages base-path helper
self-hosted/             Admin + API routes for an optional Node host
docs/                    Published static site (GitHub Pages source)
public/brand/            OREZY OA monogram logo
```
