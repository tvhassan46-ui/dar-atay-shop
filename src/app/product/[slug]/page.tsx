import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatMAD } from "@/lib/whatsapp";
import { getProductBySlug } from "@/lib/products";
import { ProductImage } from "@/components/ProductImage";
import { ProductBuy } from "@/components/ProductBuy";

type Params = { params: { slug: string } };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const product = await getProductBySlug(params.slug);
  if (!product) return { title: "Product not found - Dar Atay" };

  return {
    title: `${product.name} - Dar Atay`,
    description: `${product.desc} ${formatMAD(product.price)}. Order on WhatsApp.`,
  };
}

export default async function ProductPage({ params }: Params) {
  const product = await getProductBySlug(params.slug);
  if (!product) notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <nav className="mb-6 text-xs text-ink/50">
        <Link href="/" className="transition hover:text-green">
          Shop
        </Link>
        <span className="mx-2">/</span>
        <Link
          href="/#shop"
          className="transition hover:text-green"
        >
          {product.cat}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-ink/70">{product.name}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
        <div>
          <div className="rounded-2xl border border-brass/20 bg-white p-3 shadow-card">
            <ProductImage
              src={product.image}
              alt={product.name}
              name={product.name}
              className="arch aspect-[4/5] w-full sm:aspect-[5/5] lg:aspect-[4/5]"
              eager
            />
          </div>
        </div>

        <div className="lg:pt-4">
          <p className="text-[0.65rem] uppercase tracking-brand text-brass">
            {product.cat}
          </p>
          <h1 className="mt-3 font-serif text-3xl leading-tight text-green sm:text-4xl lg:text-[2.75rem]">
            {product.name}
          </h1>

          <p className="mt-4 font-serif text-2xl text-clay sm:text-3xl">
            {formatMAD(product.price)}
          </p>

          <div className="mt-6 h-px w-14 bg-brass/50" />

          <p className="mt-6 text-[0.95rem] leading-relaxed text-ink/75 sm:text-base">
            {product.desc}
          </p>

          <ul className="mt-6 space-y-2 text-sm text-ink/65">
            <li className="flex gap-2.5">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brass" />
              Handmade in Morocco.
            </li>
            <li className="flex gap-2.5">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brass" />
              Delivery in Morocco in 2-4 days.
            </li>
            <li className="flex gap-2.5">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brass" />
              Order by WhatsApp. We confirm stock and address with you.
            </li>
          </ul>

          <ProductBuy product={product} />

          <p className="mt-5 text-xs leading-relaxed text-ink/45">
            Need another size or color? Write to us on WhatsApp at{" "}
            <a
              href="https://wa.me/212610591514"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green underline underline-offset-2"
            >
              +212610591514
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
