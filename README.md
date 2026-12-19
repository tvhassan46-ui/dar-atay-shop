# Dar Atay - Moroccan Kitchen Utensils

A small shop website for Dar Atay, made with Next.js 14 (App Router), Tailwind CSS and TypeScript.

- Every order goes to WhatsApp: **+212610591514** (`https://wa.me/212610591514`).
- No payment gateway. The buyer fills a short form, checks the order text, then sends it on WhatsApp.
- Prices are in MAD only, for example `180 MAD`.
- The cart is saved in the browser (`localStorage`, key `dar-atay-cart-v1`).
- Free delivery above 500 MAD.
- The product catalogue is stored in a Postgres database.

## Requirements

- Node.js 18.17 or newer
- A Postgres database (for example Neon, Supabase or Prisma Postgres)

## Run locally

```bash
npm install
cp .env.example .env      # then open .env and set DATABASE_URL
node --env-file=.env scripts/db-migrate.mjs
npm run dev
```

Open http://localhost:3000.

## Database migration

`db/migrations/001_products.sql` creates the `products` table and fills it with the 8 products.

Run it with:

```bash
node --env-file=.env scripts/db-migrate.mjs
```

The script applies every `.sql` file in `db/migrations` in name order, each one in a transaction. It is safe to run again: tables use `create table if not exists` and rows use `on conflict (slug) do nothing`.

To add or change a product, add a new SQL file in `db/migrations` (for example `002_new_products.sql`) and run the script again.

Table columns: `slug`, `name`, `category` (`Cooking` or `Tea`), `price_mad`, `description`, `image_url`, `sort_order`.

The site reads the catalogue with `listProducts()` and `getProductBySlug()` in `src/lib/products.ts`.

## Production

```bash
npm run build
npm start
```

## Project layout

| Path | What it holds |
|---|---|
| `src/app/page.tsx` | Home page: hero, category chips, product grid |
| `src/app/product/[slug]/page.tsx` | Product page |
| `src/app/cart/page.tsx` | Cart and buyer form |
| `src/components/` | Header, footer, product card, cart, WhatsApp button |
| `src/lib/products.ts` | Database queries for the catalogue |
| `src/lib/db.ts` | Postgres connection pool (`DATABASE_URL`) |
| `src/lib/whatsapp.ts` | Phone number, MAD price format, order message, wa.me link |
| `src/data/products.ts` | Product type, categories, shop details |
| `db/migrations/` | SQL migrations |
| `scripts/db-migrate.mjs` | Applies the migrations |
| `public/images/` | Product photos |

## Product photos

- Each product has one photo in `public/images/`, named in its `image_url` column.
- Use one item per photo, white background, square format, JPG.
- File names: `tagine-terracotta.jpg`, `cooking-pot-terracotta.jpg`, `couscoussier.jpg`, `teapot-brass.jpg`, `teapot-silver.jpg`, `tea-set-full.jpg`, `tea-glasses.jpg`, `tea-tray.jpg`.
- If a photo is missing, the page shows a neutral placeholder with the product name. The site does not break.
- The 8 photos in this repository are generated studio shots. Replace them with real photos of your stock, using the same file names.

## Notes

- To change the WhatsApp number, edit `WHATSAPP_NUMBER` and `WHATSAPP_DISPLAY` in `src/lib/whatsapp.ts`.
- Keep `.env` private. Never commit it to GitHub.
