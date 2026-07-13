# Design System — Longar Mecánica de Motos

## Vibe
Industrial-moderno, taller serio y confiable con toque piurano. Limpio, técnico, sin desorden. Modo oscuro por defecto con acentos cálidos naranja-mecánico.

## Colors
- Background base: `#0a0a0a` (near-black), secondary surface `#141414`, card surface `#1c1c1c`
- Graphite/steel grays: `#2a2a2a`, `#3a3a3a` for borders/dividers
- Accent (mecánico naranja): `#f97316` — CTAs, highlights, icons, active states
- Accent hover/deep: `#c2410c`
- Text: primary `#f5f5f5`, secondary `#a3a3a3`, muted `#6b6b6b`
- Success/whatsapp green kept only on the WhatsApp icon itself (`#25D366`) for brand recognition

## Typography
- Headings: "Rajdhani" (technical, condensed, industrial) — weights 600/700
- Body: "Work Sans" — weights 400/500
- Numerals/stat callouts (rating, years): Rajdhani bold, large tracking-tight

## Layout
- Mobile-first, max content width 1200px
- Section padding: py-20 desktop / py-12 mobile
- Diagonal-cut section dividers and thin orange accent lines (1-2px) instead of rounded cards — mechanic/technical feel
- Cards: sharp/slightly-cut corners (clip-path or small radius 4px max), subtle border `#2a2a2a`, hover lifts with orange border glow
- Background texture: subtle diagonal hazard-stripe accents or fine grid pattern at low opacity behind hero

## Components
- **Navbar**: fixed, black translucent w/ blur, logo left (wrench/moto icon + "LONGAR"), nav links (Inicio/Servicios/Contacto), WhatsApp CTA button right
- **HeroSection**: full-bleed dark bg, big Rajdhani headline, rating badge (⭐4.7 · 38 opiniones), subtitle, primary CTA "Solicita tu diagnóstico gratis" (orange, WhatsApp link) + secondary "Ver servicios"
- **ServiceCard**: icon in orange circle/square, service name, short description, category tag
- **TestimonialCard**: avatar initial in orange circle, name, stars, quote, relative date
- **ContactForm**: dark inputs w/ orange focus ring, labeled fields, submit routes to WhatsApp prefilled
- **MapSection**: embedded Google Maps iframe + "Cómo llegar" button (opens Maps link)
- **FloatingWhatsApp**: fixed bottom-right circular button, green WhatsApp icon, pulse animation, opens wa.me link with predefined message
- **Footer**: logo, quick links, hours, phone, socials, address

## Motion
- One staggered fade/slide-up reveal on hero load
- Smooth hover transitions (200ms) on cards and buttons — border glow + slight translateY
- WhatsApp button subtle pulse ring animation
