"use client";

import { useState } from "react";
import { Play, X, Instagram, MapPin, Film } from "lucide-react";

export interface InstagramItem {
  id: string;
  title: string;
  location: string;
  dateLabel: string;
  caption: string;
  type: "reel" | "photo";
  mediaUrl: string;
  posterUrl: string;
  instagramUrl: string;
}

export function ReelViewer({ items }: { items: InstagramItem[] }) {
  const [activeItem, setActiveItem] = useState<InstagramItem | null>(null);

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveItem(item)}
            className="group relative aspect-[9/14] rounded-xl overflow-hidden bg-[#072F5F] border border-[#DEC6A0] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C68B2C]"
            aria-label={`Ver ${item.type === "reel" ? "video" : "foto"}: ${item.title}`}
          >
            <img
              src={item.posterUrl}
              alt={item.title}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#072F5F]/95 via-[#072F5F]/20 to-transparent" />

            <div className="absolute top-2.5 right-2.5 inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#FAF4EA]/90 text-[#072F5F] shadow-sm">
              {item.type === "reel" ? (
                <Play className="w-3.5 h-3.5 fill-current ml-0.5" aria-hidden="true" />
              ) : (
                <Film className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </div>

            <div className="absolute inset-x-0 bottom-0 p-3">
              <p className="font-mono-data text-[10px] text-[#DFAC4A] truncate">
                {item.location}
              </p>
              <p className="text-[13px] font-semibold text-[#FAF4EA] leading-snug line-clamp-2 mt-0.5">
                {item.title}
              </p>
            </div>
          </button>
        ))}
      </div>

      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#072F5F]/85 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reel-modal-title"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="w-full max-w-3xl bg-[#FAF4EA] text-[#0F223A] rounded-2xl overflow-hidden border border-[#DEC6A0] shadow-2xl grid grid-cols-1 md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="md:col-span-7 bg-[#072F5F] flex items-center justify-center max-h-[75vh]">
              {activeItem.type === "reel" ? (
                <video
                  src={activeItem.mediaUrl}
                  poster={activeItem.posterUrl}
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full max-h-[75vh] object-contain"
                />
              ) : (
                <img
                  src={activeItem.mediaUrl}
                  alt={activeItem.title}
                  className="w-full h-full max-h-[75vh] object-contain"
                />
              )}
            </div>

            <div className="md:col-span-5 p-6 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono-data text-[#7D500A]">
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    {activeItem.location}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveItem(null)}
                    aria-label="Cerrar reproductor"
                    className="min-w-[44px] min-h-[44px] -mt-2 -mr-2 inline-flex items-center justify-center rounded-full hover:bg-[#F2E2C7] text-[#0F223A] cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <h3
                  id="reel-modal-title"
                  className="font-display text-2xl font-semibold text-[#072F5F] mt-2 leading-tight"
                >
                  {activeItem.title}
                </h3>
                <p className="text-[15px] text-[#3D526B] mt-3 leading-relaxed">
                  {activeItem.caption}
                </p>
              </div>

              <div className="pt-4 border-t border-[#DEC6A0] space-y-3">
                <a
                  href={activeItem.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-full bg-[#0B4D94] text-[#FAF4EA] hover:bg-[#072F5F] text-sm font-medium transition-colors"
                >
                  <Instagram className="w-4 h-4" aria-hidden="true" />
                  <span>Ver perfil @mayatravels4</span>
                </a>
                <p className="text-xs text-[#3D526B] leading-snug">
                  Publicado en la bitácora estática de Maya Travels y sincronizado con nuestras salidas reales.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
