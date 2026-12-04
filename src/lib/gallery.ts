import { getImage } from 'astro:assets';
import type { GalleryPhoto } from '@/data/galeria';

export type PhotoWithFull = GalleryPhoto & { full: string };

/**
 * Agrega a cada foto la versión grande (WebP) que abre el visor.
 * Fotos de curso (hd): 2400 px a calidad 90; el resto: 1600 px a calidad 80.
 */
export const withFull = (photos: GalleryPhoto[], hd = false): Promise<PhotoWithFull[]> =>
  Promise.all(
    photos.map(async (p) => {
      const full = await getImage({
        src: p.src,
        width: Math.min(p.src.width, hd ? 2400 : 1600),
        format: 'webp',
        quality: hd ? 90 : 80,
      });
      return { ...p, full: full.src };
    }),
  );

/** Datos ImageObject (schema.org) para una lista de fotos. */
export const imageObjects = (photos: PhotoWithFull[], site: URL | undefined) =>
  photos.map((p) => ({
    '@type': 'ImageObject',
    contentUrl: new URL(p.full, site).href,
    name: p.caption,
    caption: p.alt,
    encodingFormat: 'image/webp',
  }));
