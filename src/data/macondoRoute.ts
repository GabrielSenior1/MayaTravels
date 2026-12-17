export interface RouteStop {
  id: string;
  km: string;
  order: number;
  name: string;
  region: string;
  headline: string;
  summary: string;
  literaryEcho: string;
  highlights: string[];
  heroPhoto: string;
  heroAlt: string;
  gallery: {
    src: string;
    alt: string;
    caption: string;
  }[];
  reelSlug?: string;
}

export const MACONDO_ROUTE_STOPS: RouteStop[] = [
  {
    id: "santa-marta",
    km: "KM 00",
    order: 1,
    name: "Santa Marta",
    region: "Punto de partida en el Caribe",
    headline: "Salida desde Santa Marta rumbo a la ruta literaria",
    summary:
      "Iniciamos el recorrido desde Santa Marta por la troncal del Caribe entre caminos tropicales y flamboyanes encendidos, abriendo el camino hacia los municipios y corregimientos que marcaron la historia de Gabriel García Márquez.",
    literaryEcho:
      "El punto de partida frente al mar Caribe antes de internarse en la memoria ferroviaria y bananera del Magdalena.",
    highlights: [
      "Salida organizada desde Santa Marta con acompañamiento local",
      "Introducción histórica y literaria durante el trayecto",
      "Paradas escénicas entre flamboyanes y paisajes del Caribe",
    ],
    heroPhoto: "/media/macondo/flamboyan-caribe.jpg",
    heroAlt: "Árbol de flamboyán rojo en flor saliendo desde Santa Marta",
    gallery: [
      {
        src: "/media/macondo/flamboyan-caribe.jpg",
        alt: "Flamboyán caribeño en flor junto al camino",
        caption: "Camino desde Santa Marta",
      },
      {
        src: "/media/macondo/atardecer-palmas.jpg",
        alt: "Silueta de palmas reales al atardecer",
        caption: "Atardecer entre palmas en el recorrido",
      },
    ],
  },
  {
    id: "cienaga-pueblo-viejo",
    km: "KM 35",
    order: 2,
    name: "Ciénaga y Pueblo Viejo",
    region: "Historia republicana y memoria bananera",
    headline: "El Templete, la arquitectura histórica y el Monumento a la Masacre de las Bananeras",
    summary:
      "En nuestro paso por Ciénaga y Pueblo Viejo visitamos el emblemático Templete de Ciénaga, casonas republicanas como la histórica Logia Unión Fraternal, la iglesia tradicional y el Monumento a la Masacre de las Bananeras, conectando los hechos reales del Magdalena Grande con los pasajes de Cien años de soledad.",
    literaryEcho:
      "Ciénaga y Pueblo Viejo conservan la memoria histórica de la bonanza bananera y las calles que inspiraron la historia del Caribe colombiano.",
    highlights: [
      "Templete de Ciénaga y centro histórico republicano",
      "Monumento a la Masacre de las Bananeras",
      "Recorrido cultural por Ciénaga y Pueblo Viejo",
    ],
    heroPhoto: "/media/macondo/templete-cienaga.jpg",
    heroAlt: "Templete neoclásico de Ciénaga al atardecer junto al templo colonial",
    gallery: [
      {
        src: "/media/macondo/templete-cienaga.jpg",
        alt: "Templete de Ciénaga al atardecer",
        caption: "Templete de Ciénaga (Ciénaga y Pueblo Viejo)",
      },
      {
        src: "/media/macondo/cienaga-logia.jpg",
        alt: "Edificio histórico amarillo en Ciénaga, Magdalena",
        caption: "Arquitectura republicana en Ciénaga",
      },
      {
        src: "/media/macondo/monumento-bananeras.jpg",
        alt: "Monumento a la Masacre de las Bananeras en Ciénaga",
        caption: "Monumento a la Masacre de las Bananeras",
      },
    ],
  },
  {
    id: "zona-bananera",
    km: "KM 64",
    order: 3,
    name: "Zona Bananera (Prado Sevilla)",
    region: "Prado Sevilla y Vereda Macondo en Guacamayal",
    headline: "Estación de Sevilla, casonas bananeras y la Vereda Macondo en Guacamayal",
    summary:
      "En la Zona Bananera (Prado Sevilla) recorremos las antiguas haciendas de madera de la época bananera, la Estación del Ferrocarril de Sevilla, el emblema en piedra de la United Fruit Company y ceibas centenarias. En esta etapa también pasamos por el corregimiento de Guacamayal, hogar de la Vereda Macondo cuyo cartel da la bienvenida al territorio que dio nombre al pueblo literario.",
    literaryEcho:
      "En la Zona Bananera (Prado Sevilla y Vereda Macondo en Guacamayal), el nombre 'Macondo' aparece inscrito en la tierra real del banano.",
    highlights: [
      "Cartel de Bienvenidos a Macondo en la Vereda Macondo, corregimiento de Guacamayal",
      "Estación del Ferrocarril de Sevilla y casonas de Prado Sevilla",
      "Emblema histórico UFC en piedra, plantaciones de banano y ceiba centenaria",
    ],
    heroPhoto: "/media/macondo/estacion-sevilla.jpg",
    heroAlt: "Estación del Ferrocarril de Sevilla y vías del tren en Zona Bananera (Prado Sevilla)",
    gallery: [
      {
        src: "/media/macondo/bienvenidos-macondo.jpg",
        alt: "Letrero de Bienvenidos a Macondo en la Vereda Macondo, Guacamayal",
        caption: "Vereda Macondo, corregimiento de Guacamayal (Zona Bananera)",
      },
      {
        src: "/media/macondo/estacion-sevilla.jpg",
        alt: "Estación del Ferrocarril de Sevilla en Prado Sevilla",
        caption: "Estación del Ferrocarril de Sevilla · Zona Bananera (Prado Sevilla)",
      },
      {
        src: "/media/macondo/hacienda-sevilla-1.jpg",
        alt: "Hacienda histórica en Prado Sevilla, Zona Bananera",
        caption: "Hacienda histórica en Zona Bananera (Prado Sevilla)",
      },
      {
        src: "/media/macondo/casa-amarilla-sevilla.jpg",
        alt: "Casa amarilla tradicional de Prado Sevilla",
        caption: "Casona amarilla de Prado Sevilla (Zona Bananera)",
      },
      {
        src: "/media/macondo/emblema-ufo-piedra.jpg",
        alt: "Emblema en piedra de la United Fruit Company en Prado Sevilla",
        caption: "Emblema histórico UFC en Zona Bananera (Prado Sevilla)",
      },
      {
        src: "/media/macondo/ceiba-gigante-sevilla.jpg",
        alt: "Ceiba gigante en Prado Sevilla",
        caption: "Ceiba centenaria en Zona Bananera (Prado Sevilla)",
      },
    ],
    reelSlug: "reel-ceiba-sevilla",
  },
  {
    id: "aracataca",
    km: "KM 88",
    order: 4,
    name: "Aracataca",
    region: "Cuna de Gabriel García Márquez",
    headline: "Estación de Aracataca, Casa Museo Gabo y Casa del Telegrafista",
    summary:
      "Al llegar a Aracataca cruzamos el puente férreo sobre el río Aracataca y visitamos la Estación del Tren de Aracataca. Distinguimos claramente los dos espacios esenciales de la vida del escritor: la Casa Museo Gabriel García Márquez (su casa natal, con el comedor literario, los cuartos históricos, los guineos y los pescaditos de caramelo) y la Casa del Telegrafista (oficina donde trabajó su padre, con el telégrafo, baldosas azules y pinturas del tren amarillo), además de la Iglesia San José, el Parque Lineal, el tradicional carnero guisado y los artesanos locales.",
    literaryEcho:
      "«Muchos años después, frente al pelotón de fusilamiento, el coronel Aureliano Buendía había de recordar aquella tarde remota en que su padre lo llevó a conocer el hielo.»",
    highlights: [
      "Estación del Tren de Aracataca y puente férreo sobre el río Aracataca",
      "Casa Museo Gabriel García Márquez (casa natal: pescaditos, comedor y habitaciones)",
      "Casa del Telegrafista (donde trabajó el padre de Gabo) con guía caracterizado",
      "Iglesia San José (donde fue bautizado Gabo), Parque Lineal, artesanos y carnero guisado",
    ],
    heroPhoto: "/media/macondo/estacion-aracataca.jpg",
    heroAlt: "Estación del Tren de Aracataca con fachada amarilla y turquesa",
    gallery: [
      {
        src: "/media/macondo/estacion-aracataca.jpg",
        alt: "Estación del Tren de Aracataca",
        caption: "Estación del Tren de Aracataca",
      },
      {
        src: "/media/macondo/casa-museo-habitacion.jpg",
        alt: "Habitación en la Casa Museo Gabriel García Márquez en Aracataca",
        caption: "Casa Museo Gabriel García Márquez · Habitación histórica (Aracataca)",
      },
      {
        src: "/media/macondo/casa-museo-comedor.jpg",
        alt: "Comedor literario en la Casa Museo Gabriel García Márquez",
        caption: "Casa Museo Gabriel García Márquez · Comedor literario (Aracataca)",
      },
      {
        src: "/media/macondo/casa-museo-pescaditos.jpg",
        alt: "Pescaditos de caramelo en la Casa Museo Gabriel García Márquez",
        caption: "Casa Museo Gabriel García Márquez · Pescaditos de caramelo (Aracataca)",
      },
      {
        src: "/media/macondo/casa-museo-guineos.jpg",
        alt: "Racimo de guineos en la Casa Museo Gabriel García Márquez",
        caption: "Casa Museo Gabriel García Márquez · Muestra de guineos (Aracataca)",
      },
      {
        src: "/media/macondo/casa-telegrafista-sala.jpg",
        alt: "Sala con telégrafo y máquina de escribir en la Casa del Telegrafista, donde trabajó el padre de Gabo",
        caption: "Casa del Telegrafista · Donde trabajó el padre de Gabo (Aracataca)",
      },
      {
        src: "/media/macondo/casa-telegrafista-guia.jpg",
        alt: "Guía en la Casa del Telegrafista en Aracataca",
        caption: "Casa del Telegrafista · Recorrido guiado (Aracataca)",
      },
    ],
    reelSlug: "reel-aracataca-estacion",
  },
];

export const MACONDO_EXPERIENCE_PILLARS = [
  {
    title: "Ruta completa desde Santa Marta",
    detail: "Recorrido guiado pasando por Ciénaga y Pueblo Viejo, Zona Bananera (Prado Sevilla y Vereda Macondo en Guacamayal) hasta Aracataca.",
  },
  {
    title: "Guianza cultural y literaria",
    detail: "Diferenciamos cada lugar histórico: Casa Museo Gabriel García Márquez, Casa del Telegrafista, Iglesia San José y patrimonio bananero.",
  },
  {
    title: "Gastronomía y artesanos locales",
    detail: "Paradas para disfrutar la cocina típica como el carnero guisado y apoyar el trabajo de los artesanos de Aracataca.",
  },
  {
    title: "Cotización directa por WhatsApp",
    detail: "Sin tarifas rígidas ni intermediarios: toda cotización, disponibilidad de fechas y reserva se gestiona directamente por WhatsApp.",
  },
];
