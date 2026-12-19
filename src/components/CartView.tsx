"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { PRODUCTS } from "@/data/products";
import { useCart } from "@/components/CartProvider";
import { ProductImage } from "@/components/ProductImage";
import { QuantityStepper } from "@/components/QuantityStepper";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import {
  buildOrderMessage,
  formatMAD,
  lineTotal,
  subtotal as sumLines,
  waLink,
  type OrderLine,
} from "@/lib/whatsapp";

type Form = {
  name: string;
  phone: string;
  city: string;
  address: string;
  note: string;
};

const EMPTY_FORM: Form = {
  name: "",
  phone: "",
  city: "",
  address: "",
  note: "",
};

const FREE_DELIVERY = 500;

const inputClass =
  "mt-1.5 w-full rounded-xl border border-green/20 bg-[#FBF7F0] px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/35 focus:border-green/60 focus:outline-none focus:ring-2 focus:ring-green/15";

export function CartView() {
  const { items, setQty, removeItem, ready } = useCart();
  const [form, setForm] = useState<Form>(EMPTY_FORM);
  const [touched, setTouched] = useState(false);
  const [copied, setCopied] = useState(false);

  const lines = useMemo<OrderLine[]>(() => {
    return items.flatMap((item) => {
      const product = PRODUCTS.find((p) => p.slug === item.slug);
      if (!product) return [];
      return [{ name: product.name, qty: item.qty, price: product.price }];
    });
  }, [items]);

  const total = sumLines(lines);
  const missing = (
    ["name", "phone", "city", "address"] as Array<keyof Form>
  ).filter((key) => form[key].trim() === "");

  const message = buildOrderMessage(lines, {
    name: form.name.trim(),
    phone: form.phone.trim(),
    city: form.city.trim(),
    address: form.address.trim(),
    note: form.note,
  });

  function setField(key: keyof Form, value: string) {
    setForm((current) => ({ ...current, [key]: value }));
    setCopied(false);
  }

  function handleConfirm(event: React.MouseEvent<HTMLAnchorElement>) {
    if (missing.length > 0) {
      event.preventDefault();
      setTouched(true);
      document.getElementById(`field-${missing[0]}`)?.focus();
    }
  }

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  if (!ready) {
    return (
      <p className="py-16 text-center text-sm text-ink/50">Loading your cart...</p>
    );
  }

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-brass/40 bg-[#FBF7F0]/60 px-6 py-16 text-center">
        <p className="font-serif text-2xl text-green">Your cart is empty</p>
        <p className="mt-2 text-sm text-ink/60">
          Add a tagine, a teapot or a tea set from the collection.
        </p>
        <Link
          href="/#shop"
          className="mt-6 inline-flex rounded-full bg-green px-6 py-3 text-sm font-semibold text-sand transition hover:bg-green-deep"
        >
          Shop the collection
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-start lg:gap-12">
      {/* Items + order form */}
      <div>
        <ul className="divide-y divide-brass/20 rounded-2xl border border-brass/20 bg-[#FBF7F0]">
          {items.map((item) => {
            const product = PRODUCTS.find((p) => p.slug === item.slug);
            if (!product) return null;
            return (
              <li key={item.slug} className="flex gap-3.5 p-3.5 sm:gap-5 sm:p-5">
                <Link
                  href={`/product/${product.slug}`}
                  className="shrink-0"
                  aria-label={product.name}
                >
                  <ProductImage
                    src={product.image}
                    alt={product.name}
                    name={product.name}
                    className="h-[74px] w-[74px] rounded-lg sm:h-24 sm:w-24"
                  />
                </Link>

                <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <Link
                        href={`/product/${product.slug}`}
                        className="block font-serif text-base leading-snug text-green hover:text-clay sm:text-lg"
                      >
                        {product.name}
                      </Link>
                      <p className="mt-0.5 text-xs text-ink/50">
                        {formatMAD(product.price)} each
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.slug)}
                      className="shrink-0 rounded-full px-2 py-1 text-xs text-ink/45 underline decoration-ink/20 underline-offset-2 transition hover:text-clay"
                    >
                      Remove
                    </button>
                  </div>

                  <div className="flex items-end justify-between gap-2">
                    <QuantityStepper
                      value={item.qty}
                      onChange={(next) => setQty(item.slug, next)}
                      label={`Quantity for ${product.name}`}
                    />
                    <span className="text-sm font-semibold tabular-nums text-clay">
                      {formatMAD(lineTotal({
                        name: product.name,
                        qty: item.qty,
                        price: product.price,
                      }))}
                    </span>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-5 rounded-2xl border border-brass/20 bg-sand/60 p-4 sm:p-5">
          <div className="flex items-baseline justify-between">
            <span className="text-sm font-medium text-ink/70">Subtotal</span>
            <span className="font-serif text-2xl text-clay">
              {formatMAD(total)}
            </span>
          </div>
          <p className="mt-1 text-xs text-ink/55">Free delivery above 500 MAD.</p>
          <p className="mt-2 text-xs text-green/80">
            {total >= FREE_DELIVERY
              ? "Free delivery applies to this order."
              : `Add ${formatMAD(FREE_DELIVERY - total)} more for free delivery.`}
          </p>
        </div>

        {/* Order step */}
        <section className="mt-8 rounded-2xl border border-green/15 bg-[#FBF7F0] p-4 sm:p-6">
          <h2 className="font-serif text-2xl text-green">Your details</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-ink/60">
            We send these details with your order on WhatsApp. We do not store
            them on this site.
          </p>

          <form className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="field-name"
                className="text-xs font-medium uppercase tracking-wide text-ink/55"
              >
                Name
              </label>
              <input
                id="field-name"
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={(e) => setField("name", e.target.value)}
                placeholder="Your full name"
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="field-phone"
                className="text-xs font-medium uppercase tracking-wide text-ink/55"
              >
                Phone
              </label>
              <input
                id="field-phone"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                value={form.phone}
                onChange={(e) => setField("phone", e.target.value)}
                placeholder="06 00 00 00 00"
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="field-city"
                className="text-xs font-medium uppercase tracking-wide text-ink/55"
              >
                City
              </label>
              <input
                id="field-city"
                type="text"
                autoComplete="address-level2"
                value={form.city}
                onChange={(e) => setField("city", e.target.value)}
                placeholder="Casablanca"
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="field-address"
                className="text-xs font-medium uppercase tracking-wide text-ink/55"
              >
                Address
              </label>
              <input
                id="field-address"
                type="text"
                autoComplete="street-address"
                value={form.address}
                onChange={(e) => setField("address", e.target.value)}
                placeholder="Street, number, floor"
                className={inputClass}
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="field-note"
                className="text-xs font-medium uppercase tracking-wide text-ink/55"
              >
                Note <span className="normal-case text-ink/35">(optional)</span>
              </label>
              <textarea
                id="field-note"
                rows={2}
                value={form.note}
                onChange={(e) => setField("note", e.target.value)}
                placeholder="Color choice, delivery time, gift note..."
                className={`${inputClass} resize-y`}
              />
            </div>
          </form>

          {touched && missing.length > 0 ? (
            <p className="mt-4 rounded-lg bg-clay/10 px-3 py-2 text-xs text-clay" role="alert">
              Please fill in: {missing.join(", ")}.
            </p>
          ) : null}

          <a
            href={waLink(message)}
            onClick={handleConfirm}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#1F9E5A] px-6 py-4 text-sm font-semibold text-white shadow-sm transition hover:bg-[#18844B] focus:outline-none focus-visible:ring-2 focus-visible:ring-green focus-visible:ring-offset-2"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Confirm order on WhatsApp
          </a>
          <p className="mt-2.5 text-center text-[0.7rem] leading-relaxed text-ink/45">
            The message opens in WhatsApp. Send it to finish the order.
          </p>
        </section>
      </div>

      {/* Message preview */}
      <aside className="lg:sticky lg:top-24">
        <div className="rounded-2xl border border-brass/25 bg-green p-4 text-sand sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[0.65rem] uppercase tracking-brand text-brass-light">
              Your order message
            </p>
            <button
              type="button"
              onClick={copyMessage}
              className="rounded-full border border-sand/30 px-3 py-1.5 text-[0.7rem] font-medium text-sand transition hover:border-sand/60 hover:bg-sand/10"
            >
              {copied ? "Copied" : "Copy"}
            </button>
          </div>

          <pre className="mt-4 max-h-[26rem] overflow-auto whitespace-pre-wrap break-words font-sans text-[0.78rem] leading-relaxed text-sand/85">
{message}
          </pre>

          <p className="mt-4 border-t border-sand/15 pt-3 text-[0.68rem] leading-relaxed text-sand/50">
            This is the same text WhatsApp will open with. You can copy it and
            send it yourself if the button does not open WhatsApp.
          </p>
        </div>
      </aside>
    </div>
  );
}
