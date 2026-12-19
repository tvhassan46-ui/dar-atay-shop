"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { PRODUCTS } from "@/data/products";

export type CartItem = { slug: string; qty: number };

type CartContextValue = {
  items: CartItem[];
  ready: boolean;
  addItem: (slug: string, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  removeItem: (slug: string) => void;
  clear: () => void;
  count: number;
  subtotal: number;
};

const STORAGE_KEY = "dar-atay-cart-v1";

const CartContext = createContext<CartContextValue | null>(null);

function cleanItems(input: unknown): CartItem[] {
  if (!Array.isArray(input)) return [];
  const seen = new Set<string>();
  const out: CartItem[] = [];
  for (const raw of input) {
    if (!raw || typeof raw !== "object") continue;
    const { slug, qty } = raw as { slug?: unknown; qty?: unknown };
    if (typeof slug !== "string" || seen.has(slug)) continue;
    if (!PRODUCTS.some((p) => p.slug === slug)) continue;
    const n = Math.floor(Number(qty));
    if (!Number.isFinite(n) || n < 1) continue;
    seen.add(slug);
    out.push({ slug, qty: Math.min(n, 99) });
  }
  return out;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(cleanItems(JSON.parse(raw)));
    } catch {
      // Bad or blocked storage: start with an empty cart.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage full or blocked: the cart still works for this visit.
    }
  }, [items, ready]);

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = items.reduce((sum, item) => {
      const product = PRODUCTS.find((p) => p.slug === item.slug);
      return sum + (product ? product.price * item.qty : 0);
    }, 0);

    return {
      items,
      ready,
      count,
      subtotal,
      addItem(slug, qty = 1) {
        setItems((current) => {
          const found = current.find((item) => item.slug === slug);
          if (found) {
            return current.map((item) =>
              item.slug === slug
                ? { ...item, qty: Math.min(item.qty + qty, 99) }
                : item,
            );
          }
          return [...current, { slug, qty: Math.min(Math.max(qty, 1), 99) }];
        });
      },
      setQty(slug, qty) {
        setItems((current) =>
          qty < 1
            ? current.filter((item) => item.slug !== slug)
            : current.map((item) =>
                item.slug === slug
                  ? { ...item, qty: Math.min(Math.floor(qty), 99) }
                  : item,
              ),
        );
      },
      removeItem(slug) {
        setItems((current) => current.filter((item) => item.slug !== slug));
      },
      clear() {
        setItems([]);
      },
    };
  }, [items, ready]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
