/**
 * Logos de aliados y convenios (archivos en /public/aliados/, SVG sin fondo y saneados).
 * Los usan la página /aliados/ y la sección de convenios de la portada.
 */
export type Logo = { file: string; name: string; ratio: number; url?: string };

export const LOGOS = {
  fgu: { file: 'fgu.svg', name: 'Florida Global University', ratio: 0.999, url: 'https://floridaglobal.university/' },
  aes: { file: 'aes.svg', name: 'American Elite School', ratio: 1.901 },
  spaceapps: { file: 'space-apps.svg', name: 'NASA Space Apps Challenge', ratio: 2.451, url: 'https://www.spaceappschallenge.org/' },
  astro: { file: 'astrobiologia.svg', name: 'Instituto de Astrobiología de Colombia', ratio: 2.533 },
  sabana: { file: 'unisabana.svg', name: 'Universidad de La Sabana', ratio: 3.357, url: 'https://www.unisabana.edu.co/' },
  unal: { file: 'unal.svg', name: 'Universidad Nacional de Colombia', ratio: 0.996, url: 'https://unal.edu.co/' },
  cervantes: { file: 'unicervantes.svg', name: 'Fundación Universitaria Cervantes San Agustín', ratio: 3.619, url: 'https://unicervantes.edu.co/' },
  instruimos: { file: 'instruimos.svg', name: 'Instruimos', ratio: 3.133, url: 'https://www.instruimos.com/' },
  liyhi: { file: 'liyhi.svg', name: 'Liyhi', ratio: 3.322 },
  creativos: { file: 'creativos-digitales.svg', name: 'Creativos Digitales', ratio: 6.234, url: 'https://www.creativosdigitales.co/' },
  giroscopio: { file: 'giroscopio.svg', name: 'Giroscopio', ratio: 1.011 },
  ensena: { file: 'grupo-ensena.svg', name: 'Grupo Enseña', ratio: 2.534 },
  tennis: { file: 'sport-tennis.svg', name: 'Sport Tennis', ratio: 1.873 },
} satisfies Record<string, Logo>;

/** Área visual común: logos anchos y cuadrados se ven del mismo «peso». */
const AREA = 7600;
export const logoDims = (l: Logo, k = 1) => ({
  width: Math.round(Math.sqrt(AREA * l.ratio) * k),
  height: Math.round(Math.sqrt(AREA / l.ratio) * k),
});
export const logoSrc = (l: Logo) => `/aliados/${l.file}`;
