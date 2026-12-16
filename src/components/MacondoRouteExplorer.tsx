"use client";

import { useState } from "react";
import { CheckCircle2, MapPin, Quote, TrainFront } from "lucide-react";
import type { RouteStop } from "@/data/macondoRoute";

export function MacondoRouteExplorer({ stops }: { stops: RouteStop[] }) {
  const [activeId, setActiveId] = useState<string>(stops[0]?.id ?? "santa-marta");
  const activeStop = stops.find((s) => s.id === activeId) ?? stops[0];

  return (
    <div className="space-y-8">
      {/* Mapa ferroviario interactivo */}
      <div className="rounded-2xl bg-[#052348] border border-[#DFAC4A]/35 p-5 sm:p-8 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2.5 text-[#DFAC4A]">
            <TrainFront className="w-5 h-5" aria-hidden="true" />
            <span className="font-display text-xl font-semibold text-[#FAF4EA]">
              Línea del recorrido ferroviario y terrestre
            </span>
          </div>
          <span className="font-mono-data text-xs text-[#DFAC4A]">
            Selecciona una estación para explorar
          </span>
        </div>

        {/* SVG Railway Track + Station buttons */}
        <div className="relative">
          <div
            className="hidden md:block absolute top-6 left-8 right-8 h-[3px] bg-[#DFAC4A]/30"
            aria-hidden="true"
          >
            <div
              className="h-full bg-[#DFAC4A] transition-all duration-500 ease-out"
              style={{
                width: `${((activeStop.order - 1) / Math.max(1, stops.length - 1)) * 100}%`,
              }}
            />
          </div>

          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-3 relative z-10"
            role="tablist"
            aria-label="Estaciones de la Ruta Macondo"
          >
            {stops.map((stop) => {
              const isSelected = stop.id === activeStop.id;
              return (
                <button
                  key={stop.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(stop.id)}
                  className={`flex flex-col items-start text-left p-3.5 rounded-xl border transition-all cursor-pointer min-h-[44px] ${
                    isSelected
                      ? "bg-[#DFAC4A] text-[#072F5F] border-[#DFAC4A] shadow-md"
                      : "bg-[#072F5F]/90 text-[#FAF4EA] border-[#FAF4EA]/20 hover:border-[#DFAC4A]/70"
                  }`}
                >
                  <span
                    className={`font-mono-data text-[11px] font-medium px-2 py-0.5 rounded-full mb-2 ${
                      isSelected
                        ? "bg-[#072F5F] text-[#DFAC4A]"
                        : "bg-[#0B4D94] text-[#DFAC4A]"
                    }`}
                  >
                    {stop.km}
                  </span>
                  <span className="font-display text-base sm:text-lg font-bold leading-snug">
                    {stop.name}
                  </span>
                  <span
                    className={`text-xs mt-0.5 line-clamp-1 ${
                      isSelected ? "text-[#072F5F]/85" : "text-[#FAF4EA]/70"
                    }`}
                  >
                    {stop.region}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Station Panel */}
        <div
          role="tabpanel"
          aria-label={`Detalle de estación ${activeStop.name}`}
          className="mt-8 pt-8 border-t border-[#FAF4EA]/15 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-6 space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono-data text-[#DFAC4A]">
              <span>ESTACIÓN 0{activeStop.order}</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                {activeStop.name} ({activeStop.km})
              </span>
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#FAF4EA] leading-tight">
              {activeStop.headline}
            </h3>

            <p className="text-[#FAF4EA]/85 text-[15.5px] leading-relaxed">
              {activeStop.summary}
            </p>

            <blockquote className="pl-4 border-l border-[#DFAC4A] text-sm italic text-[#DFAC4A]/95 flex items-start gap-2 py-1">
              <Quote className="w-4 h-4 shrink-0 mt-0.5 opacity-80" aria-hidden="true" />
              <span>{activeStop.literaryEcho}</span>
            </blockquote>

            <ul className="space-y-2 pt-2">
              {activeStop.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#FAF4EA]/90"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#DFAC4A] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#DFAC4A]/40 bg-[#072F5F]">
              <img
                src={activeStop.heroPhoto}
                alt={activeStop.heroAlt}
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
