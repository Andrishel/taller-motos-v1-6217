import { MapPin, Navigation } from "lucide-react";
import { business } from "../data/workshopData";

export function MapSection() {
  return (
    <section className="py-20 border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <span className="text-primary font-display font-semibold uppercase tracking-widest text-sm">
            Ubicación
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2">
            Encuéntranos en Piura
          </h2>
        </div>

        <div className="grid md:grid-cols-[1fr_1.4fr] gap-6 items-stretch">
          <div className="border border-border bg-card p-6 clip-corner flex flex-col justify-between">
            <div>
              <div className="flex items-start gap-3 mb-4">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <p className="text-sm text-foreground/90 leading-relaxed">
                  {business.address}
                </p>
              </div>
              <p className="text-sm text-muted-foreground">{business.hoursFull}</p>
            </div>
            <a
              href={business.mapsLink}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground font-display font-semibold px-6 py-3 clip-corner hover:bg-primary/90 transition-colors"
            >
              <Navigation className="w-4 h-4" />
              Cómo llegar
            </a>
          </div>

          <div className="border border-border overflow-hidden clip-corner min-h-[280px]">
            <iframe
              title="Ubicación Longar Mecánica de Motos"
              src={business.mapsEmbedSrc}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 280 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
