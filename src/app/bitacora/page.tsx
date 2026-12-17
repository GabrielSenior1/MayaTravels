import type { Metadata } from "next";
import { Instagram } from "lucide-react";
import { AGENCY } from "@/data/agency";
import tripsData from "@/data/trips.json";
import instagramData from "@/data/instagram.json";
import { BitacoraFilter, type TripPost } from "@/components/BitacoraFilter";
import { ReelViewer, type InstagramItem } from "@/components/ReelViewer";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";

export const metadata: Metadata = {
  title: "Bitácora de Viajes e Instagram",
  description:
    "Diario de viajes de Maya Travels S.A.S.: Ruta Macondo, Ciénaga y Pueblo Viejo, Zona Bananera (Prado Sevilla) y momentos reales en @mayatravels4.",
};

export default function BitacoraPage() {
  const trips = tripsData as TripPost[];
  const igItems = instagramData as InstagramItem[];

  return (
    <div className="bg-[#FAF4EA]">
      <section className="border-b border-[#DEC6A0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="max-w-3xl space-y-4">
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#072F5F] leading-tight">
              Bitácora de viajes y galería de campo
            </h1>
            <p className="text-lg text-[#3D526B] leading-relaxed">
              Cada viaje deja fotografías, videos y crónicas reales. Aquí reunimos nuestras salidas realizadas junto a los momentos compartidos en{" "}
              <a
                href={AGENCY.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0B4D94] font-medium editorial-link"
              >
                {AGENCY.instagramHandle}
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <BitacoraFilter trips={trips} />
      </section>

      <section className="bg-[#F2E2C7] border-t border-[#DEC6A0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <h2 className="font-display text-3xl font-bold text-[#072F5F]">
                En ruta desde {AGENCY.instagramHandle}
              </h2>
              <p className="text-[#3D526B] max-w-[58ch]">
                Videos cortos y postales publicados en nuestro perfil de Instagram. Para sumar nuevos viajes desde GitHub basta agregar una entrada en{" "}
                <code className="font-mono-data text-xs bg-[#FAF4EA] px-1.5 py-0.5 rounded border border-[#DEC6A0]">
                  src/data/trips.json
                </code>{" "}
                o{" "}
                <code className="font-mono-data text-xs bg-[#FAF4EA] px-1.5 py-0.5 rounded border border-[#DEC6A0]">
                  src/data/instagram.json
                </code>
                .
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={AGENCY.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#072F5F] text-[#FAF4EA] hover:bg-[#0B4D94] text-sm font-medium transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#DFAC4A]" aria-hidden="true" />
                <span>Abrir Instagram</span>
              </a>
              <WhatsAppCTA label="Cotizar próxima salida por WhatsApp" variant="gold" />
            </div>
          </div>

          <ReelViewer items={igItems} />
        </div>
      </section>
    </div>
  );
}
