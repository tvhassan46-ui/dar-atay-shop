"use client";

import { useState } from "react";
import { CATEGORIES, type Product } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

export function ShopGrid({ products }: { products: Product[] }) {
  const [active, setActive] = useState<string>("All");

  const visible =
    active === "All" ? products : products.filter((p) => p.cat === active);

  return (
    <div>
      <div className="mb-7 flex flex-wrap gap-2 sm:mb-9 sm:gap-2.5">
        {CATEGORIES.map((cat) => {
          const isActive = cat === active;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              aria-pressed={isActive}
              className={`rounded-full border px-4 py-2 text-sm transition ${
                isActive
                  ? "border-green bg-green text-sand shadow-sm"
                  : "border-green/25 bg-transparent text-green hover:border-green/50 hover:bg-green/5"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {visible.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-brass/40 p-8 text-center text-ink/60">
          No items in this category right now.
        </p>
      ) : (
        <div
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4"
          aria-live="polite"
        >
          {visible.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
