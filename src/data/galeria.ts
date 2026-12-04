/**
 * Galería «Vida Lunita»: álbumes de fotos reales del colegio.
 * Las fotos viven en src/assets/galeria/<álbum>/ y en otras carpetas de assets ya usadas por el sitio.
 * Regla de privacidad: sin nombres de estudiantes junto a sus caras; Astro elimina los metadatos (EXIF/GPS) al optimizar.
 */
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/{galeria,banda,site}/**/*.{jpg,jpeg,webp}', { eager: true });
const img = (path: string): ImageMetadata => {
  const mod = files[`/src/assets/${path}`];
  if (!mod) throw new Error(`Galería: no existe la foto src/assets/${path}`);
  return mod.default;
};

export type GalleryPhoto = { src: ImageMetadata; alt: string; caption: string };
export type GalleryAlbum = {
  id: string;
  title: string;
  intro: string;
  theme: string;
  icon: string;
  /** Fotos de curso: se muestran completas (sin recorte) y se abren en alta resolución. */
  hd?: boolean;
  photos: GalleryPhoto[];
};

export const ALBUMS: GalleryAlbum[] = [
  {
    id: 'cursos-2026',
    title: 'Fotos de curso 2026',
    intro: 'Los grupos de este año en el patio del colegio. Ábrelas para verlas en alta resolución.',
    theme: 't-yellow',
    icon: 'cap',
    hd: true,
    photos: [
      { src: img('galeria/cursos-2026/transicion-2026.jpg'), alt: 'Foto de curso de Transición 2026 del Liceo Lunita de Chía: estudiantes con su uniforme y su docente en el patio', caption: 'Transición 2026' },
      { src: img('galeria/cursos-2026/quinto-2026.jpg'), alt: 'Foto de curso de grado Quinto 2026 del Liceo Lunita de Chía en el patio del colegio', caption: 'Quinto 2026' },
      { src: img('galeria/cursos-2026/noveno-2026.jpg'), alt: 'Foto de curso de grado Noveno 2026 del Liceo Lunita de Chía en el patio del colegio', caption: 'Noveno 2026' },
      { src: img('galeria/cursos-2026/promocion-2026.jpg'), alt: 'Foto de grupo de la Promoción 2026 del Liceo Lunita de Chía en el patio del colegio', caption: 'Promoción 2026' },
    ],
  },
  {
    id: 'robotica-y-nasa',
    title: 'Robótica y ciencia',
    intro: 'El laboratorio de robótica, con kits de electrónica, Arduino y la mirada puesta en la NASA.',
    theme: 't-sky',
    icon: 'rocket',
    photos: [
      { src: img('galeria/robotica/laboratorio-robotica-nasa.jpg'), alt: 'Estudiantes trabajando en mesas del laboratorio de robótica, con el logo de la NASA y el pendón de Lunabotics al fondo', caption: 'Laboratorio de robótica' },
      { src: img('galeria/robotica/circuitos-bajo-logo-nasa.jpg'), alt: 'Estudiantes con bata blanca armando un kit de circuitos bajo el logo de la NASA', caption: 'Circuitos en equipo' },
      { src: img('galeria/robotica/kit-arduino-traje-astronauta.jpg'), alt: 'Estudiantes revisando un kit de Arduino junto a un traje de astronauta en el laboratorio', caption: 'Arduino junto al traje de astronauta' },
      { src: img('galeria/robotica/kits-electronica-nasa.jpg'), alt: 'Grupo de estudiantes con kits de electrónica frente al logo de la NASA', caption: 'Kits de electrónica' },
      { src: img('galeria/robotica/trabajo-en-equipo-robotica.jpg'), alt: 'Estudiantes de primaria y bachillerato trabajando juntos con kits de robótica', caption: 'Aprender entre todos' },
    ],
  },
  {
    id: 'inclusion',
    title: 'Inclusión y aula sensorial',
    intro: 'Cada niño aprende a su ritmo: material sensorial, juego, movimiento y acompañamiento cercano de sus docentes.',
    theme: 't-green',
    icon: 'hands',
    photos: [
      { src: img('galeria/inclusion/01-geometria-en-el-pupitre.jpg'), alt: 'Niño concentrado trazando con escuadra y transportador en su pupitre', caption: 'Geometría en el pupitre' },
      { src: img('galeria/inclusion/02-colores-y-concentracion.jpg'), alt: 'Niña coloreando su guía con lápices de colores', caption: 'Colores y concentración' },
      { src: img('galeria/inclusion/03-construccion-con-bloques.jpg'), alt: 'Dos niños construyendo con bloques de madera sobre el piso amarillo del aula sensorial', caption: 'Construcción con bloques' },
      { src: img('galeria/inclusion/04-exploracion-sensorial.jpg'), alt: 'Niño explorando material sensorial sobre el piso amarillo del patio', caption: 'Exploración sensorial' },
      { src: img('galeria/inclusion/05-acompanamiento-docente.jpg'), alt: 'Docente acompañando a un niño mientras completa su guía en el piso del aula', caption: 'Acompañamiento docente' },
      { src: img('galeria/inclusion/06-abaco.jpg'), alt: 'Niño con bata blanca trabajando con un ábaco de colores', caption: 'Matemáticas con ábaco' },
      { src: img('galeria/inclusion/07-escritura.jpg'), alt: 'Niño con gafas escribiendo en su cuaderno', caption: 'Escritura' },
      { src: img('galeria/inclusion/08-aros-y-bloques.jpg'), alt: 'Niño jugando con aros y bloques de colores sobre el piso amarillo', caption: 'Aros y bloques' },
      { src: img('galeria/inclusion/09-juego-y-lectura.jpg'), alt: 'Niño sentado sobre un cojín jugando con un carro de juguete junto a un libro', caption: 'Juego y lectura' },
      { src: img('galeria/inclusion/10-piscina-de-pelotas.jpg'), alt: 'Docente y niños jugando con un barril y pelotas de colores en el patio', caption: 'Piscina de pelotas' },
      { src: img('galeria/inclusion/11-motricidad-gruesa.jpg'), alt: 'Docente acompañando a un niño que sale de un barril lleno de pelotas de colores', caption: 'Motricidad gruesa' },
      { src: img('galeria/inclusion/12-arena-en-el-jardin.jpg'), alt: 'Docente y niño con bandejas de arena en el jardín, junto al cohete del colegio', caption: 'Arena en el jardín' },
      { src: img('galeria/inclusion/13-estimulacion-con-agua.jpg'), alt: 'Docente sonriendo junto a un niño con los pies en una bandeja con agua', caption: 'Estimulación con agua' },
      { src: img('galeria/inclusion/14-medicion-en-el-tablero.jpg'), alt: 'Estudiante dibujando en el tablero la distancia entre la casa y el colegio, con su docente', caption: 'Distancia entre dos puntos' },
      { src: img('galeria/inclusion/15-recortado.jpg'), alt: 'Niño recortando una figura de papel con tijeras', caption: 'Recortado y motricidad fina' },
    ],
  },
  {
    id: 'aulas',
    title: 'Aulas y aprendizaje',
    intro: 'Del preescolar a la preparación para el ICFES: así se vive un día de clase en Lunita.',
    theme: 't-purple',
    icon: 'book',
    photos: [
      { src: img('galeria/aulas/preescolar-patio-aros.jpg'), alt: 'Vista desde arriba de niños de preescolar jugando con aros y pelotas en el patio amarillo', caption: 'Preescolar en el patio' },
      { src: img('galeria/aulas/clase-participativa.jpg'), alt: 'Salón de clase con estudiantes levantando la mano mientras participan con su docente', caption: 'Clase participativa' },
      { src: img('galeria/aulas/preicfes-lectura-critica.jpg'), alt: 'Estudiantes con audífonos resolviendo un simulacro de lectura crítica en computador', caption: 'Preparación Saber 11' },
      { src: img('galeria/aulas/sala-de-sistemas-preicfes.jpg'), alt: 'Sala de sistemas llena de estudiantes presentando un simulacro en computador', caption: 'Sala de sistemas' },
    ],
  },
  {
    id: 'banda-marcial',
    title: 'Banda marcial y festival',
    intro: 'Disciplina, música y orgullo: la banda marcial en desfiles, estadios y en el Festival Internacional de Bandas.',
    theme: 't-red',
    icon: 'music',
    photos: [
      { src: img('galeria/banda/banda-marcial-estadio.jpg'), alt: 'La Banda Marcial del Liceo Lunita de Chía reunida de noche en un estadio iluminado', caption: 'La banda en el estadio' },
      { src: img('site/festival-bandas.webp'), alt: 'Desfile del Festival Internacional de Bandas Marciales en Chía', caption: 'Festival Internacional de Bandas' },
      { src: img('site/banda-honduras.webp'), alt: 'La Banda Marcial del Liceo Lunita de Chía rumbo a Honduras', caption: 'Rumbo a Honduras' },
      { src: img('banda/tambor.jpg'), alt: 'Estudiante del Liceo Lunita de Chía tocando el redoblante durante el desfile del festival', caption: 'Ritmo' },
      { src: img('banda/lira.jpg'), alt: 'Estudiante del Liceo Lunita de Chía tocando la lira en el desfile', caption: 'Melodía' },
      { src: img('banda/clarinete.jpg'), alt: 'Estudiante del Liceo Lunita de Chía tocando el clarinete en el desfile', caption: 'Disciplina' },
      { src: img('banda/danza.jpg'), alt: 'Bailarinas de una delegación invitada con trajes tradicionales en el festival', caption: 'Encuentro de culturas' },
    ],
  },
];
