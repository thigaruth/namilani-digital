import { MessageCircle } from "lucide-react";
import { whatsappMessageHref } from "@/lib/site";

export function WhatsAppButton() {
  return (
    <a
      href={whatsappMessageHref()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Namilani Digital on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 inline-flex min-h-12 items-center gap-2.5 rounded-control border border-forest/15 bg-forest px-3 py-3 text-paper shadow-lift transition-colors duration-200 hover:border-coral hover:bg-coral hover:text-ink sm:bottom-6 sm:right-6 sm:pr-4"
    >
      <MessageCircle className="size-4" aria-hidden="true" />
      <span className="hidden text-label font-semibold uppercase tracking-[0.12em] sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
