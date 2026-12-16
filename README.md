# OREZY ACCESSORIES

A complete, production-ready luxury accessories e-commerce website built with Next.js, TypeScript, Tailwind CSS and an embedded SQLite database.

## What works

- Luxury responsive storefront: animated homepage, collections, product pages, search, filters, sorting, sale labels, wishlist and persistent cart (localStorage).
- WhatsApp ordering: checkout builds a full order message (customer, items, quantities, prices, subtotal, delivery/collection, address, instructions) and opens the WhatsApp conversation. The bag is kept until the customer confirms the message was sent.
- Order records & tracking: every prepared order is stored with a reference and can be tracked publicly; statuses are managed in the admin dashboard.
- Admin dashboard: secure signed-cookie authentication, product CRUD with image uploads, category CRUD and reordering, order management, testimonials, messages, site settings, SEO, banners, social links, business hours and password change.
- Content pages: About, Contact (with contact form and optional Google Maps embed), Privacy, Terms, Returns and Delivery.
- SEO: metadata, product metadata, sitemap, robots.txt, semantic structure.
- Persistent database: `data/orezy.db` (SQLite via Node's built-in `node:sqlite`). No external database service needed.

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000

### Administrator

Default credentials (set real values before deploying):

```
Email:    admin@orezyaccessories.com
Password: OrezyAdmin2026!
```

Override with environment variables:

```bash
ADMIN_EMAIL=you@yourdomain.com
ADMIN_PASSWORD=your-strong-password
SESSION_SECRET=a-long-random-string
SITE_URL=https://yourdomain.com
```

Sign in at `/admin/login`. Change the password in **Admin → Site Settings → Change Password**.

## Managing the boutique

- **Products:** Admin → Products → Add Product. Upload images or paste image URLs. Set price, compare-at price, category, stock, colours, sizes and labels. Edit or delete from the product table.
- **Categories:** Admin → Categories. Add, edit, hide/activate and reorder using the arrows. Deleting a category leaves its products uncategorised (nothing is deleted).
- **Orders:** Admin → Orders. New WhatsApp orders appear automatically. Open an order to see the customer and items; change status from the dropdown. Statuses: pending, confirmed, processing, shipped, delivered, completed, cancelled. Only `completed`/`delivered` count toward recorded revenue.
- **Testimonials:** Admin → Testimonials. Add, edit, hide or delete quotes shown on the homepage.
- **Settings:** Admin → Site Settings. Edit the brand, SEO, WhatsApp/phone, hours, store address, map embed, social links, banners, promotion and social gallery.
- **Messages:** Admin → Messages. Contact-form enquiries and newsletter subscribers are captured here (subscribers in the database `newsletter` table).

## Important configuration notes

- Seed products, prices, categories and testimonials are **editable demo content** — replace them with real boutique data in the admin dashboard. No real business address, social URL, delivery fee or payment method is assumed; all are configurable.
- Delivery fees and payment details are intentionally confirmed by the boutique in WhatsApp, not invented by the website.
- Uploaded images are stored in `public/uploads` and served directly. For production, back up this folder along with `data/`.
- To reset demo data, stop the server, delete `data/orezy.db*` and restart.

## Production

```bash
npm run build
npm start
```

Run behind a reverse proxy with HTTPS. Set `SESSION_SECRET` to a long random value and configure `ADMIN_EMAIL`/`ADMIN_PASSWORD`. Persist/back up `data/` and `public/uploads/`.

## Deploying

The included `Dockerfile` builds the app on Node 24 and starts it on `PORT` (default 3000). Health check: `GET /api/health`.

Set these environment variables on the host:

```
ADMIN_EMAIL=you@yourdomain.com
ADMIN_PASSWORD=your-strong-password
SESSION_SECRET=a-long-random-string
SITE_URL=https://yourdomain.com
PORT=3000
```

Mount a persistent volume at `/app/data` (the SQLite database) and `/app/public/uploads` (images), otherwise seed data, orders and uploads are lost when the container restarts.

- **Railway / Fly.io / any container host:** point at the repository, use the Dockerfile, add a volume for the two paths above, set the env vars.
- **Render:** create a Web Service from the repository with the Dockerfile; attach a disk for `/app/data` and `/app/public/uploads` if data must survive restarts (disks require a paid plan).
- **VPS:** `docker build -t orezy . && docker run -d -p 3000:3000 -e SESSION_SECRET=... -e ADMIN_EMAIL=... -e ADMIN_PASSWORD=... -e SITE_URL=... -v orezy-data:/app/data -v orezy-uploads:/app/public/uploads orezy`, then reverse-proxy with HTTPS.

Without a persistent volume the app still works: the database is recreated and seeded on first run, but orders, settings and uploads made at runtime will be lost on restart.

## Project structure

```
src/app/                 App Router pages and API route handlers
src/components/          UI components (storefront, admin, forms)
src/lib/db.ts            SQLite persistence layer
src/lib/seed.ts          Demo content and default settings
src/lib/auth.ts          Signed-cookie admin sessions
sql/schema.sql           Database schema
public/brand/            OREZY OA monogram logo
public/uploads/          Admin-uploaded product images
data/                    SQLite database (created on first run)
```

## Support

For feature management, use the admin dashboard. For code changes, edit the source and rebuild with `npm run build`.
