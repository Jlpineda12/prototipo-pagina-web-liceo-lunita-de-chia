/**
 * Biblioteca fotográfica: selección de las mejores fotos de los álbumes de eventos
 * del sitio anterior (liceolunita.edu.co/fotos-AAAA). Fotos en src/assets/galeria/eventos/<año>/<evento>/.
 * Se eligieron solo las más representativas para no recargar el sitio.
 */
import type { ImageMetadata } from 'astro';
import type { GalleryPhoto } from './galeria';

const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/galeria/eventos/**/*.jpg', { eager: true });

export type LibraryEvent = { id: string; title: string; text: string; news?: string; photos: GalleryPhoto[] };
export type LibraryYear = { year: string; intro: string; theme: string; events: LibraryEvent[] };

/**
 * Crea un evento a partir de su carpeta; las fotos se toman en orden (evento-1.jpg, evento-2.jpg…).
 * `news`: slug de la noticia relacionada en /noticias/ (enlace interno).
 */
const ev = (year: string, id: string, title: string, text: string, alts: string[], news?: string): LibraryEvent => ({
  id,
  title,
  text,
  news,
  photos: alts.map((alt, i) => {
    const path = `/src/assets/galeria/eventos/${year}/${id}/${id}-${i + 1}.jpg`;
    const mod = files[path];
    if (!mod) throw new Error(`Biblioteca: falta la foto ${path}`);
    return { src: mod.default, alt, caption: title };
  }),
});

