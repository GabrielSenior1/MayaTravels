import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Maya Travels S.A.S. | Agencia de Viajes y Ruta Macondo en Santa Marta",
    template: "%s | Maya Travels S.A.S.",
  },
  description:
    "Agencia de viajes en Santa Marta (NIT 902107722 · RNT 3017352). Descubre la Ruta Macondo de Santa Marta a Aracataca pasando por Ciénaga y la Zona Bananera, y nuestra bitácora de viajes por Colombia.",
  keywords: [
    "Maya Travels",
    "Ruta Macondo",
    "Santa Marta",
    "Aracataca",
    "Ciénaga",
    "Pueblo Viejo",
    "Zona Bananera",
    "Prado Sevilla",
    "Vereda Macondo",
    "Guacamayal",
    "Cien años de soledad",
    "Agencia de viajes Santa Marta",
  ],
  openGraph: {
    title: "Maya Travels S.A.S. | Ruta Macondo y Bitácora de Viajes",
    description:
      "Viajes auténticos por el Caribe colombiano y Colombia: vive la Ruta Macondo desde Santa Marta hasta Aracataca.",
    locale: "es_CO",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-CO">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Vollkorn:ital,wght@0,400..700;1,400..700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#FAF4EA] text-[#0F223A] antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
