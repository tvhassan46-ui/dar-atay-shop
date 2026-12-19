-- Catalogue table for the shop. One row per product.
create table if not exists products (
  slug text primary key,
  name text not null,
  category text not null check (category in ('Cooking', 'Tea')),
  price_mad integer not null check (price_mad >= 0),
  description text not null,
  image_url text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- The catalogue that used to live in src/data/products.ts, same prices.
insert into products (slug, name, category, price_mad, description, image_url, sort_order)
values
  ('tagine-terracotta', 'Tagine Terracotta Classic', 'Cooking', 180, 'Hand-thrown clay tagine from Safi. 28 cm base. Cooks slow on low heat. Keeps meat soft and moist.', '/images/tagine-terracotta.jpg', 0),
  ('cooking-pot-terracotta', 'Terracotta Cooking Pot with Lid', 'Cooking', 145, 'Deep terracotta cooking pot, 24 cm. For tagine, stews and bread. Plain finish, no paint.', '/images/cooking-pot-terracotta.jpg', 1),
  ('couscoussier', 'Couscoussier Pot', 'Cooking', 220, 'Two-part couscous steamer in aluminium. 5 L. Base pot plus steam basket with lid.', '/images/couscoussier.jpg', 2),
  ('teapot-brass', 'Brass Teapot Marrakesh', 'Tea', 260, 'Hand-hammered brass teapot. 1 L. Long curved spout for a high pour and a good foam.', '/images/teapot-brass.jpg', 3),
  ('teapot-silver', 'Silver Teapot Medium', 'Tea', 340, 'Engraved silver-finish steel teapot. 0.8 L. Stays cool at the handle. Easy to clean.', '/images/teapot-silver.jpg', 4),
  ('tea-set-full', 'Full Tea Set - Teapot, 6 Glasses, Tray', 'Tea', 390, 'Complete mint tea set: one steel teapot, six decorated glasses and one engraved tray. Gift box.', '/images/tea-set-full.jpg', 5),
  ('tea-glasses', 'Tea Glasses Set of 6', 'Tea', 120, 'Six classic Moroccan tea glasses with gold and colored decoration. 180 ml each.', '/images/tea-glasses.jpg', 6),
  ('tea-tray', 'Engraved Tea Tray with Teapot', 'Tea', 240, 'Round engraved metal tray, 32 cm, with a steel teapot. Good for guests and for gifts.', '/images/tea-tray.jpg', 7)
on conflict (slug) do nothing;
