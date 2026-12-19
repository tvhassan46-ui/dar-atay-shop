"use client";

import Link from "next/link";
import { useCart } from "@/components/CartProvider";

export function SiteHeader() {
  const { count, ready } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-brass/25 bg-sand/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
        <Link href="/" className="group flex items-baseline gap-2.5">
          <span className="font-serif text-2xl leading-none tracking-tight text-green sm:text-[1.7rem]">
            Dar Atay
          </span>
          <span className="hidden text-[0.6rem] uppercase tracking-brand text-ink/55 sm:inline">
            Moroccan Utensils
          </span>
        </Link>

        <nav className="flex items-center gap-1 text-sm sm:gap-3">
          <Link
            href="/#shop"
            className="rounded-full px-3 py-2 text-ink/75 transition hover:bg-green/5 hover:text-green"
          >
            Shop
          </Link>
          <Link
            href="/cart"
            className="flex items-center gap-2 rounded-full border border-green/25 px-3.5 py-2 text-green transition hover:border-green/50 hover:bg-green/5"
          >
            Cart
            <span className="flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-clay px-1 text-[0.68rem] font-semibold text-sand">
              {ready ? count : 0}
            </span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
