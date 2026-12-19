import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-green-deep text-sand">
      <div
        className="zellige-pattern absolute inset-0 opacity-60"
        aria-hidden="true"
      />
      <div className="absolute inset-x-0 top-0 h-px bg-brass/40" />

      <div className="relative mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <p className="font-serif text-3xl">Dar Atay</p>
            <p className="mt-1 text-[0.65rem] uppercase tracking-brand text-brass-light">
              Moroccan Utensils
            </p>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-sand/70">
              Handmade kitchen wares and tea ware from Morocco. We pack each
              piece by hand before it leaves the workshop.
            </p>
          </div>

          <div>
            <h3 className="text-[0.65rem] uppercase tracking-brand text-brass-light">
              Orders
            </h3>
            <a
              href={`https://wa.me/212610591514`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 block font-serif text-2xl text-sand transition hover:text-brass-light"
            >
              {WHATSAPP_DISPLAY}
            </a>
            <a
              href={`https://wa.me/212610591514`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-[#0B2A1B] transition hover:bg-[#3BE07B]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Order on WhatsApp
            </a>
            <p className="mt-5 text-[0.65rem] uppercase tracking-brand text-brass-light">
              Opening hours
            </p>
            <p className="mt-2 text-sm text-sand/75">
              Mon-Sat 9:00-19:00 Morocco time
            </p>
            <p className="mt-1 text-sm text-sand/50">Closed Sunday</p>
          </div>

          <div>
            <h3 className="text-[0.65rem] uppercase tracking-brand text-brass-light">
              Shop
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-sand/70">
              <li>
                <a href="/#shop" className="transition hover:text-sand">
                  All products
                </a>
              </li>
              <li>
                <a href="/cart" className="transition hover:text-sand">
                  Your cart
                </a>
              </li>
              <li>Delivery in Morocco 2-4 days</li>
              <li>Free delivery above 500 MAD</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-sand/15 pt-6 text-[0.7rem] text-sand/40 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Dar Atay. All prices in MAD.</p>
          <p>Handmade in Morocco. Shipped from Morocco.</p>
        </div>
      </div>
    </footer>
  );
}
