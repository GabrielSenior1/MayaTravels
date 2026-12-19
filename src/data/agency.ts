export const AGENCY = {
  name: "MAYA TRAVELS S.A.S.",
  shortName: "Maya Travels",
  tagline: "Agencia de Viajes · Santa Marta, Colombia",
  nit: "902107722",
  rnt: "3017352",
  instagramHandle: "@mayatravels4",
  instagramUrl: "https://www.instagram.com/mayatravels4?utm_source=ig_web_button_share_sheet&dmpr=ZDNlZDc0MzIxNw==",
  city: "Santa Marta, Magdalena, Colombia",
  whatsappNumber: "573236140974",
  whatsappDisplay: "+57 323 614 0974",
  defaultWhatsappMessage:
    "Hola Maya Travels, quisiera información y cotización sobre sus viajes y la Ruta Macondo.",
} as const;

export function buildWhatsAppHref(customMessage?: string): string {
  const digits = AGENCY.whatsappNumber.replace(/\D/g, "");
  const text = encodeURIComponent(customMessage || AGENCY.defaultWhatsappMessage);
  return `https://wa.me/${digits}?text=${text}`;
}
