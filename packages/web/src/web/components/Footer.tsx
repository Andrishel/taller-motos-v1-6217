import { Link } from "wouter";
import { Wrench, Phone, MapPin, Clock, Instagram, Facebook } from "lucide-react";
import { business, navLinks } from "../data/workshopData";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/40 py-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid gap-10 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2 mb-3">
            <span className="w-9 h-9 rounded-sm bg-primary/15 border border-primary/40 flex items-center justify-center">
              <Wrench className="w-5 h-5 text-primary" />
            </span>
            <span className="font-display text-xl font-bold text-foreground">LONGAR</span>
          </Link>
          <p className="text-sm text-muted-foreground">
            Mecánica y electricidad de motos multimarca en Piura.
          </p>
          <div className="flex items-center gap-3 mt-4">
            <a href="#" aria-label="Instagram" className="text-muted-foreground hover:text-primary transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" aria-label="Facebook" className="text-muted-foreground hover:text-primary transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-display font-bold text-foreground mb-3">Enlaces</h4>
          <ul className="space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link to={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold text-foreground mb-3">Horario</h4>
          <div className="flex items-start gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{business.hoursFull}</span>
          </div>
        </div>

        <div>
          <h4 className="font-display font-bold text-foreground mb-3">Contacto</h4>
          <div className="space-y-2 text-sm text-muted-foreground">
            <a href={business.phoneHref} className="flex items-center gap-2 hover:text-primary transition-colors">
              <Phone className="w-4 h-4" />
              {business.phoneDisplay}
            </a>
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{business.address}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-10 pt-6 border-t border-border text-xs text-muted-foreground text-center">
        © {new Date().getFullYear()} Longar Mecánica de Motos. Todos los derechos reservados.
      </div>
    </footer>
  );
}
