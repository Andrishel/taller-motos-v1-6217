import { Link } from "wouter";
import * as Icons from "lucide-react";
import { HeroSection } from "../components/HeroSection";
import { ServiceCard } from "../components/ServiceCard";
import { TestimonialCard } from "../components/TestimonialCard";
import { MapSection } from "../components/MapSection";
import { services, testimonials, trustPoints } from "../data/workshopData";

export default function IndexPage() {
  const featured = services.slice(0, 6);

  return (
    <div>
      <HeroSection />

      {/* Featured services */}
      <section className="py-20 border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="text-primary font-display font-semibold uppercase tracking-widest text-sm">
              Nuestros servicios
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2">
              Todo lo que tu moto necesita
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              to="/servicios"
              className="inline-flex items-center gap-2 font-display font-semibold text-primary hover:text-primary/80 transition-colors"
            >
              Ver todos los servicios
              <Icons.ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Trust section */}
      <section className="py-20 border-b border-border bg-card/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="text-primary font-display font-semibold uppercase tracking-widest text-sm">
              ¿Por qué elegirnos?
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2">
              Experiencia, especialización y garantía
            </h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {trustPoints.map((point) => {
              const Icon = (Icons as any)[point.icon] ?? Icons.Award;
              return (
                <div key={point.title} className="text-center px-4">
                  <div className="w-14 h-14 mx-auto rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-foreground mb-2">
                    {point.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {point.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="text-primary font-display font-semibold uppercase tracking-widest text-sm">
              Lo que dicen de nosotros
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2">
              Clientes satisfechos en Piura
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <TestimonialCard key={t.name} testimonial={t} />
            ))}
          </div>
        </div>
      </section>

      <MapSection />
    </div>
  );
}
