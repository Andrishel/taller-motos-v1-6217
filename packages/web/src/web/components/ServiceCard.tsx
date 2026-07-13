import * as Icons from "lucide-react";
import type { Service } from "../data/workshopData";

export function ServiceCard({ service }: { service: Service }) {
  const Icon = (Icons as any)[service.icon] ?? Icons.Wrench;

  return (
    <div className="group border border-border bg-card p-6 clip-corner hover:border-primary/50 transition-all hover:-translate-y-1">
      <div className="w-12 h-12 flex items-center justify-center bg-primary/10 border border-primary/30 mb-4 group-hover:bg-primary/20 transition-colors">
        <Icon className="w-6 h-6 text-primary" />
      </div>
      <span className="text-xs uppercase tracking-wider text-primary font-semibold">
        {service.category}
      </span>
      <h3 className="font-display text-xl font-bold text-foreground mt-1 mb-2">
        {service.name}
      </h3>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {service.description}
      </p>
    </div>
  );
}
