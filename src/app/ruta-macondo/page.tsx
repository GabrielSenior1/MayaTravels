import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, BookOpen, CheckCircle2, Instagram, Mail, MapPin, TrainFront } from "lucide-react";
import { AGENCY, buildMailtoHref } from "@/data/agency";
import {
  MACONDO_EXPERIENCE_PILLARS,
  MACONDO_ROUTE_STOPS,
} from "@/data/macondoRoute";
import instagramData from "@/data/instagram.json";
import { MacondoRouteExplorer } from "@/components/MacondoRouteExplorer";
import { PhotoLightbox } from "@/components/PhotoLightbox";
import { ReelViewer, type InstagramItem } from "@/components/ReelViewer";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { MacondoAudioPlayer } from "@/components/MacondoAudioPlayer";

export const metadata: Metadata = {
  title: "Ruta Macondo · Santa Marta, Ciénaga, Zona Bananera y Aracataca",
  description:
    "Paquete cultural y literario de Maya Travels S.A.S.: viaja desde Santa Marta hasta Aracataca pasando por Ciénaga y la Zona Bananera tras las huellas de Cien años de soledad.",
};

const MACONDO_FULL_GALLERY = [
  {
    src: "/media/macondo/estacion-tren-aracataca.jpg",
    alt: "Estación del Ferrocarril de Aracataca junto a las vías",
    caption: "Estación del Ferrocarril · Aracataca",
  },
  {
    src: "/media/macondo/bienvenidos-macondo.jpg",
    alt: "Cartel de Bienvenidos a Macondo, tierra de Cien Años de Soledad",
    caption: "Bienvenidos a Macondo",
  },
  {
    src: "/media/macondo/canoa-manglar-horizontal.jpg",
    alt: "Canoa tradicional entre los manglares de Ciénaga",
    caption: "Navegación en canoa por el manglar",
  },
  {
    src: "/media/macondo/hacienda-sevilla-1.jpg",
    alt: "Hacienda histórica de Prado Sevilla en Zona Bananera",
    caption: "Casonas de Prado Sevilla · Zona Bananera",
  },
  {
    src: "/media/macondo/casa-amarilla-sevilla.jpg",
    alt: "Casa amarilla con techo rojo en la Zona Bananera",
    caption: "Arquitectura antillana de la época bananera",
  },
  {
    src: "/media/macondo/emblema-ufo-piedra.jpg",
    alt: "Emblema en piedra de la United Fruit Company en Prado Sevilla",
    caption: "Huella histórica de la United Fruit Company",
  },
  {
    src: "/media/macondo/ceiba-gigante-sevilla.jpg",
    alt: "Ceiba centenaria de raíces aéreas",
    caption: "Ceiba centenaria en la Zona Bananera",
  },
  {
    src: "/media/macondo/casa-museo-lectura.jpg",
    alt: "Sala de lectura con mariposas amarillas en la Casa Museo Gabriel García Márquez",
    caption: "Casa Museo Gabriel García Márquez",
  },
  {
    src: "/media/macondo/casa-museo-habitacion.jpg",
    alt: "Habitación histórica con baldosas azules y blancas",
    caption: "Baldosas tradicionales en la Casa Museo",
  },
  {
    src: "/media/macondo/casa-telegrafista-guia.jpg",
    alt: "Guía local explicando la historia de la Casa del Telegrafista",
    caption: "Casa del Telegrafista con guía local",
  },
  {
    src: "/media/macondo/retrato-gabo-mariposas.jpg",
    alt: "Óleo de Gabriel García Márquez con mariposas amarillas",
    caption: "Mariposas amarillas y arte local en Aracataca",
  },
  {
    src: "/media/macondo/gastronomia-caribe.jpg",
    alt: "Almuerzo tradicional caribeño con arroz de coco y yuca",
    caption: "Gastronomía caribeña del recorrido",
  },
];

