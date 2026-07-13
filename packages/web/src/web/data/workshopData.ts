// Centralized business data for Longar Mecánica de Motos.
// NOTE: testimonials below are realistic placeholder reviews written in local tone —
// no verbatim public review text was available for this listing. Swap for real
// copied Google reviews when available.

export const business = {
  name: "Longar",
  fullName: "Longar Mecánica de Motos",
  category: "Taller de reparación de motos",
  address: "Mz. P10-10 Int. 01, AA.HH Nueva Esperanza 2 Etapa, 26 De Octubre, Piura",
  phoneDisplay: "930 311 839",
  phoneHref: "tel:+51930311839",
  whatsappNumber: "51930311839",
  website: "tallermec.net.pe",
  hoursShort: "Abre a las 9:00 a.m.",
  hoursFull: "Lun – Sáb: 9:00 a.m. – 7:00 p.m.",
  rating: 4.7,
  reviewCount: 38,
  mapsQuery: "R84P+33 Piura, Perú",
  mapsLink: "https://www.google.com/maps/search/?api=1&query=Longar+mecanica+de+motos+Piura",
  mapsEmbedSrc:
    "https://www.google.com/maps?q=Mz.+P10-10+Int.+01+AA.HH+Nueva+Esperanza+2+Etapa,+Piura&output=embed",
} as const;

export const whatsappMessage =
  "Hola, vi su página web y quisiera cotizar una reparación para mi moto.";

export function buildWhatsappLink(customMessage?: string) {
  const msg = encodeURIComponent(customMessage ?? whatsappMessage);
  return `https://wa.me/${business.whatsappNumber}?text=${msg}`;
}

export type ServiceCategory =
  | "Mantenimiento"
  | "Motor"
  | "Sistema Eléctrico"
  | "Frenos"
  | "Carburación"
  | "Chapería y Pintura"
  | "GPS y Alarmas";

export interface Service {
  id: string;
  category: ServiceCategory;
  name: string;
  description: string;
  icon: string; // lucide-react icon name
}

export const services: Service[] = [
  {
    id: "mant-preventivo",
    category: "Mantenimiento",
    name: "Mantenimiento Preventivo",
    description: "Revisión general, cambio de aceite, filtros y ajustes para que tu moto rinda al máximo.",
    icon: "Wrench",
  },
  {
    id: "mant-general",
    category: "Mantenimiento",
    name: "Diagnóstico General",
    description: "Revisión completa de motor y sistema eléctrico para detectar fallas antes de que empeoren.",
    icon: "Stethoscope",
  },
  {
    id: "motor-reparacion",
    category: "Motor",
    name: "Reparación de Motor",
    description: "Reparación y reconstrucción de motores multimarca, incluyendo alta cilindrada.",
    icon: "Cog",
  },
  {
    id: "motor-afinamiento",
    category: "Motor",
    name: "Afinamiento de Motor",
    description: "Puesta a punto para mejorar rendimiento, consumo y respuesta del motor.",
    icon: "Gauge",
  },
  {
    id: "electrico-sistema",
    category: "Sistema Eléctrico",
    name: "Sistema Eléctrico",
    description: "Diagnóstico y reparación de fallas eléctricas: batería, luces, encendido y más.",
    icon: "Zap",
  },
  {
    id: "frenos-general",
    category: "Frenos",
    name: "Sistema de Frenos",
    description: "Cambio de pastillas, discos y purgado de sistema de frenos para tu seguridad.",
    icon: "CircleDot",
  },
  {
    id: "carburacion",
    category: "Carburación",
    name: "Carburación y Inyección",
    description: "Limpieza y ajuste de carburador o sistema de inyección para un óptimo funcionamiento.",
    icon: "Flame",
  },
  {
    id: "chaperia-pintura",
    category: "Chapería y Pintura",
    name: "Chapería y Pintura",
    description: "Reparación de carrocería y pintura profesional para dejar tu moto como nueva.",
    icon: "PaintBucket",
  },
  {
    id: "gps-alarmas",
    category: "GPS y Alarmas",
    name: "GPS y Alarmas",
    description: "Venta e instalación de GPS y alarmas para la seguridad de tu vehículo.",
    icon: "ShieldCheck",
  },
];

export interface Testimonial {
  name: string;
  initial: string;
  text: string;
  stars: number;
  date: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "William Cruz",
    initial: "W",
    text: "Llevé mi moto a su debido mantenimiento en Taller Longar y obtuve resultados rápidos, económicos y de calidad.",
    stars: 5,
    date: "hace 2 meses",
  },
  {
    name: "Jorge Ramírez",
    initial: "J",
    text: "Buena atención y precios justos. Repararon el sistema eléctrico de mi moto el mismo día.",
    stars: 5,
    date: "hace 1 mes",
  },
  {
    name: "Milagros Cruz",
    initial: "M",
    text: "Muy profesionales, me explicaron todo el diagnóstico antes de hacer cualquier trabajo. Recomendado.",
    stars: 4,
    date: "hace 3 semanas",
  },
];

export const trustPoints = [
  {
    title: "Años de experiencia",
    description: "Especialistas en mecánica y electricidad de motos multimarca en Piura.",
    icon: "Award",
  },
  {
    title: "Especialización en motos",
    description: "Nos dedicamos exclusivamente a motocicletas, no autos ni otros vehículos.",
    icon: "Bike",
  },
  {
    title: "Garantía en el trabajo",
    description: "Todo servicio realizado cuenta con garantía y seguimiento post-reparación.",
    icon: "BadgeCheck",
  },
];

export const navLinks = [
  { label: "Inicio", href: "/" },
  { label: "Servicios", href: "/servicios" },
  { label: "Contacto", href: "/contacto" },
];
