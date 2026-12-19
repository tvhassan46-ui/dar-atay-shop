export type Product = {
  slug: string;
  name: string;
  cat: "Cooking" | "Tea";
  price: number;
  desc: string;
  image: string;
};

export type Category = Product["cat"];

export const CATEGORIES: Array<Category | "All"> = ["All", "Cooking", "Tea"];

export const PRODUCTS: Product[] = [
  {
    slug: "tagine-terracotta",
    name: "Tagine Terracotta Classic",
    cat: "Cooking",
    price: 180,
    desc: "Hand-thrown clay tagine from Safi. 28 cm base. Cooks slow on low heat. Keeps meat soft and moist.",
    image: "/images/tagine-terracotta.jpg",
  },
  {
    slug: "cooking-pot-terracotta",
    name: "Terracotta Cooking Pot with Lid",
    cat: "Cooking",
    price: 145,
    desc: "Deep terracotta cooking pot, 24 cm. For tagine, stews and bread. Plain finish, no paint.",
    image: "/images/cooking-pot-terracotta.jpg",
  },
  {
    slug: "couscoussier",
    name: "Couscoussier Pot",
    cat: "Cooking",
    price: 220,
    desc: "Two-part couscous steamer in aluminium. 5 L. Base pot plus steam basket with lid.",
    image: "/images/couscoussier.jpg",
  },
  {
    slug: "teapot-brass",
    name: "Brass Teapot Marrakesh",
    cat: "Tea",
    price: 260,
    desc: "Hand-hammered brass teapot. 1 L. Long curved spout for a high pour and a good foam.",
    image: "/images/teapot-brass.jpg",
  },
  {
    slug: "teapot-silver",
    name: "Silver Teapot Medium",
    cat: "Tea",
    price: 340,
    desc: "Engraved silver-finish steel teapot. 0.8 L. Stays cool at the handle. Easy to clean.",
    image: "/images/teapot-silver.jpg",
  },
  {
    slug: "tea-set-full",
    name: "Full Tea Set - Teapot, 6 Glasses, Tray",
    cat: "Tea",
    price: 390,
    desc: "Complete mint tea set: one steel teapot, six decorated glasses and one engraved tray. Gift box.",
    image: "/images/tea-set-full.jpg",
  },
  {
    slug: "tea-glasses",
    name: "Tea Glasses Set of 6",
    cat: "Tea",
    price: 120,
    desc: "Six classic Moroccan tea glasses with gold and colored decoration. 180 ml each.",
    image: "/images/tea-glasses.jpg",
  },
  {
    slug: "tea-tray",
    name: "Engraved Tea Tray with Teapot",
    cat: "Tea",
    price: 240,
    desc: "Round engraved metal tray, 32 cm, with a steel teapot. Good for guests and for gifts.",
    image: "/images/tea-tray.jpg",
  },
];

export const SHOP = {
  name: "Dar Atay",
  fullName: "Dar Atay - Moroccan Utensils",
  whatsapp: "+212610591514",
  hours: "Mon-Sat 9:00-19:00 (Morocco time)",
  freeDeliveryAbove: 500,
};

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
