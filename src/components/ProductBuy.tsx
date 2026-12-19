"use client";

import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/data/products";
import { useCart } from "@/components/CartProvider";
import { QuantityStepper } from "@/components/QuantityStepper";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import {
  buildOrderMessage,
  formatMAD,
  lineTotal,
  waLink,
} from "@/lib/whatsapp";

export function ProductBuy({ product }: { product: Product }) {
  const { addItem, count } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const line = { name: product.name, qty, price: product.price };
  const message = buildOrderMessage([line]);

  return (
    <div>
      <div className="mt-7 rounded-2xl border border-brass/20 bg-[#FBF7F0]/70 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="text-[0.65rem] uppercase tracking-brand text-ink/50">
            Quantity
          </span>
          <QuantityStepper
            value={qty}
            onChange={(next) => {
              setQty(next);
              setAdded(false);
            }}
            label="Quantity"
          />
        </div>

        <div className="mt-4 flex items-baseline justify-between border-t border-brass/15 pt-4">
          <span className="text-sm text-ink/60">
            {qty} &times; {formatMAD(product.price)}
          </span>
          <span className="font-serif text-2xl text-clay">
            {formatMAD(lineTotal(line))}
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            addItem(product.slug, qty);
            setAdded(true);
          }}
          className="mt-5 w-full rounded-full bg-green px-6 py-3.5 text-sm font-semibold text-sand transition hover:bg-green-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2"
        >
          Add to cart
        </button>

        <a
          href={waLink(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-green/30 px-6 py-3.5 text-sm font-semibold text-green transition hover:border-green/60 hover:bg-green/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-green"
        >
          <WhatsAppIcon className="h-4 w-4" />
          Order this on WhatsApp
        </a>

        {added ? (
          <p className="mt-3 text-center text-sm text-green">
            Added to cart.{" "}
            <Link href="/cart" className="font-semibold underline underline-offset-4">
              Go to cart ({count})
            </Link>
          </p>
        ) : (
          <p className="mt-3 text-center text-xs text-ink/50">
            Free delivery above 500 MAD.
          </p>
        )}
      </div>
    </div>
  );
}
