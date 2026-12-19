import Link from "next/link";
import type { Product } from "@/data/products";
import { ShopGrid } from "@/components/ShopGrid";
import { listProducts } from "@/lib/products";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let products: Product[] = [];
  let failed = false;
  try {
    products = await listProducts();
  } catch (error) {
    failed = true;
    console.error("Could not load the catalogue", error);
  }

  return (
    <>
      {/* Hero band */}
      <section className="relative overflow-hidden bg-green text-sand">
        <div
          className="absolute inset-0 zellige-pattern opacity-90"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-green-deep/80 via-green/50 to-green-deep/90" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-brass/40" />

        <div className="relative mx-auto max-w-4xl px-5 py-16 text-center sm:px-6 sm:py-24 lg:py-28">
          <p className="text-[0.65rem] uppercase tracking-brand text-brass-light sm:text-xs">
            Safi &middot; Fes &middot; Marrakesh
          </p>
          <h1 className="mt-5 font-serif text-[2.1rem] leading-[1.12] sm:text-5xl lg:text-6xl">
            Dar Atay
            <span className="mt-2 block text-[1.05rem] font-normal italic tracking-wide text-sand/80 sm:text-xl">
              Moroccan Kitchen Utensils
            </span>
          </h1>
          <div className="mx-auto mt-7 h-px w-16 bg-brass/70" />
          <p className="mx-auto mt-6 max-w-xl text-[0.95rem] leading-relaxed text-sand/85 sm:text-lg">
            Handmade tagines, teapots and tea sets from Morocco, delivered to
            your door.
          </p>

          <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Link
              href="#shop"
              className="inline-flex items-center justify-center rounded-full bg-clay px-7 py-3.5 text-sm font-semibold text-sand shadow-card transition hover:bg-clay-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brass-light focus-visible:ring-offset-2 focus-visible:ring-offset-green"
            >
              Shop now
            </Link>
            <a
              href="https://wa.me/212610591514?text=Hello%20Dar%20Atay%2C%20I%20would%20like%20to%20order."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-sand/45 px-7 py-3.5 text-sm font-semibold text-sand transition hover:border-sand hover:bg-sand/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-brass-light"
            >
              Order on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Shop */}
      <section id="shop" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="mb-7 flex flex-col gap-2 sm:mb-9 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[0.65rem] uppercase tracking-brand text-brass">
              The collection
            </p>
            <h2 className="mt-2 font-serif text-3xl text-green sm:text-4xl">
              Made by hand, made to use
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-ink/60">
            {products.length} kitchen and tea pieces from Moroccan workshops.
            All prices in MAD.
          </p>
        </div>

        {failed ? (
          <p
            role="alert"
            className="mb-6 rounded-2xl border border-clay/30 bg-clay/5 p-4 text-sm leading-relaxed text-clay"
          >
            We could not load the collection just now. Please reload the page,
            or write to us on WhatsApp at +212610591514.
          </p>
        ) : null}

        <ShopGrid products={products} />
      </section>
    </>
  );
}
