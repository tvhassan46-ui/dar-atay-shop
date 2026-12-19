import type { Metadata } from "next";
import { CartView } from "@/components/CartView";

export const metadata: Metadata = {
  title: "Your cart - Dar Atay",
  description:
    "Check your items and send your order on WhatsApp. Free delivery above 500 MAD.",
};

export default function CartPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-8">
        <p className="text-[0.65rem] uppercase tracking-brand text-brass">
          Order
        </p>
        <h1 className="mt-2 font-serif text-3xl text-green sm:text-4xl">
          Your cart
        </h1>
        <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink/60">
          Check your items, add your details, then send the order on WhatsApp.
          We confirm stock and delivery with you there.
        </p>
      </div>

      <CartView />
    </div>
  );
}
