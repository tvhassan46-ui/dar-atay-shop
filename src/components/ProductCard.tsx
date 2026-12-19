import Link from "next/link";
import type { Product } from "@/data/products";
import { formatMAD } from "@/lib/whatsapp";
import { ProductImage } from "@/components/ProductImage";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/product/${product.slug}`}
      className="group flex flex-col rounded-2xl border border-brass/20 bg-[#FBF7F0] p-2.5 shadow-card transition duration-200 hover:-translate-y-0.5 hover:border-brass/40 hover:shadow-lg sm:p-3"
    >
      <ProductImage
        src={product.image}
        alt={product.name}
        name={product.name}
        className="aspect-square w-full rounded-xl"
        imgClassName="transition duration-500 group-hover:scale-[1.03]"
      />

      <div className="flex flex-1 flex-col px-1.5 pb-1 pt-3">
        <p className="text-[0.62rem] uppercase tracking-brand text-brass">
          {product.cat}
        </p>
        <h3 className="mt-1 font-serif text-lg leading-snug text-green sm:text-xl">
          {product.name}
        </h3>
        <p className="mt-2 line-clamp-2 text-[0.8rem] leading-relaxed text-ink/60">
          {product.desc}
        </p>

        <div className="mt-3 flex items-end justify-between gap-2 pt-1">
          <span className="text-base font-semibold text-clay">
            {formatMAD(product.price)}
          </span>
          <span className="text-[0.7rem] font-medium text-green/70 underline decoration-brass/50 decoration-1 underline-offset-4 transition group-hover:text-green">
            View
          </span>
        </div>

      </div>
    </Link>
  );
}