export default function RutaMacondoPage() {
  const macondoReels = (instagramData as InstagramItem[]).filter(
    (item) => item.type === "reel"
  );

  const quoteMessage =
    "Hola Maya Travels, quiero cotizar el paquete Ruta Macondo (Santa Marta, Ciénaga, Zona Bananera y Aracataca).";

  return (
    <>
      <MacondoAudioPlayer />
      {/* 1. Hero Caribe & Ferroviario sobre azul profundo del logo */}
      <section className="bg-[#072F5F] text-[#FAF4EA] border-b border-[#C68B2C]/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6 hero-reveal">
              <div className="inline-flex items-center gap-2 font-mono-data text-xs px-3 py-1.5 rounded-full bg-[#0B4D94] text-[#DFAC4A] border border-[#DFAC4A]/40">
                <TrainFront className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Santa Marta → Ciénaga → Zona Bananera → Aracataca</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-[-0.025em] text-[#FAF4EA] leading-[1.08]">
                La Ruta Macondo: tras las huellas de{" "}
                <em className="italic text-[#DFAC4A] font-semibold">
                  Cien años de soledad
                </em>
              </h1>

              <p className="text-lg text-[#FAF4EA]/85 leading-relaxed max-w-[58ch]">
                Un viaje guiado por la geografía real que Gabriel García Márquez convirtió en mito universal. Cruzamos el corredor caribeño desde Santa Marta, navegamos manglares en Ciénaga, caminamos las casonas de la Zona Bananera y entramos a Aracataca por la antigua estación del tren.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <WhatsAppCTA
                  label="Cotizar Ruta Macondo"
                  message={quoteMessage}
                  variant="gold"
                  className="min-h-[46px] px-6"
                />
                <a
                  href="#mapa-ferroviario"
                  className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-full border border-[#FAF4EA]/30 text-[#FAF4EA] hover:border-[#DFAC4A] hover:text-[#DFAC4A] text-[15px] font-medium transition-colors"
                >
                  <span>Explorar las 4 estaciones</span>
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-12 gap-3.5 items-stretch">
              <div className="col-span-7 overflow-hidden rounded-2xl border border-[#DFAC4A]/40 bg-[#052348]">
                <img
                  src="/media/macondo/estacion-tren-aracataca.jpg"
                  alt="Estación del Ferrocarril de Aracataca bajo nubes caribeñas"
                  className="w-full h-full min-h-[280px] object-cover"
                />
              </div>
              <div className="col-span-5 flex flex-col gap-3.5">
                <div className="flex-1 overflow-hidden rounded-2xl border border-[#DFAC4A]/40 bg-[#052348]">
                  <img
                    src="/media/macondo/bienvenidos-macondo.jpg"
                    alt="Cartel Bienvenidos a Macondo en Aracataca"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 overflow-hidden rounded-2xl border border-[#DFAC4A]/40 bg-[#052348]">
                  <img
                    src="/media/macondo/pintura-tren-amarillo.jpg"
                    alt="Pintura del tren amarillo y mariposas de Macondo"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Mapa ferroviario interactivo */}
      <section
        id="mapa-ferroviario"
        className="bg-[#072F5F] text-[#FAF4EA] border-b border-[#C68B2C]/40 pb-16"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
          <MacondoRouteExplorer stops={MACONDO_ROUTE_STOPS} />
        </div>
      </section>

      {/* 3. Crónica paso a paso sobre arena cálida */}
      <section className="bg-[#FAF4EA] border-b border-[#DEC6A0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20 space-y-12">
          <div className="max-w-3xl space-y-3">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#072F5F]">
              Las cuatro paradas del viaje, paso a paso
            </h2>
            <p className="text-[#3D526B] text-base leading-relaxed">
              Cada tramo tiene su propio ritmo: del mar y los caminos con flamboyanes hasta las bóvedas verdes de manglar, las casas de madera de la compañía bananera y el universo literario de Aracataca.
            </p>
          </div>

          <div className="divide-y divide-[#DEC6A0] border-y border-[#DEC6A0]">
            {MACONDO_ROUTE_STOPS.map((stop) => (
              <article
                key={stop.id}
                id={stop.id}
                className="py-10 scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-5 overflow-hidden rounded-2xl border border-[#DEC6A0] bg-[#072F5F]">
                  <img
                    src={stop.heroPhoto}
                    alt={stop.heroAlt}
                    className="w-full aspect-[4/3] object-cover"
                  />
                </div>

                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono-data text-[#7D500A]">
                    <span className="px-2.5 py-1 rounded-full bg-[#F2E2C7] border border-[#DEC6A0] text-[#072F5F] font-semibold">
                      {stop.km}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                      {stop.name}
                    </span>
                    <span>·</span>
                    <span>{stop.region}</span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#072F5F] leading-snug">
                    {stop.headline}
                  </h3>

                  <p className="text-[#0F223A] text-[16px] leading-relaxed">
                    {stop.summary}
                  </p>

                  <p className="text-sm italic text-[#3D526B] border-l-2 border-[#C68B2C] pl-4 py-0.5 flex items-start gap-2">
                    <BookOpen className="w-4 h-4 text-[#C68B2C] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{stop.literaryEcho}</span>
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    {stop.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-[#0F223A]"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#0B4D94] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Galería fotográfica y clips reales de la Ruta Macondo */}
      <section className="bg-[#F2E2C7] border-b border-[#DEC6A0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20 space-y-12">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#072F5F]">
              Postales reales del recorrido
            </h2>
            <p className="text-[#3D526B]">
              Fotografías capturadas en nuestras salidas por Ciénaga, Prado Sevilla y Aracataca. Haz clic en cualquier imagen para verla en detalle.
            </p>
          </div>

          <PhotoLightbox photos={MACONDO_FULL_GALLERY} />

          <div className="pt-4 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl font-bold text-[#072F5F]">
                  Videos en ruta · {AGENCY.instagramHandle}
                </h3>
                <p className="text-sm text-[#3D526B] mt-1">
                  Así se escucha y se vive cada parada en compañía de nuestros guías.
                </p>
              </div>
              <a
                href={AGENCY.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#072F5F] text-[#FAF4EA] hover:bg-[#0B4D94] text-sm font-medium transition-colors self-start sm:self-auto"
              >
                <Instagram className="w-4 h-4 text-[#DFAC4A]" aria-hidden="true" />
                <span>Ver más en Instagram</span>
              </a>
            </div>

            <ReelViewer items={macondoReels} />
          </div>
        </div>
      </section>

      {/* 5. Pilares del paquete & Cierre de cotización */}
      <section className="bg-[#072F5F] text-[#FAF4EA]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#FAF4EA] leading-tight">
                ¿Listo para vivir la Ruta Macondo con Maya Travels?
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                {MACONDO_EXPERIENCE_PILLARS.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="border-t border-[#DFAC4A]/40 pt-4 space-y-1.5"
                  >
                    <h3 className="font-display text-lg font-semibold text-[#DFAC4A]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#FAF4EA]/80 leading-relaxed">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-[#052348] border border-[#DFAC4A]/40 p-6 sm:p-8 space-y-5">
              <h3 className="font-display text-2xl font-bold text-[#FAF4EA]">
                Solicita fechas y tarifa para tu grupo
              </h3>
              <p className="text-sm text-[#FAF4EA]/80 leading-relaxed">
                Atendemos viajeros individuales, parejas, familias y grupos culturales desde Santa Marta. Escríbenos con tu fecha tentativa y número de personas.
              </p>

              <div className="space-y-3">
                <WhatsAppCTA
                  label="Cotizar Ruta Macondo"
                  message={quoteMessage}
                  variant="gold"
                  className="w-full"
                />
                <a
                  href={buildMailtoHref(
                    "Cotización Ruta Macondo — Maya Travels",
                    quoteMessage
                  )}
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full border border-[#FAF4EA]/30 text-[#FAF4EA] hover:border-[#DFAC4A] hover:text-[#DFAC4A] text-sm font-medium transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Cotizar por correo ({AGENCY.email})</span>
                </a>
                <Link
                  href="/bitacora/ruta-macondo-santa-marta-aracataca"
                  className="block text-center text-sm text-[#DFAC4A] hover:underline pt-1"
                >
                  Leer la crónica completa en la bitácora
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
