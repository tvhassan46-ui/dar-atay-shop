import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/212610591514"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order on WhatsApp"
      className="fixed bottom-5 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-[#0B2A1B] shadow-float transition hover:scale-105 hover:bg-[#3BE07B] focus:outline-none focus-visible:ring-2 focus-visible:ring-green focus-visible:ring-offset-2 sm:bottom-7 sm:right-7 sm:h-16 sm:w-16"
    >
      <WhatsAppIcon className="h-7 w-7 sm:h-8 sm:w-8" />
    </a>
  );
}
