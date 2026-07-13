import { MessageCircle } from "lucide-react";
import { ServiceCard } from "../components/ServiceCard";
import { services, buildWhatsappLink, type ServiceCategory } from "../data/workshopData";

const categories = Array.from(new Set(services.map((s) => s.category))) as ServiceCategory[];

export default function ServiciosPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <span className="text-primary font-display font-semibold uppercase tracking-widest text-sm">
            Servicios
          </span>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-2">
            Mecánica especializada para tu moto
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto mt-4">
            Trabajamos con motos de todas las marcas y cilindradas. Diagnóstico
            transparente y presupuesto claro antes de empezar cualquier trabajo.
          </p>
        </div>

        {categories.map((category) => (
          <div key={category} className="mb-16 last:mb-0">
            <h2 className="font-display text-2xl font-bold text-foreground mb-6 border-l-4 border-primary pl-4">
              {category}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {services
                .filter((s) => s.category === category)
                .map((service) => (
                  <ServiceCard key={service.id} service={service} />
                ))}
            </div>
          </div>
        ))}

        <div className="text-center mt-8 border-t border-border pt-12">
          <h3 className="font-display text-2xl font-bold text-foreground mb-4">
            ¿No encuentras lo que buscas?
          </h3>
          <p className="text-muted-foreground mb-6">
            Escríbenos y te ayudamos a diagnosticar el problema de tu moto.
          </p>
          <a
            href={buildWhatsappLink()}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-display text-lg font-bold px-8 py-4 clip-corner hover:bg-primary/90 transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            Consultar por WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
