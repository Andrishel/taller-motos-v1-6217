import { MessageCircle } from "lucide-react";
import { buildWhatsappLink } from "../data/workshopData";

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsappLink()}
      target="_blank"
      rel="noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="fixed bottom-6 right-6 z-50 group"
    >
      <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 animate-ping" />
      <span className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] shadow-lg shadow-black/40 group-hover:scale-105 transition-transform">
        <MessageCircle className="w-7 h-7 text-white" fill="white" />
      </span>
    </a>
  );
}
