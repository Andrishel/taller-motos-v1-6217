import { Phone, MapPin, Clock, Star } from "lucide-react";
import { ContactForm } from "../components/ContactForm";
import { business } from "../data/workshopData";

export default function ContactoPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <span className="text-primary font-display font-semibold uppercase tracking-widest text-sm">
            Contacto
          </span>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-2">
            Cuéntanos qué le pasa a tu moto
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto mt-4">
            Completa el formulario y te contactamos por el medio que prefieras.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-10">
          <div className="border border-border bg-card p-6 sm:p-8 clip-corner">
            <ContactForm />
          </div>

          <div className="space-y-6">
            <div className="border border-border bg-card p-6 clip-corner">
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <span className="text-sm font-semibold text-foreground">
                  {business.rating} · {business.reviewCount} opiniones
                </span>
              </div>

              <div className="space-y-4">
                <a href={business.phoneHref} className="flex items-start gap-3 hover:text-primary transition-colors">
                  <Phone className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Teléfono</p>
                    <p className="text-sm font-medium">{business.phoneDisplay}</p>
                  </div>
                </a>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Dirección</p>
                    <p className="text-sm font-medium">{business.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Horario</p>
                    <p className="text-sm font-medium">{business.hoursFull}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border border-border overflow-hidden clip-corner min-h-[240px]">
              <iframe
                title="Ubicación Longar Mecánica de Motos"
                src={business.mapsEmbedSrc}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: 240 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