export const LIBRARY: LibraryYear[] = [
  {
    year: '2026',
    theme: 't-yellow',
    intro: 'Astronomía en Villa de Leyva, música, la Feria del Libro, deporte y visitas que conectan el aula con el mundo.',
    events: [
      ev('2026', 'festival-de-astronomia-2026', 'Festival de Astronomía 2026', 'Estudiantes, docentes y familias en Villa de Leyva: ciencia, arte y telescopios bajo el cielo de Boyacá.', [
        'Delegación del Liceo Lunita de Chía frente a la iglesia de la plaza de Villa de Leyva durante el Festival de Astronomía',
        'Estudiantes junto a un astronauta inflable en el Festival de Astronomía de Villa de Leyva',
        'Estudiantes participando en un taller del Festival de Astronomía en la plaza de Villa de Leyva',
        'Estudiantes observando con un telescopio en el Festival de Astronomía',
        'Estudiantes con bata mostrando sus dibujos del espacio en la plaza de Villa de Leyva',
        'Niño frente al pendón del 29.º Festival de Astronomía',
        'Estudiante y docente sonrientes con el pulgar arriba en el festival',
      ], 'festival-astronomia-villa-de-leyva-2026'),
      ev('2026', 'proyecto-musical-2026', 'Proyecto Musical Lunita 2026', 'Contrabajos, trombones y bombardinos en manos de los más pequeños.', [
        'Niños conociendo un contrabajo con la guía de un músico',
        'Niña tocando el trombón en el Proyecto Musical Lunita',
        'Niño tocando un contrabajo más grande que él',
        'Niño sonriendo con un bombardino en las manos',
      ]),
      ev('2026', 'filbo-2026', 'FILBO 2026', 'Nuestros estudiantes en la Feria Internacional del Libro de Bogotá.', [
        'Grupo de estudiantes del Liceo Lunita de Chía en un pabellón infantil de la Feria Internacional del Libro de Bogotá',
        'Estudiantes posando frente a un mural de personajes en la FILBO 2026',
        'Gran grupo de estudiantes sentados escuchando una actividad en la FILBO',
        'Gran grupo de estudiantes del Liceo Lunita de Chía bajo la bandera de Colombia a la llegada a la FILBO',
        'Estudiantes sentados en cojines de colores durante una actividad de lectura en la FILBO',
        'Niño escribiendo con un lápiz de color en un taller de la feria',
      ], 'una-jornada-que-queda-en-el-corazon-filbo-2026'),
      ev('2026', 'poder-de-la-palabra-2026', 'Celebramos el Poder de la Palabra', 'Disfraces, lectura y teatro para celebrar el idioma.', [
        'Estudiantes disfrazados de personajes de cuentos celebrando el Poder de la Palabra',
        'Niños disfrazados sonriendo y haciendo la señal de la victoria',
        'Grupo de estudiantes con uniforme azul presentando una coreografía en el patio',
        'Niños con disfraces de personajes literarios posando juntos',
        'Estudiantes presentando «La noticia» en el escenario del Día del Idioma',
        'Presentación artística en el patio amarillo del colegio durante el Día del Idioma',
        'Estudiantes disfrazados de personajes literarios frente al mural del Día del Idioma',
      ], 'celebramos-el-poder-de-la-palabra-la-creatividad-y-la-expresion'),
      ev('2026', 'semana-del-deporte-2026', 'Semana del Deporte y la Movilidad', 'Bicicletas, patinetas y movilidad sostenible en el colegio.', [
        'Niño con casco posando junto a su bicicleta en la Semana del Deporte',
        'Niño sonriendo con su patineta',
        'Docente acompañando a niños con bicicletas en el patio amarillo',
        'Niños con casco montando bicicleta en la Semana de la Movilidad',
      ]),
      ev('2026', 'planta-bimbo-2026', 'Visita a la planta Bimbo', 'Los más pequeños descubrieron paso a paso cómo se elaboran los productos que tanto disfrutan.', [
        'Estudiantes con gorros de chef frente a la planta de Bimbo',
        'Niño con bata y gorro posando con la mascota de Bimbo',
        'Niños con gorros de chef durante el recorrido por la planta',
        'Niña de primera infancia con bata y gorro durante la visita a Bimbo',
        'Estudiantes con bata sentados en el túnel decorado del recorrido por la planta',
        'Niño con bata y gorro junto a un tablero interactivo de la planta Bimbo',
      ], 'visita-planta-bimbo-2026'),
      ev('2026', 'jornada-de-reciclaje-2026', 'Primera Jornada de Reciclaje', 'Separar, reutilizar y cuidar el planeta desde el colegio.', [
        'Estudiantes con bata clasificando material reciclable en el patio del colegio',
        'Niños separando botellas y residuos durante la Jornada de Reciclaje',
      ]),
    ],
  },
  {
    year: '2025',
    theme: 't-sky',
    intro: 'Educación aeroespacial, Villa de Leyva, el Open Campus de La Sabana y un reconocimiento internacional.',
    events: [
      ev('2025', 'educacion-aeroespacial-2025', 'La educación aeroespacial aterriza en Lunita', 'Germán Puerta Restrepo abrió con su conferencia «Impactos, alerta de colisión» el camino aeroespacial del colegio.', [
        'Conferencista presentando el programa de educación aeroespacial ante los estudiantes',
        'Conferencista explicando un tema de ciencia espacial en el aula',
        'Grupo de estudiantes y conferencistas en el patio del colegio',
        'Conferencista hablando con estudiantes en el salón decorado con trabajos de ciencia',
        'Estudiantes de once observando la imagen de la Luna proyectada durante la conferencia',
        'La rectora del Liceo Lunita de Chía junto al conferencista invitado',
      ], 'educacion-aeroespacial-en-lunita'),
      ev('2025', 'villa-de-leyva-2025', 'Festival de Astronomía de Villa de Leyva', 'En familia al 28.º Festival de Astronomía: ciencia, telescopios y patrimonio.', [
        'Estudiantes del Liceo Lunita de Chía en la plaza de Villa de Leyva durante el Festival de Astronomía',
        'Docente y estudiante sonriendo con gorras de la NASA en Villa de Leyva',
        'Niño mostrando su dibujo del espacio en el festival',
        'Estudiantes con bata blanca junto a un invitado en una carpa del festival',
        'Delegación del colegio en la plaza empedrada de Villa de Leyva',
        'Estudiantes con bata junto a las letras del Festival de Astronomía en la plaza de Villa de Leyva',
        'Niño con traje de astronauta y docente junto a emblemas de misiones espaciales',
        'Estudiante observando con un telescopio en la plaza de Villa de Leyva',
        'Delegación del colegio en el Puente de Boyacá, en el segundo día del viaje',
      ], 'festival-astronomia-villa-de-leyva-2025'),
      ev('2025', 'open-campus-la-sabana-2025', 'Open Campus de la Universidad de La Sabana', 'Noveno, décimo y once conocieron las carreras de la universidad y a exalumnos de Lunita que hoy estudian allí.', [
        'Estudiantes de noveno a once del Liceo Lunita de Chía frente a un edificio de la Universidad de La Sabana',
        'Grupo de estudiantes con bata en un espacio de la universidad',
        'Pantalla con un brazo robótico durante el Open Campus',
        'Auditorio de la Universidad de La Sabana lleno de estudiantes del Liceo Lunita de Chía con bata',
        'Estudiantes sonrientes con folletos de las carreras de la universidad',
        'Estudiantes recorriendo los espacios de la Universidad de La Sabana',
      ], 'open-campus-universidad-de-la-sabana-2025'),
      ev('2025', 'dia-de-la-independencia-2025', 'Día de la Independencia', 'Música, trajes típicos y orgullo colombiano.', [
        'Estudiante con un gran vestido amarillo, azul y rojo en la celebración de la Independencia',
        'Estudiantes con vestidos blancos tradicionales en la celebración',
        'Niño con sombrero vueltiao tocando el violín',
        'Estudiante sonriendo con sombrero vueltiao y traje típico',
        'Estudiantes con faldas de colores listas para bailar',
      ]),
      ev('2025', 'reconocimiento-cinco-2025', 'Reconocimiento internacional al aporte social (CINCO)', 'Nuestra rectora recibió el Reconocimiento Internacional al Aporte Social CINCO.', [
        'Directivas del Liceo Lunita de Chía y otros galardonados con sus diplomas en la ceremonia de reconocimiento',
        'La rectora del Liceo Lunita de Chía recibe el diploma de reconocimiento internacional',
        'La rectora con su diploma junto a otros galardonados e invitados en el Congreso',
        'La rectora mostrando su diploma junto a uno de los invitados de honor de la ceremonia',
      ], 'reconocimiento-cinco-congreso'),
      ev('2025', 'inicio-de-clases-2025', 'Inicio de clases', 'Un arco de globos para recibir el año escolar.', [
        'Entrada del colegio decorada con un arco de globos de bienvenida',
        'Estudiantes con bata posando frente al arco de bienvenida',
      ]),
      ev('2025', 'personeria-2025', 'Elección de personería', 'Democracia escolar: los estudiantes eligen a su personero.', [
        'Estudiante con banda tricolor durante la elección de personería',
        'Grupo de estudiantes en el patio durante la jornada de elección',
      ]),
      ev('2025', 'preicfes-2025', 'Preicfes: prueba diagnóstica', 'Preparación para las Pruebas Saber 11.', [
        'Estudiantes concentrados respondiendo la prueba diagnóstica del Preicfes',
      ]),
    ],
  },
  {
    year: '2024',
    theme: 't-green',
    intro: 'El primer NASA Space Apps en Chía, la Misión Valkiria, alianzas con el SENA y Unicervantes, y mucha cultura.',
    events: [
      ev('2024', 'nasa-space-apps-chia-2024', 'NASA Space Apps Challenge Chía', 'El hackatón de la NASA llegó a Chía, con Lunita como sede.', [
        'Niños posando con una persona disfrazada de astronauta en el NASA Space Apps Challenge Chía',
        'Estudiantes presentando su proyecto en el NASA Space Apps Challenge',
        'Estudiantes con bata mostrando una maqueta en el reto',
        'Equipo del Liceo Lunita de Chía en el escenario del NASA Space Apps Challenge',
        'Estudiantes explicando su maqueta en el NASA Space Apps Challenge Chía',
        'Grupo de niños con bata bajo los banderines del evento',
        'Estudiante y organizadores frente al pendón de la NASA',
      ], 'nasa-space-apps-challenge-chia'),
      ev('2024', 'mision-valkiria-2024', 'Misión Valkiria', 'La primera misión análoga a Marte con tripulación femenina latinoamericana: 14 científicas de 8 países, con Lunita como aliado y anfitrión.', [
        'Estudiante mostrando un robot en la exposición de la Misión Valkiria',
        'Estudiantes con bata y trajes típicos frente a banderas de países latinoamericanos',
        'Grupo de estudiantes al aire libre durante la Misión Valkiria',
        'Oficial de la Fuerza Aeroespacial hablando con estudiantes',
        'Dos estudiantes con bata entregando el robot que acompañó a la tripulación de la Misión Valkiria',
        'Estudiantes del colegio frente a los domos de la estación análoga',
        'Estudiantes revisando un proyecto dentro de uno de los domos de la misión',
      ], 'mision-valkiria-chia'),
      ev('2024', 'desfile-20-de-julio-2024', 'Desfile del 20 de Julio', 'Sombreros amarillos, camisetas de la Selección y mucha alegría.', [
        'Estudiantes con sombreros amarillos y camisetas de Colombia en el desfile del 20 de Julio',
        'Dos estudiantes sonrientes con sombreros tricolor y la cara pintada',
        'Comparsa del colegio desfilando por las calles de Chía',
        'Estudiante sonriente con sombrero tricolor y gafas en el desfile',
      ]),
      ev('2024', 'robotica-y-programacion-2024', 'Semana de Robótica y Programación', 'Lógica, programación y robots hechos a mano.', [
        'Estudiante programando en el computador de la sala de sistemas',
        'Robots de cartón de colores hechos por los estudiantes',
        'Estudiantes en clase de gamificación y programación',
      ]),
      ev('2024', 'brunch-unicervantes-2024', 'Brunch Unicervantes', 'Visita a la Fundación Universitaria Cervantes San Agustín.', [
        'Estudiantes del Liceo Lunita de Chía en el campus de Unicervantes',
        'Escenario del evento con el letrero de Unicervantes',
        'Estudiantes revisando material durante la visita a la universidad',
      ]),
      ev('2024', 'convenio-sena-2024', 'Convenio SENA', 'Estudiantes de octavo a once fortalecen su inglés con programas del SENA.', [
        'Estudiante trabajando en el computador en el programa de inglés del SENA',
        'Sala de sistemas con estudiantes en el programa de inglés del SENA',
        'Estudiante con audífonos trabajando en el programa de inglés del SENA',
        'Computadores de la sala de sistemas con la plataforma del SENA abierta',
      ], 'convenio-sena-ingles'),
      ev('2024', 'memorias-del-barro-2024', 'Memorias del barro: de océanos a civilizaciones', 'Arqueología y arcilla para entender a nuestros ancestros.', [
        'Máscara precolombina de arcilla elaborada en el taller',
        'Estudiante modelando arcilla en el taller Memorias del barro',
        'Niña dando forma a una pieza de barro',
        'Salón con estudiantes de quinto trabajando el barro en el taller',
        'Manos de un estudiante modelando una figura de arcilla',
        'Estudiante concentrado dando forma a su máscara de barro',
      ], 'memorias-del-barro'),
      ev('2024', 'tejido-pquasuua-2024', 'Tejido Pquasuua', 'Caminata y taller de tejido con sabedoras de la comunidad.', [
        'Estudiantes caminando por un sendero rodeado de árboles',
        'Estudiantes aprendiendo a tejer con una sabedora',
        'Sabedora enseñando a un grupo de estudiantes el tejido tradicional',
      ]),
      ev('2024', 'dia-del-nino-2024', 'Día del Niño', 'Disfraces, juegos y una celebración inolvidable.', [
        'Niños disfrazados celebrando el Día del Niño en el colegio',
        'Niña disfrazada de vaquera en el marco decorado del Día del Niño',
        'Niña disfrazada de princesa en el marco decorado del Día del Niño',
      ]),
      ev('2024', 'caminata-ecologica-2024', 'Caminata ecológica: La cabaña de la montaña', 'Naturaleza, aire libre y trabajo en equipo.', [
        'Grupo de estudiantes frente a una cabaña de techo de paja en la montaña',
        'Estudiantes con camisetas rojas posando en el pasto durante la caminata',
        'Dos niños asomados por la ventana de una casita de madera',
      ]),
      ev('2024', 'una-jornada-para-llevar-en-el-corazon-2024', 'Una jornada para llevar en el corazón', 'Visita a un museo aeronáutico con aviones y helicópteros.', [
        'Estudiantes posando frente a helicópteros y aviones en un museo aeronáutico',
        'Avión de combate exhibido en el museo',
      ]),
      ev('2024', 'festival-de-palabras-2024', 'Festival de Palabras 2024', 'Bachillerato en el festival de la Red de Bibliotecas de Chía: lectura, escritura y música.', [
        'Grupo de estudiantes y docentes en el Festival de Palabras de Chía',
        'Estudiantes tocando guitarra y tiple en el Festival de Palabras',
        'Estudiantes y docentes frente a la Biblioteca Municipal de Chía Hoqabiga',
        'Grupo de estudiantes y docentes dentro de la biblioteca durante el festival',
      ], 'festival-de-palabras-2024'),
      ev('2024', 'brigadistas-2024', 'Semillero Escolar de Brigadistas', 'El primer semillero escolar de brigadistas de Chía, con aval de la Cruz Roja Colombiana.', [
        'Estudiantes del semillero de brigadistas con sus instructores',
        'Bandera de la Cruz Roja Colombiana, seccional Cundinamarca y Bogotá',
        'Estudiantes del semillero sentados durante la ceremonia de conformación',
        'Niños con camisetas de la Cruz Roja celebrando su conformación como brigadistas',
      ], 'primer-semillero-escolar-de-brigadistas'),
    ],
  },
];

export const libraryCount = (y: LibraryYear) => y.events.reduce((n, e) => n + e.photos.length, 0);
