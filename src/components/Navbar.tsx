"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Compass } from "lucide-react";
import { AGENCY } from "@/data/agency";
import { WhatsAppCTA } from "./WhatsAppCTA";

const NAV_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/ruta-macondo", label: "Ruta Macondo" },
  { href: "/bitacora", label: "Bitácora e IG" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF4EA]/95 backdrop-blur-sm border-b border-[#DEC6A0]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-3 min-h-[44px] py-1 group"
          aria-label="Maya Travels S.A.S. — Ir al inicio"
        >
          <img
            src="/images/logo-mark.jpg"
            alt="Emblema de Maya Travels S.A.S."
            className="h-11 w-14 object-cover rounded-lg border border-[#DEC6A0] shadow-xs"
          />
          <div className="flex flex-col leading-tight">
            <span className="font-display text-lg font-bold tracking-tight text-[#072F5F] group-hover:text-[#0B4D94] transition-colors">
              {AGENCY.shortName}
            </span>
            <span className="font-mono-data text-[11px] text-[#7D500A]">
              RNT {AGENCY.rnt} · Santa Marta
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Navegación principal">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[15px] font-medium py-2 transition-colors ${
                  isActive
                    ? "text-[#0B4D94] underline decoration-[#C68B2C] decoration-2 underline-offset-8"
                    : "text-[#0F223A] hover:text-[#0B4D94]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/ruta-macondo"
            className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full text-[14px] font-medium text-[#072F5F] bg-[#F2E2C7] hover:bg-[#DFAC4A]/40 border border-[#DEC6A0] transition-colors"
          >
            <Compass className="w-4 h-4 text-[#0B4D94]" aria-hidden="true" />
            <span>Ver paquete</span>
          </Link>
          <WhatsAppCTA label="Cotizar" variant="cobalt" className="text-[14px] px-4" />
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
          className="md:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg border border-[#DEC6A0] text-[#072F5F] hover:bg-[#F2E2C7] cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#DEC6A0] bg-[#FAF4EA] px-4 py-5 space-y-3">
          <nav className="flex flex-col gap-1" aria-label="Navegación móvil">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`min-h-[44px] flex items-center px-3 rounded-lg text-base font-medium ${
                    isActive
                      ? "bg-[#F2E2C7] text-[#072F5F]"
                      : "text-[#0F223A] hover:bg-[#F2E2C7]/60"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="pt-2 flex flex-col gap-2.5">
            <WhatsAppCTA label="Cotizar viaje" variant="cobalt" className="w-full" />
          </div>
        </div>
      )}
    </header>
  );
}
