import { getPool } from "@/lib/db";
import type { Category, Product } from "@/data/products";

/**
 * The shop catalogue lives in the `products` table (db/migrations/001_products.sql).
 * Server-only: use it from server components and route handlers.
 */
type ProductRow = {
  slug: string;
  name: string;
  category: string;
  price_mad: number;
  description: string;
  image_url: string;
};

const COLUMNS = "slug, name, category, price_mad, description, image_url";

function toProduct(row: ProductRow): Product {
  return {
    slug: row.slug,
    name: row.name,
    cat: row.category as Category,
    price: row.price_mad,
    desc: row.description,
    image: row.image_url,
  };
}

export async function listProducts(): Promise<Product[]> {
  const { rows } = await getPool().query<ProductRow>(
    `select ${COLUMNS} from products order by sort_order, name`,
  );
  return rows.map(toProduct);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const { rows } = await getPool().query<ProductRow>(
    `select ${COLUMNS} from products where slug = $1`,
    [slug],
  );
  return rows.length > 0 ? toProduct(rows[0]) : null;
}

/** Save one catalogue record. Values go in as query parameters. */
export async function createProduct(product: Product): Promise<void> {
  await getPool().query(
    `insert into products (slug, name, category, price_mad, description, image_url, sort_order)
     values ($1, $2, $3, $4, $5, $6, (select coalesce(max(sort_order), 0) + 1 from products))
     on conflict (slug) do nothing`,
    [
      product.slug,
      product.name,
      product.cat,
      product.price,
      product.desc,
      product.image,
    ],
  );
}
