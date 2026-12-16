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
    headline: "Donde comienza el viaje entre el mar y la Sierra",
    summary:
      "Partimos desde Santa Marta por la troncal del Caribe y sus caminos rurales bajo cielos despejados y flamboyanes encendidos, dejando atrás la bahía para internarnos en la geografía viva que inspiró la obra de Gabriel García Márquez.",
    literaryEcho:
      "Antes de las cien páginas de lluvia y polvo, está el puerto caribeño y la carretera que abre paso hacia el realismo mágico.",
    highlights: [
      "Salida guiada desde Santa Marta con acompañamiento local",
      "Contexto histórico y literario del Caribe colombiano durante el trayecto",
      "Paradas escénicas entre flamboyanes y paisajes tropicales",
    ],
    heroPhoto: "/media/macondo/flamboyan-caribe.jpg",
    heroAlt: "Árbol de flamboyán rojo encendido en el camino saliendo de Santa Marta",
    gallery: [
      {
        src: "/media/macondo/flamboyan-caribe.jpg",
        alt: "Flamboyán caribeño en flor junto al camino",
        caption: "Color Caribe en la ruta desde Santa Marta",
      },
      {
        src: "/media/macondo/atardecer-palmas.jpg",
        alt: "Silueta de palmas reales y flores blancas al atardecer",
        caption: "Luz dorada entre palmas al caer la tarde",
      },
    ],
  },
  {
    id: "cienaga",
    km: "KM 35",
    order: 2,
    name: "Ciénaga",
    region: "Capital del realismo mágico y manglares",
    headline: "Entre arquitectura republicana, leyendas y canales de manglar",
    summary:
      "Ciénaga conserva la memoria de la bonanza bananera en sus casonas históricas, capillas e historias populares como la del Caimán Cienaguero. También es puerta a los espejos de agua y túneles naturales de manglar donde la canoa avanza en silencio entre raíces y aves.",
    literaryEcho:
      "Escenario clave de la memoria bananera y las crónicas del Magdalena Grande que nutrieron la memoria de Macondo.",
    highlights: [
      "Navegación en canoa tradicional por túneles de manglar y ciénagas",
      "Recorrido por fachadas republicanas, templos y plazas históricas",
      "Relatos sobre la tradición oral del Caimán y la historia ferroviaria",
    ],
    heroPhoto: "/media/macondo/canoa-manglar-horizontal.jpg",
    heroAlt: "Canoa de madera navegando entre manglares verdes hacia aguas abiertas en Ciénaga",
    gallery: [
      {
        src: "/media/macondo/canoa-manglar-horizontal.jpg",
        alt: "Vista desde la proa de una canoa entre manglares",
        caption: "Travesía en canoa por el corredor de manglar",
      },
      {
        src: "/media/macondo/cienaga-fachada-historica.jpg",
        alt: "Fachada histórica republicana en Ciénaga",
        caption: "Arquitectura de época en el centro histórico de Ciénaga",
      },
      {
        src: "/media/macondo/cienaga-capilla-noche.jpg",
        alt: "Capilla colonial iluminada en azul y blanco durante la noche",
        caption: "Capilla tradicional al caer la noche",
      },
    ],
    reelSlug: "reel-manglar",
  },
  {
    id: "zona-bananera",
    km: "KM 64",
    order: 3,
    name: "Zona Bananera y Prado Sevilla",
    region: "Plantaciones y huella histórica de la United Fruit",
    headline: "Las casas de madera, los cultivos y la sombra de las ceibas",
    summary:
      "Al entrar en la Zona Bananera —con parada especial en Prado Sevilla— los racimos verdes de banano se mezclan con antiguas casas de arquitectura antillana y estadounidense, jardines amplios, el emblema en piedra de la antigua compañía bananera (UFC) y ceibas gigantes de raíces aéreas.",
    literaryEcho:
      "Aquí el paisaje revela sin filtros el paso de la compañía bananera que transformó para siempre la vida de los Buendía.",
    highlights: [
      "Caminata entre cultivos de banano de la región",
      "Visita a las casonas históricas y jardines de Prado Sevilla",
      "Emblema en piedra de la época bananera y ceiba centenaria",
    ],
    heroPhoto: "/media/macondo/hacienda-sevilla-1.jpg",
    heroAlt: "Antigua hacienda blanca con prados verdes en Prado Sevilla, Zona Bananera",
    gallery: [
      {
        src: "/media/macondo/hacienda-sevilla-1.jpg",
        alt: "Hacienda histórica en Prado Sevilla rodeada de árboles",
        caption: "Prados y casonas históricas de Prado Sevilla",
      },
      {
        src: "/media/macondo/casa-amarilla-sevilla.jpg",
        alt: "Casa amarilla de madera y techo rojo entre palmas reales",
        caption: "Arquitectura tradicional de la Zona Bananera",
      },
      {
        src: "/media/macondo/emblema-ufo-piedra.jpg",
        alt: "Emblema histórico en piedra de la United Fruit Company en Prado Sevilla",
        caption: "Vestigio histórico de la United Fruit Company (UFC)",
      },
      {
        src: "/media/macondo/ceiba-gigante-sevilla.jpg",
        alt: "Ceiba gigante con raíces aéreas en Prado Sevilla",
        caption: "Ceiba centenaria de raíces colgantes",
      },
      {
        src: "/media/macondo/platanera-zona-bananera.jpg",
        alt: "Cultivo de banano verde en la Zona Bananera",
        caption: "Entre hojas y racimos de la Zona Bananera",
      },
    ],
    reelSlug: "reel-ceiba-sevilla",
  },
  {
    id: "aracataca",
    km: "KM 88",
    order: 4,
    name: "Aracataca · Macondo",
    region: "Cuna de Gabriel García Márquez",
    headline: "La Estación del Tren, las mariposas amarillas y la Casa Museo",
    summary:
      "La llegada a Aracataca cruza el puente férreo y las vías frente a la Estación del Ferrocarril, donde inicia el corazón de Macondo. Recorremos la Casa Museo Gabriel García Márquez —sus baldosas azules y blancas, el comedor, el patio de helechos y los pasajes literarios en sus muros—, la Casa del Telegrafista con guía local, murales y óleos de mariposas amarillas, gastronomía caribeña y artesanos del pueblo.",
    literaryEcho:
      "«Muchos años después, frente al pelotón de fusilamiento, el coronel Aureliano Buendía había de recordar aquella tarde remota en que su padre lo llevó a conocer el hielo.»",
    highlights: [
      "Estación del Ferrocarril, cruce férreo y cartel de Bienvenidos a Macondo",
      "Visita guiada a la Casa Museo Gabriel García Márquez y Casa del Telegrafista",
      "Muestras de arte local: retratos de Gabo, Melquíades y el tren amarillo",
      "Almuerzo tradicional caribeño y encuentro con artesanos locales",
    ],
    heroPhoto: "/media/macondo/estacion-tren-aracataca.jpg",
    heroAlt: "Estación del Ferrocarril de Aracataca junto a las vías del tren bajo cielo nublado",
    gallery: [
      {
        src: "/media/macondo/estacion-tren-aracataca.jpg",
        alt: "Estación del Ferrocarril de Aracataca",
        caption: "Estación del Ferrocarril de Aracataca",
      },
      {
        src: "/media/macondo/bienvenidos-macondo.jpg",
        alt: "Letrero de Bienvenidos a Macondo, tierra y herencia de Cien Años de Soledad",
        caption: "Bienvenidos a Macondo · Aracataca",
      },
      {
        src: "/media/macondo/casa-museo-lectura.jpg",
        alt: "Sala de lectura de la Casa Museo Gabriel García Márquez con retrato y mariposas amarillas",
        caption: "Sala cultural con mariposas amarillas en la Casa Museo",
      },
      {
        src: "/media/macondo/casa-museo-habitacion.jpg",
        alt: "Habitación histórica con baldosas azules y blancas en Casa Museo Gabo",
        caption: "Baldosas tradicionales y memoria familiar en la Casa Museo",
      },
      {
        src: "/media/macondo/casa-museo-corredor.jpg",
        alt: "Corredor de madera con helechos colgantes en Aracataca",
        caption: "Corredor de helechos y sombra caribeña",
      },
      {
        src: "/media/macondo/casa-telegrafista-guia.jpg",
        alt: "Guía local explicando la historia en la Casa del Telegrafista",
        caption: "Relato histórico en la Casa del Telegrafista",
      },
      {
        src: "/media/macondo/retrato-gabo-mariposas.jpg",
        alt: "Pintura al óleo de Gabriel García Márquez con mariposas amarillas",
        caption: "Arte local: Gabo entre mariposas amarillas",
      },
      {
        src: "/media/macondo/pintura-tren-amarillo.jpg",
        alt: "Pintura del tren amarillo de Macondo con mariposas",
        caption: "El tren amarillo de Macondo",
      },
      {
        src: "/media/macondo/gastronomia-caribe.jpg",
        alt: "Plato típico caribeño con arroz de coco, yuca y ensalada",
        caption: "Sazón caribeña del recorrido",
      },
    ],
    reelSlug: "reel-aracataca-estacion",
  },
];

export const MACONDO_EXPERIENCE_PILLARS = [
  {
    title: "Ruta completa puerta a puerta",
    detail: "Salidas organizadas desde Santa Marta recorriendo Ciénaga, Zona Bananera y Aracataca en un solo itinerario coherente.",
  },
  {
    title: "Guianza cultural y literaria",
    detail: "Acompañamiento de anfitriones y guías locales que conectan cada casona, vía férrea y museo con la historia real y literaria.",
  },
  {
    title: "Naturaleza y patrimonio vivo",
    detail: "Desde la navegación entre manglares hasta el sabor de la gastronomía tradicional y el encuentro con artesanos.",
  },
  {
    title: "Grupos, familias o viajes privados",
    detail: "Adaptamos fechas y modalidad según tu grupo; cotiza directo por WhatsApp o correo con Maya Travels S.A.S.",
  },
];
