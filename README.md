# Sitio web — Liceo Lunita de Chía

Sitio institucional del **Liceo Lunita de Chía** (Chía, Cundinamarca). Sitio estático hecho con [Astro](https://astro.build), sin frameworks de JavaScript en el navegador: HTML, CSS y scripts pequeños.

- **Vista previa:** https://jlpineda12.github.io/prototipo-pagina-web-liceo-lunita-de-chia/ (con `noindex` mientras sea prototipo)
- **Dominio final previsto:** https://liceolunita.edu.co

## Requisitos y comandos

Node.js 22 o superior.

```bash
npm install        # instalar dependencias
npm run dev        # servidor de desarrollo en http://localhost:4321
npm run build      # compilar a dist/ (redirecciones + sitio + encabezados de seguridad)
npm run preview    # servir dist/ localmente
```

## Estructura

```
src/
  pages/          Una ruta por archivo (galeria/[year].astro y noticias/[slug].astro son dinámicas)
  layouts/        Base.astro: <head>, encabezado, pie, buscador y transición entre páginas
  components/     Piezas reutilizables (PageHero, PhotoGrid, GalleryLightbox, NextSteps…)
    home/         Secciones de la página de inicio
    brand/        Mascota Lunita y escudo (SVG + CSS)
  content/
    noticias/     Noticias en Markdown (esquema en src/content.config.ts)
  data/           Contenido estructurado: datos del colegio, menú, galería, aliados, redirecciones
  lib/            Utilidades (fechas, categorías, fotos de la galería)
  scripts/        Scripts del navegador (animaciones, mascota)
  styles/         global.css: variables de diseño, temas de color (.t-*) y utilidades
  assets/         Imágenes que Astro optimiza (WebP, varios tamaños)
public/           Archivos que se publican tal cual (logos de aliados, íconos, audio)
scripts/          Tareas de compilación (redirecciones, encabezados, recursos de marca)
```

Convenciones:

- Importaciones con el alias `@/` (equivale a `src/`).
- Los datos viven en `src/data/` y las páginas solo los presentan.
- Cada componente lleva un comentario inicial que explica qué hace y por qué.
- Colores por tema: una clase `.t-sky`, `.t-green`, `.t-orange`, `.t-purple`, `.t-red`, `.t-yellow` o `.t-blue` define `--c`, `--l` y `--ct` para todo lo que contiene.

## Tareas frecuentes

**Publicar una noticia.** Crea `src/content/noticias/<slug>.md`:

```markdown
---
title: "Título de la noticia"
description: "Resumen de hasta 200 caracteres."
date: 2026-12-04
cover: ../../assets/noticias/<slug>.jpg
coverAlt: "Descripción de la foto"
category: Noticias
---

Texto de la noticia en Markdown.
```

Pon la foto en `src/assets/noticias/`. Si el título pasa de 60 caracteres, agrega `seoTitle` con una versión corta para Google. Las categorías válidas están en `src/lib/categories.ts`. Con `hito: true` aparece en la línea de tiempo de la historia.

**Agregar fotos a la galería.**

- Álbumes principales: foto en `src/assets/galeria/<álbum>/` y entrada en `src/data/galeria.ts`.
- Biblioteca por año: fotos en `src/assets/galeria/eventos/<año>/<evento>/<evento>-1.jpg`, `-2.jpg`… y el evento en `src/data/biblioteca.ts`, con un texto alternativo por foto.
- Fotos en JPG de máximo 1600 px de lado (2400 px para fotos de curso), sin metadatos de ubicación y sin nombres de estudiantes.

**Agregar un aliado.** Logo en SVG sin fondo en `public/aliados/`, entrada en `LOGOS` de `src/data/aliados.ts` y ubicación en el muro de `src/pages/aliados.astro` (y en la portada, `GlobalAlliances.astro`, si es un aliado principal).

**Cambiar el menú.** `NAV` en `src/data/site.ts`. Alimenta el encabezado, el pie y el mapa del sitio.

**Redirigir una URL del sitio anterior.** Agrégala en `src/data/redirects.mjs`. La compilación genera `public/.htaccess` (Apache) y `public/_redirects` (Netlify/Cloudflare). En el prototipo están apagadas porque el sitio vive en una subcarpeta.

## Publicación

Cada `push` a `main` compila y publica en GitHub Pages (`.github/workflows/deploy.yml`) con `BASE_PATH=/prototipo-pagina-web-liceo-lunita-de-chia/`. Para el dominio final se compila sin `BASE_PATH` y se sube `dist/` al hosting.

`scripts/build-headers.mjs` agrega a `dist/.htaccess` y `dist/_headers` los encabezados de seguridad: CSP con huellas SHA-256 de los scripts en línea, `nosniff`, HSTS, `Permissions-Policy` y `Cross-Origin-Resource-Policy` (impide que otras webs incrusten nuestras fotos). Como GitHub Pages ignora esos archivos, la misma CSP se inserta también como `<meta>` en cada página.

`robots.txt` bloquea los rastreadores que recopilan contenido para entrenar IA (el sitio publica fotos de menores); los buscadores siguen teniendo acceso. Las fotos del repositorio se guardan sin metadatos EXIF.

## Reglas de contenido

- Decir «enfoque STHEAMI» (no «metodología» ni «modelo»).
- Decir «costos» (no «valores»). Los precios salen del sistema oficial SIGA.
- Las fotos se publican con autorización de las familias; si una familia pide retirar una foto, se elimina.
