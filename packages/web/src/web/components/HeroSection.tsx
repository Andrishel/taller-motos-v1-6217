import { Link } from "wouter";
import { Star, MessageCircle, ArrowDown } from "lucide-react";
import { business, buildWhatsappLink } from "../data/workshopData";

export function HeroSection() {
  return (
    <section className="relative pt-32 pb-24 md:pt-44 md:pb-32 grid-texture overflow-hidden border-b border-border">
      <div className="absolute inset-0 hazard-bg pointer-events-none" />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <div className="inline-flex items-center gap-2 border border-primary/40 bg-primary/10 px-4 py-1.5 mb-6 clip-corner">
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className="w-4 h-4 fill-primary text-primary"
              />
            ))}
          </div>
          <span className="text-sm font-semibold text-foreground">
            {business.rating} · {business.reviewCount} opiniones en Google
          </span>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-foreground leading-[1.05]">
          Tu moto en manos
          <br />
          de <span className="text-primary">expertos</span> en Piura
        </h1>

        <p className="mt-6 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
          Taller especializado en mecánica y electricidad de motos. Diagnóstico
          honesto, reparaciones de calidad y garantía en cada trabajo.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={buildWhatsappLink()}
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground font-display text-lg font-bold px-8 py-4 clip-corner hover:bg-primary/90 transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            Solicita tu diagnóstico gratis
          </a>
          <Link
            to="/servicios"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-border text-foreground font-display text-lg font-semibold px-8 py-4 clip-corner hover:border-primary/50 hover:text-primary transition-colors"
          >
            Ver servicios
            <ArrowDown className="w-5 h-5 -rotate-90" />
          </Link>
        </div>
      </div>
    </section>
  );
}
