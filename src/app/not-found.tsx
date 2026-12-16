import Link from "next/link";
import { ArrowLeft, TrainFront } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-[#FAF4EA] min-h-[65vh] flex items-center">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-6">
        <p className="font-mono-data text-xs text-[#7D500A]">404 · Ruta no encontrada</p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#072F5F] leading-tight">
          Esta estación no aparece en el mapa
        </h1>
        <p className="text-lg text-[#3D526B] leading-relaxed">
          Puede que el enlace haya cambiado o que el viaje aún no se haya publicado en nuestra bitácora. Regresa al inicio o explora la Ruta Macondo.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#0B4D94] text-[#FAF4EA] hover:bg-[#072F5F] text-sm font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Volver al inicio</span>
          </Link>
          <Link
            href="/ruta-macondo"
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#DFAC4A] text-[#072F5F] hover:bg-[#C68B2C] text-sm font-semibold transition-colors"
          >
            <TrainFront className="w-4 h-4" aria-hidden="true" />
            <span>Ver Ruta Macondo</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
