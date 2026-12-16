export const AGENCY = {
  name: "MAYA TRAVELS S.A.S.",
  shortName: "Maya Travels",
  tagline: "Agencia de Viajes · Santa Marta, Colombia",
  nit: "902107722",
  rnt: "3017352",
  email: "mayatravels47@gmail.com",
  instagramHandle: "@mayatravels4",
  instagramUrl: "https://www.instagram.com/mayatravels4?utm_source=ig_web_button_share_sheet&dmpr=ZDNlZDc0MzIxNw==",
  city: "Santa Marta, Magdalena, Colombia",
  /**
   * Número de WhatsApp en formato internacional sin símbolos (ej: "573001234567").
   * Déjalo vacío ("") mientras no se haya confirmado el número real.
   */
  whatsappNumber: "",
  defaultWhatsappMessage:
    "Hola Maya Travels, quisiera información y cotización sobre sus viajes y la Ruta Macondo.",
} as const;

export function buildWhatsAppHref(customMessage?: string): string | null {
  const digits = AGENCY.whatsappNumber.replace(/\D/g, "");
  if (!digits) return null;
  const text = encodeURIComponent(customMessage || AGENCY.defaultWhatsappMessage);
  return `https://wa.me/${digits}?text=${text}`;
}

export function buildMailtoHref(subject: string, body: string): string {
  return `mailto:${AGENCY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
