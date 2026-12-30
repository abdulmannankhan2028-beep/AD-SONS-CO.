import { MessageCircle } from "lucide-react";
import { waLink, bookServiceMessage } from "@/lib/contact";

const FloatingWhatsApp = () => {
  return (
    <a
      href={waLink(bookServiceMessage("a plumbing"))}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-3 group"
    >
      <span className="hidden sm:inline-flex bg-ink text-white text-xs font-semibold px-3 py-2 rounded-full shadow-card opacity-0 group-hover:opacity-100 transition-opacity">
        Chat with us
      </span>
      <span className="relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-whatsapp text-whatsapp-foreground shadow-glow animate-pulse-ring hover:scale-110 transition-transform">
        <MessageCircle className="h-7 w-7" />
      </span>
    </a>
  );
};

export default FloatingWhatsApp;
