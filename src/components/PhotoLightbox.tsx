"use client";

import { useState } from "react";
import { Expand, X, ChevronLeft, ChevronRight } from "lucide-react";

export interface GalleryPhoto {
  src: string;
  alt: string;
  caption: string;
}

export function PhotoLightbox({
  photos,
  darkTheme = false,
}: {
  photos: GalleryPhoto[];
  darkTheme?: boolean;
}) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const openPhoto = (idx: number) => setSelectedIndex(idx);
  const close = () => setSelectedIndex(null);
  const prev = () =>
    setSelectedIndex((i) => (i === null ? null : (i - 1 + photos.length) % photos.length));
  const next = () =>
    setSelectedIndex((i) => (i === null ? null : (i + 1) % photos.length));

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {photos.map((photo, idx) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => openPhoto(idx)}
            className={`group relative overflow-hidden rounded-xl text-left cursor-pointer border transition-colors ${
              darkTheme
                ? "border-[#DFAC4A]/30 bg-[#052348] hover:border-[#DFAC4A]"
                : "border-[#DEC6A0] bg-[#F2E2C7] hover:border-[#0B4D94]"
            }`}
            aria-label={`Ampliar fotografía: ${photo.caption}`}
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>
            <div className="px-4 py-3 flex items-center justify-between gap-2">
              <p
                className={`text-sm font-medium leading-snug ${
                  darkTheme ? "text-[#FAF4EA]" : "text-[#0F223A]"
                }`}
              >
                {photo.caption}
              </p>
              <Expand
                className={`w-4 h-4 shrink-0 opacity-70 group-hover:opacity-100 ${
                  darkTheme ? "text-[#DFAC4A]" : "text-[#0B4D94]"
                }`}
                aria-hidden="true"
              />
            </div>
          </button>
        ))}
      </div>

      {selectedIndex !== null && photos[selectedIndex] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#072F5F]/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Visor de fotografía"
          onClick={close}
        >
          <div
            className="relative max-w-4xl w-full bg-[#FAF4EA] rounded-2xl overflow-hidden border border-[#DEC6A0] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-[#072F5F] flex items-center justify-center max-h-[75vh]">
              <img
                src={photos[selectedIndex].src}
                alt={photos[selectedIndex].alt}
                className="max-h-[75vh] w-auto object-contain"
              />
              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Foto anterior"
                    className="absolute left-3 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] rounded-full bg-[#FAF4EA]/90 text-[#072F5F] flex items-center justify-center hover:bg-[#DFAC4A] cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Siguiente foto"
                    className="absolute right-3 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] rounded-full bg-[#FAF4EA]/90 text-[#072F5F] flex items-center justify-center hover:bg-[#DFAC4A] cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
            <div className="px-5 py-4 flex items-center justify-between gap-4">
              <div>
                <p className="font-medium text-[#072F5F]">
                  {photos[selectedIndex].caption}
                </p>
                <p className="font-mono-data text-xs text-[#3D526B] mt-0.5">
                  {selectedIndex + 1} / {photos.length}
                </p>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Cerrar visor"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full hover:bg-[#F2E2C7] text-[#0F223A] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
