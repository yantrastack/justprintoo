import { MessageCircle } from "lucide-react";
import { BRAND, whatsappUrl } from "@/lib/contact";

export const QUOTE_URL = whatsappUrl(
  `Hi ${BRAND} team! I'd like a quick quote for a printing order.`,
);

export function WhatsAppFloat() {
  return (
    <a
      href={QUOTE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-4 right-4 z-30 grid h-[60px] w-[60px] place-items-center rounded-full bg-[#25D366] text-navy shadow-elegant transition hover:scale-105"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}
