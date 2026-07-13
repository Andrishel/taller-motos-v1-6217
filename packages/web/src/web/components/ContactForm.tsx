import { useState } from "react";
import { Send } from "lucide-react";
import { buildWhatsappLink } from "../data/workshopData";

export function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    bike: "",
    problem: "",
    method: "whatsapp" as "whatsapp" | "llamada",
  });

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const message = [
      `Hola, soy ${form.name || "un cliente"}.`,
      form.bike && `Mi moto es: ${form.bike}.`,
      form.problem && `Problema: ${form.problem}.`,
      form.phone && `Mi teléfono: ${form.phone}.`,
      `Prefiero que me contacten por: ${form.method === "whatsapp" ? "WhatsApp" : "llamada"}.`,
    ]
      .filter(Boolean)
      .join(" ");

    window.open(buildWhatsappLink(message), "_blank");
  }

  const inputClass =
    "w-full bg-input border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
            Nombre
          </label>
          <input
            required
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            className={inputClass}
            placeholder="Tu nombre"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
            Teléfono
          </label>
          <input
            required
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            className={inputClass}
            placeholder="+51 9XX XXX XXX"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
            Email
          </label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            className={inputClass}
            placeholder="tu@email.com"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
            Modelo de moto
          </label>
          <input
            value={form.bike}
            onChange={(e) => update("bike", e.target.value)}
            className={inputClass}
            placeholder="Ej: Honda Tornado 250cc"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
          Descripción del problema
        </label>
        <textarea
          required
          value={form.problem}
          onChange={(e) => update("problem", e.target.value)}
          rows={4}
          className={inputClass}
          placeholder="Cuéntanos qué le pasa a tu moto..."
        />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
          Método de contacto preferido
        </label>
        <div className="flex gap-3">
          {(["whatsapp", "llamada"] as const).map((option) => (
            <button
              type="button"
              key={option}
              onClick={() => update("method", option)}
              className={`flex-1 px-4 py-3 border font-display font-semibold text-sm transition-colors ${
                form.method === option
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-border text-muted-foreground hover:border-primary/50"
              }`}
            >
              {option === "whatsapp" ? "WhatsApp" : "Llamada"}
            </button>
          ))}
        </div>
      </div>

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground font-display text-lg font-bold px-8 py-4 clip-corner hover:bg-primary/90 transition-colors"
      >
        <Send className="w-5 h-5" />
        Enviar por WhatsApp
      </button>
    </form>
  );
}
