"use client";

import { useState } from "react";
import { Instagram, Mail, MessageCircle, X } from "lucide-react";
import { AGENCY, buildMailtoHref, buildWhatsAppHref } from "@/data/agency";

interface WhatsAppCTAProps {
  label?: string;
  message?: string;
  variant?: "cobalt" | "gold" | "outline";
  className?: string;
}

export function WhatsAppCTA({
  label = "Cotizar por WhatsApp",
  message,
  variant = "cobalt",
  className = "",
}: WhatsAppCTAProps) {
  const [showFallbackModal, setShowFallbackModal] = useState(false);
  const waHref = buildWhatsAppHref(message);
  const mailHref = buildMailtoHref(
    "Consulta de viaje — Maya Travels",
    message || AGENCY.defaultWhatsappMessage
  );

  const variantStyles = {
    cobalt:
      "bg-[#0B4D94] text-[#FAF4EA] hover:bg-[#072F5F] border border-[#0B4D94]",
    gold: "bg-[#DFAC4A] text-[#072F5F] hover:bg-[#C68B2C] border border-[#C68B2C] font-semibold",
    outline:
      "bg-transparent text-[#0F223A] border border-[#0F223A]/30 hover:border-[#0B4D94] hover:text-[#0B4D94]",
  }[variant];

  const baseClass = `inline-flex items-center justify-center gap-2.5 min-h-[44px] px-5 py-2.5 rounded-full text-[15px] font-medium transition-colors duration-200 cursor-pointer ${variantStyles} ${className}`;

  if (waHref) {
    return (
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        className={baseClass}
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setShowFallbackModal(true)}
        className={baseClass}
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </button>

      {showFallbackModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#072F5F]/65 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-dialog-title"
          onClick={() => setShowFallbackModal(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-[#FAF4EA] text-[#0F223A] border border-[#DEC6A0] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <h3
                  id="contact-dialog-title"
                  className="font-display text-2xl font-semibold text-[#072F5F]"
                >
                  Reserva y cotización directa
                </h3>
                <p className="text-sm text-[#3D526B] mt-1">
                  {AGENCY.name} · NIT {AGENCY.nit} · RNT {AGENCY.rnt}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowFallbackModal(false)}
                aria-label="Cerrar ventana de contacto"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full hover:bg-[#F2E2C7] text-[#0F223A] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-[15px] text-[#0F223A] leading-relaxed mb-5">
              Escríbenos directamente por Instagram o correo electrónico para recibir tu cotización personalizada:
            </p>

            <div className="flex flex-col gap-3">
              <a
                href={AGENCY.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 min-h-[44px] px-5 py-3 rounded-full bg-[#0B4D94] text-[#FAF4EA] hover:bg-[#072F5F] font-medium transition-colors"
              >
                <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Enviar mensaje a {AGENCY.instagramHandle}</span>
              </a>

              <a
                href={mailHref}
                className="inline-flex items-center justify-center gap-2.5 min-h-[44px] px-5 py-3 rounded-full bg-[#F2E2C7] text-[#072F5F] border border-[#DEC6A0] hover:bg-[#DFAC4A]/35 font-medium transition-colors"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Escribir a {AGENCY.email}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
