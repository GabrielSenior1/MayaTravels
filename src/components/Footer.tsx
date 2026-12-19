import Link from "next/link";
import { Instagram, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import { AGENCY, buildWhatsAppHref } from "@/data/agency";
import { WhatsAppCTA } from "./WhatsAppCTA";

export function Footer() {
  return (
    <footer className="bg-[#072F5F] text-[#FAF4EA] border-t border-[#C68B2C]/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#FAF4EA]/15">
          <div className="md:col-span-5 space-y-4">
            <div className="inline-block rounded-xl bg-[#FAF4EA] px-4 py-3 border border-[#DFAC4A]/50">
              <img
                src="/images/logo-navbar.png"
                alt="Maya Travels S.A.S. Agencia de Viajes"
                className="h-16 w-auto object-contain"
              />
            </div>
            <p className="text-[#FAF4EA]/85 text-[15px] leading-relaxed max-w-md">
              Agencia de viajes formalmente constituida en Santa Marta. Diseñamos recorridos culturales por el Caribe colombiano y atendemos toda cotización y reserva directamente por WhatsApp.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono-data text-[#DFAC4A]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                NIT {AGENCY.nit}
              </span>
              <span>RNT {AGENCY.rnt}</span>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-display text-lg font-semibold text-[#DFAC4A]">
              Explorar
            </h3>
            <ul className="space-y-2.5 text-[15px]">
              <li>
                <Link href="/" className="text-[#FAF4EA]/85 hover:text-[#DFAC4A] transition-colors">
                  Inicio · La Agencia
                </Link>
              </li>
              <li>
                <Link href="/ruta-macondo" className="text-[#FAF4EA]/85 hover:text-[#DFAC4A] transition-colors">
                  Ruta Macondo
                </Link>
              </li>
              <li>
                <Link href="/bitacora" className="text-[#FAF4EA]/85 hover:text-[#DFAC4A] transition-colors">
                  Bitácora de Viajes
                </Link>
              </li>
              <li>
                <Link href="/bitacora/zona-bananera-prado-sevilla-guacamayal" className="text-[#FAF4EA]/85 hover:text-[#DFAC4A] transition-colors">
                  Prado Sevilla y Guacamayal
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h3 className="font-display text-lg font-semibold text-[#DFAC4A]">
              Contacto directo
            </h3>
            <ul className="space-y-3 text-[15px] text-[#FAF4EA]/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#DFAC4A] shrink-0 mt-1" aria-hidden="true" />
                <span>{AGENCY.city}</span>
              </li>
              <li>
                <a
                  href={buildWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#DFAC4A] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#DFAC4A] shrink-0" aria-hidden="true" />
                  <span>WhatsApp {AGENCY.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={AGENCY.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#DFAC4A] transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#DFAC4A] shrink-0" aria-hidden="true" />
                  <span>Instagram {AGENCY.instagramHandle}</span>
                </a>
              </li>
            </ul>
            <div className="pt-1">
              <WhatsAppCTA label="Cotizar" variant="gold" />
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#FAF4EA]/65">
          <p>© {new Date().getFullYear()} {AGENCY.name} · Todos los derechos reservados.</p>
          <p>Registro Nacional de Turismo {AGENCY.rnt} · Colombia</p>
        </div>
      </div>
    </footer>
  );
}
