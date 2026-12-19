"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppHref } from "@/data/agency";

interface WhatsAppCTAProps {
  label?: string;
  message?: string;
  variant?: "cobalt" | "gold" | "outline";
  className?: string;
}

export function WhatsAppCTA({
  label = "Cotizar",
  message,
  variant = "cobalt",
  className = "",
}: WhatsAppCTAProps) {
  const waHref = buildWhatsAppHref(message);

  const variantStyles = {
    cobalt:
      "bg-[#0B4D94] text-[#FAF4EA] hover:bg-[#072F5F] border border-[#0B4D94]",
    gold: "bg-[#DFAC4A] text-[#072F5F] hover:bg-[#C68B2C] border border-[#C68B2C] font-semibold",
    outline:
      "bg-transparent text-[#0F223A] border border-[#0F223A]/30 hover:border-[#0B4D94] hover:text-[#0B4D94]",
  }[variant];

  const baseClass = `inline-flex items-center justify-center gap-2.5 min-h-[44px] px-5 py-2.5 rounded-full text-[15px] font-medium transition-colors duration-200 cursor-pointer ${variantStyles} ${className}`;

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
