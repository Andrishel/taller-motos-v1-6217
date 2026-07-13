import { Star, Quote } from "lucide-react";
import type { Testimonial } from "../data/workshopData";

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="border border-border bg-card p-6 clip-corner flex flex-col gap-4">
      <Quote className="w-6 h-6 text-primary/50" />
      <p className="text-sm text-foreground/90 leading-relaxed flex-1">
        "{testimonial.text}"
      </p>
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div className="flex items-center gap-3">
          <span className="w-9 h-9 rounded-full bg-primary/15 border border-primary/40 flex items-center justify-center font-display font-bold text-primary">
            {testimonial.initial}
          </span>
          <div>
            <p className="text-sm font-semibold text-foreground">{testimonial.name}</p>
            <p className="text-xs text-muted-foreground">{testimonial.date}</p>
          </div>
        </div>
        <div className="flex items-center gap-0.5">
          {Array.from({ length: testimonial.stars }).map((_, i) => (
            <Star key={i} className="w-3.5 h-3.5 fill-primary text-primary" />
          ))}
        </div>
      </div>
    </div>
  );
}
