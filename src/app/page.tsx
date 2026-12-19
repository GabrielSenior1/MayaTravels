import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Instagram,
  MapPin,
  MessageCircle,
  ShieldCheck,
  TrainFront,
} from "lucide-react";
import { AGENCY, buildWhatsAppHref } from "@/data/agency";
import { MACONDO_ROUTE_STOPS } from "@/data/macondoRoute";
import tripsData from "@/data/trips.json";
import instagramData from "@/data/instagram.json";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { ReelViewer, type InstagramItem } from "@/components/ReelViewer";

export default function HomePage() {
  const trips = tripsData;
  const igItems = instagramData as InstagramItem[];
  const featuredTrip = trips[0];
  const otherTrips = trips.slice(1);

  return (
    <>
      {/* 1. Apertura editorial luminosa sobre papel arena */}
      <section className="border-b border-[#DEC6A0] bg-[#FAF4EA]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6 hero-reveal">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.025em] text-[#072F5F] leading-[1.08]">
                Viajes guiados desde Santa Marta por la magia del Caribe
              </h1>

              <p className="text-lg text-[#3D526B] leading-relaxed max-w-[60ch]">
                Somos <strong className="font-semibold text-[#0F223A]">{AGENCY.name}</strong>, agencia de viajes en Santa Marta. Te llevamos a vivir la <strong className="font-semibold text-[#0F223A]">Ruta Macondo</strong> desde Santa Marta hasta Aracataca —pasando por Ciénaga y la Zona Bananera (Prado Sevilla)— con atención directa y personalizada por WhatsApp.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/ruta-macondo"
                  className="inline-flex items-center justify-center gap-2.5 min-h-[46px] px-6 py-3 rounded-full bg-[#DFAC4A] text-[#072F5F] hover:bg-[#C68B2C] border border-[#C68B2C] font-semibold text-[15px] transition-colors"
                >
                  <TrainFront className="w-4 h-4" aria-hidden="true" />
                  <span>Explorar Ruta Macondo</span>
                </Link>

                <WhatsAppCTA
                  label="Cotizar"
                  variant="cobalt"
                  className="min-h-[46px] px-6"
                />
              </div>

              <div className="pt-4 border-t border-[#DEC6A0] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono-data text-[#3D526B]">
                <span className="inline-flex items-center gap-1.5 text-[#072F5F]">
                  <ShieldCheck className="w-4 h-4 text-[#C68B2C]" aria-hidden="true" />
                  NIT {AGENCY.nit} · RNT {AGENCY.rnt}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#0B4D94]" aria-hidden="true" />
                  Santa Marta, Magdalena
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="relative rounded-2xl overflow-hidden border border-[#DEC6A0] bg-[#072F5F] shadow-lg">
                <img
                  src="/media/macondo/templete-cienaga.jpg"
                  alt="Templete histórico de Ciénaga al atardecer en el recorrido de la Ruta Macondo"
                  className="w-full aspect-[4/3] object-cover"
                />
                <figcaption className="px-5 py-3.5 bg-[#072F5F] text-[#FAF4EA] flex flex-wrap items-center justify-between gap-2 text-sm border-t border-[#DFAC4A]/30">
                  <span>Templete de Ciénaga · Ruta Macondo</span>
                  <span className="font-mono-data text-xs text-[#DFAC4A]">
                    Ciénaga, Magdalena
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Franja de invitación a la Ruta Macondo */}
      <section className="bg-[#072F5F] text-[#FAF4EA] border-b border-[#C68B2C]/35">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-18">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#FAF4EA] leading-tight">
                Nuestro recorrido estrella: la Ruta Macondo
              </h2>
              <p className="text-[#FAF4EA]/85 text-base leading-relaxed">
                Un viaje cultural e histórico inspirado en <em>Cien años de soledad</em>. Salimos desde Santa Marta atravesando Ciénaga y la Zona Bananera (Prado Sevilla y la Vereda Macondo en Guacamayal) hasta llegar a Aracataca.
              </p>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <img
                  src="/media/macondo/estacion-aracataca.jpg"
                  alt="Estación del Tren de Aracataca"
                  className="w-full aspect-[4/3] object-cover rounded-xl border border-[#DFAC4A]/35"
                />
                <img
                  src="/media/macondo/bienvenidos-macondo.jpg"
                  alt="Letrero de Bienvenidos a Macondo en la Vereda Macondo, Guacamayal"
                  className="w-full aspect-[4/3] object-cover rounded-xl border border-[#DFAC4A]/35"
                />
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  href="/ruta-macondo"
                  className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-[#DFAC4A] text-[#072F5F] hover:bg-[#C68B2C] font-semibold text-[15px] transition-colors"
                >
                  <span>Explorar itinerario completo</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ol className="divide-y divide-[#FAF4EA]/15 border-y border-[#FAF4EA]/15">
                {MACONDO_ROUTE_STOPS.map((stop) => (
                  <li key={stop.id} className="py-5 first:pt-4 last:pb-4">
                    <Link
                      href={`/ruta-macondo#${stop.id}`}
                      className="group grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-5 items-center"
                    >
                      <div className="sm:col-span-3 flex items-center gap-2.5">
                        <span className="font-mono-data text-xs px-2.5 py-1 rounded-full bg-[#0B4D94] text-[#DFAC4A] border border-[#DFAC4A]/40">
                          {stop.km}
                        </span>
                      </div>
                      <div className="sm:col-span-8">
                        <h3 className="font-display text-xl font-semibold text-[#FAF4EA] group-hover:text-[#DFAC4A] transition-colors">
                          {stop.name}
                        </h3>
                        <p className="text-sm text-[#FAF4EA]/75 mt-0.5 line-clamp-2">
                          {stop.headline}
                        </p>
                      </div>
                      <div className="sm:col-span-1 flex sm:justify-end">
                        <ArrowRight
                          className="w-4 h-4 text-[#DFAC4A] transition-transform group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </div>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Quiénes somos · Identidad Maya Travels */}
      <section className="bg-[#F2E2C7] border-b border-[#DEC6A0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-18">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
            <div className="md:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-[#DEC6A0] bg-[#FAF4EA] p-6 shadow-sm">
                <img
                  src="/images/logo-full.png"
                  alt="Logo oficial de Maya Travels S.A.S. Agencia de Viajes — NIT 902107722, RNT 3017352"
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>

            <div className="md:col-span-7 space-y-5">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#072F5F] leading-tight">
                {AGENCY.name} · Tu agencia de viajes en Santa Marta
              </h2>
              <p className="text-[16px] text-[#0F223A] leading-relaxed max-w-[62ch]">
                Somos una agencia formalmente constituida en Santa Marta con Registro Nacional de Turismo vigente. Acompañamos a viajeros, parejas, familias y grupos con salidas guiadas locales y atención directa por WhatsApp para cotizar fechas y planes a la medida.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#DEC6A0]">
                <div>
                  <p className="font-mono-data text-xs text-[#7D500A]">
                    Registro oficial
                  </p>
                  <p className="text-[15px] font-medium text-[#072F5F] mt-1">
                    NIT {AGENCY.nit} · RNT {AGENCY.rnt}
                  </p>
                </div>
                <div>
                  <p className="font-mono-data text-xs text-[#7D500A]">
                    Contacto directo
                  </p>
                  <div className="flex flex-col gap-1.5 mt-1">
                    <a
                      href={buildWhatsAppHref()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[#0B4D94] editorial-link w-fit"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>WhatsApp {AGENCY.whatsappDisplay}</span>
                    </a>
                    <a
                      href={AGENCY.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[#0B4D94] editorial-link w-fit"
                    >
                      <Instagram className="w-4 h-4" aria-hidden="true" />
                      <span>Instagram {AGENCY.instagramHandle}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Bitácora de Viajes + Integración @mayatravels4 */}
      <section className="bg-[#FAF4EA] border-b border-[#DEC6A0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#DEC6A0] pb-6">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#072F5F] leading-tight">
                Bitácora de viajes y salidas recientes
              </h2>
              <p className="text-[#3D526B] mt-2 max-w-[60ch]">
                Crónicas reales de nuestros recorridos junto a los videos y postales que compartimos en Instagram{" "}
                <a
                  href={AGENCY.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0B4D94] font-medium editorial-link"
                >
                  {AGENCY.instagramHandle}
                </a>
                .
              </p>
            </div>
            <Link
              href="/bitacora"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full border border-[#0B4D94] text-[#0B4D94] hover:bg-[#0B4D94] hover:text-[#FAF4EA] text-sm font-medium transition-colors self-start md:self-auto"
            >
              <Compass className="w-4 h-4" aria-hidden="true" />
              <span>Ver toda la bitácora</span>
            </Link>
          </div>

          {/* Crónica principal + lista editorial */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <article className="lg:col-span-7 group">
              <Link href={`/bitacora/${featuredTrip.slug}`} className="block space-y-4">
                <div className="overflow-hidden rounded-2xl border border-[#DEC6A0] bg-[#072F5F]">
                  <img
                    src={featuredTrip.coverImage}
                    alt={featuredTrip.coverAlt}
                    className="w-full aspect-[16/10] object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono-data text-[#7D500A]">
                    <span>{featuredTrip.dateLabel}</span>
                    <span>·</span>
                    <span>{featuredTrip.readTime}</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#072F5F] group-hover:text-[#0B4D94] transition-colors leading-snug">
                    {featuredTrip.title}
                  </h3>
                  <p className="text-[#3D526B] leading-relaxed">
                    {featuredTrip.excerpt}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B4D94] pt-1">
                    <span>Leer crónica completa</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </article>

            <div className="lg:col-span-5 divide-y divide-[#DEC6A0] border-y border-[#DEC6A0]">
              {otherTrips.map((trip) => (
                <article key={trip.slug} className="py-5 first:pt-2">
                  <Link
                    href={`/bitacora/${trip.slug}`}
                    className="group grid grid-cols-12 gap-4 items-center"
                  >
                    <div className="col-span-4 overflow-hidden rounded-xl border border-[#DEC6A0]">
                      <img
                        src={trip.coverImage}
                        alt={trip.coverAlt}
                        className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="col-span-8 space-y-1.5">
                      <p className="font-mono-data text-[11px] text-[#7D500A]">
                        {trip.category}
                      </p>
                      <h3 className="font-display text-lg font-semibold text-[#072F5F] group-hover:text-[#0B4D94] leading-snug transition-colors">
                        {trip.title}
                      </h3>
                      <p className="text-xs text-[#3D526B] line-clamp-2">
                        {trip.excerpt}
                      </p>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </div>

          {/* Reels y momentos desde Instagram */}
          <div className="pt-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl font-bold text-[#072F5F]">
                  Momentos en video · {AGENCY.instagramHandle}
                </h3>
                <p className="text-sm text-[#3D526B] mt-1">
                  Clips reales grabados en ruta. Haz clic en cualquiera para reproducirlo con audio o visitar nuestro Instagram.
                </p>
              </div>
              <a
                href={AGENCY.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#072F5F] text-[#FAF4EA] hover:bg-[#0B4D94] text-sm font-medium transition-colors self-start sm:self-auto"
              >
                <Instagram className="w-4 h-4 text-[#DFAC4A]" aria-hidden="true" />
                <span>Seguir a {AGENCY.instagramHandle}</span>
              </a>
            </div>

            <ReelViewer items={igItems} />
          </div>
        </div>
      </section>
    </>
  );
}
