import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/components/CartProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export const metadata: Metadata = {
  title: "Dar Atay - Moroccan Kitchen Utensils",
  description:
    "Handmade tagines, teapots, tea sets and tableware from Morocco. Delivery in Morocco in 2-4 days. Free delivery above 500 MAD. Order on WhatsApp.",
  applicationName: "Dar Atay",
  keywords: [
    "Moroccan utensils",
    "tagine",
    "Moroccan teapot",
    "tea set",
    "Marrakech",
    "handmade",
  ],
  openGraph: {
    title: "Dar Atay - Moroccan Kitchen Utensils",
    description:
      "Handmade tagines, teapots and tea sets from Morocco, delivered to your door.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans">
        <CartProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
          <FloatingWhatsApp />
        </CartProvider>
      </body>
    </html>
  );
}
