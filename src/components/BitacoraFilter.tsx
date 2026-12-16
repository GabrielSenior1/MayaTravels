"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

export interface TripPost {
  slug: string;
  title: string;
  category: string;
  dateLabel: string;
  location: string;
  readTime: string;
  coverImage: string;
  coverAlt: string;
  excerpt: string;
  featuredPackageHref?: string;
}

export function BitacoraFilter({ trips }: { trips: TripPost[] }) {
  const categories = ["Todos", ...Array.from(new Set(trips.map((t) => t.category)))];
  const [selected, setSelected] = useState("Todos");

  const filtered =
    selected === "Todos" ? trips : trips.filter((t) => t.category === selected);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filtrar crónicas por categoría">
        {categories.map((cat) => {
          const active = selected === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(cat)}
              className={`min-h-[44px] px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer border ${
                active
                  ? "bg-[#072F5F] text-[#FAF4EA] border-[#072F5F]"
                  : "bg-[#F2E2C7] text-[#0F223A] border-[#DEC6A0] hover:border-[#0B4D94]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="divide-y divide-[#DEC6A0] border-y border-[#DEC6A0]">
        {filtered.map((trip) => (
          <article key={trip.slug} className="py-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <Link
                href={`/bitacora/${trip.slug}`}
                className="md:col-span-5 block overflow-hidden rounded-2xl border border-[#DEC6A0] bg-[#072F5F] group"
              >
                <img
                  src={trip.coverImage}
                  alt={trip.coverAlt}
                  className="w-full aspect-[16/10] object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>

              <div className="md:col-span-7 space-y-3">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono-data text-[#7D500A]">
                  <span>{trip.category}</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    {trip.location}
                  </span>
                  <span>·</span>
                  <span>{trip.readTime}</span>
                </div>

                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#072F5F] leading-snug">
                  <Link href={`/bitacora/${trip.slug}`} className="hover:text-[#0B4D94] transition-colors">
                    {trip.title}
                  </Link>
                </h2>

                <p className="text-[#3D526B] leading-relaxed max-w-[62ch]">
                  {trip.excerpt}
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <Link
                    href={`/bitacora/${trip.slug}`}
                    className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2 rounded-full bg-[#0B4D94] text-[#FAF4EA] hover:bg-[#072F5F] text-sm font-medium transition-colors"
                  >
                    <span>Leer relato completo</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>

                  {trip.featuredPackageHref && (
                    <Link
                      href={trip.featuredPackageHref}
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full border border-[#C68B2C] text-[#072F5F] hover:bg-[#DFAC4A]/30 text-sm font-semibold transition-colors"
                    >
                      <span>Ver paquete Ruta Macondo</span>
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
