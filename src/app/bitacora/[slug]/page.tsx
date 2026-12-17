import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Instagram, MapPin, TrainFront } from "lucide-react";
import tripsData from "@/data/trips.json";
import { AGENCY } from "@/data/agency";
import { PhotoLightbox } from "@/components/PhotoLightbox";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";

export function generateStaticParams() {
  return tripsData.map((trip) => ({ slug: trip.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const trip = tripsData.find((t) => t.slug === slug);
  if (!trip) return { title: "Crónica no encontrada" };
  return {
    title: trip.title,
    description: trip.excerpt,
  };
}

export default async function TripDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const trip = tripsData.find((t) => t.slug === slug);
  if (!trip) notFound();

  return (
    <article className="bg-[#FAF4EA]">
      <header className="border-b border-[#DEC6A0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-6">
          <Link
            href="/bitacora"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#0B4D94] hover:text-[#072F5F] min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Volver a la bitácora</span>
          </Link>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono-data text-[#7D500A]">
            <span>{trip.dateLabel}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              {trip.location}
            </span>
            <span>·</span>
            <span>{trip.readTime}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#072F5F] leading-[1.1]">
            {trip.title}
          </h1>

          <p className="text-lg text-[#3D526B] leading-relaxed">
            {trip.excerpt}
          </p>

          <div className="overflow-hidden rounded-2xl border border-[#DEC6A0] bg-[#072F5F]">
            <img
              src={trip.coverImage}
              alt={trip.coverAlt}
              className="w-full aspect-[16/9] object-cover"
            />
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-8 space-y-8">
            {trip.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#072F5F]">
                  {section.heading}
                </h2>
                <p className="text-[16.5px] text-[#0F223A] leading-relaxed">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          <aside className="md:col-span-4 space-y-6">
            <div className="rounded-2xl bg-[#F2E2C7] border border-[#DEC6A0] p-5 space-y-4">
              <h2 className="font-display text-xl font-bold text-[#072F5F]">
                Puntos destacados
              </h2>
              <ul className="space-y-2.5 text-sm text-[#0F223A]">
                {trip.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2
                      className="w-4 h-4 text-[#0B4D94] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 space-y-2.5">
                <WhatsAppCTA
                  label="Cotizar este destino por WhatsApp"
                  message={`Hola Maya Travels, me interesa cotizar por WhatsApp el viaje: ${trip.title}`}
                  variant="cobalt"
                  className="w-full"
                />

                {"featuredPackageHref" in trip && trip.featuredPackageHref && (
                  <Link
                    href={trip.featuredPackageHref}
                    className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-full bg-[#DFAC4A] text-[#072F5F] hover:bg-[#C68B2C] font-semibold text-sm transition-colors"
                  >
                    <TrainFront className="w-4 h-4" aria-hidden="true" />
                    <span>Explorar Ruta Macondo</span>
                  </Link>
                )}

                <a
                  href={trip.instagramUrl || AGENCY.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-full border border-[#DEC6A0] bg-[#FAF4EA] text-[#072F5F] hover:border-[#0B4D94] text-sm font-medium transition-colors"
                >
                  <Instagram className="w-4 h-4" aria-hidden="true" />
                  <span>Ver más en {AGENCY.instagramHandle}</span>
                </a>
              </div>
            </div>
          </aside>
        </div>

        <section className="pt-8 border-t border-[#DEC6A0] space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#072F5F]">
            Álbum fotográfico del recorrido
          </h2>
          <PhotoLightbox photos={trip.gallery} />
        </section>
      </div>
    </article>
  );
}
