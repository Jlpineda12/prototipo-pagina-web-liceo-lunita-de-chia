// Encabezados de seguridad para el hosting final (se ejecuta después de `astro build`).
//
// Astro deja en línea los scripts pequeños, así que la política de contenido (CSP) no puede
// escribirse a mano: este script calcula la huella SHA-256 de cada <script> en línea de dist/
// y la autoriza explícitamente, sin recurrir a 'unsafe-inline' para scripts.
//
// Salida:
//  - dist/.htaccess  (Apache / cPanel): se agrega un bloque <IfModule mod_headers.c>.
//  - dist/_headers   (Netlify / Cloudflare Pages).
// GitHub Pages ignora ambos archivos; no afectan al prototipo.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const DIST = 'dist';

/** Recorre dist/ y devuelve las rutas de todos los .html. */
const htmlFiles = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? htmlFiles(p) : e.name.endsWith('.html') ? [p] : [];
  });

// Scripts ejecutables en línea (sin src y que no sean bloques de datos JSON).
const INLINE = /<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g;
const hashes = new Set();
for (const file of htmlFiles(DIST)) {
  for (const [, attrs, body] of fs.readFileSync(file, 'utf8').matchAll(INLINE)) {
    if (/type=["']?application\/(ld\+)?json/.test(attrs) || !body.trim()) continue;
    hashes.add(`'sha256-${crypto.createHash('sha256').update(body).digest('base64')}'`);
  }
}

const csp = [
  "default-src 'self'",
  `script-src 'self' ${[...hashes].sort().join(' ')}`,
  "style-src 'self' 'unsafe-inline'", // estilos en línea de Astro y variables CSS por elemento
  "img-src 'self' data: https://i.ytimg.com", // miniaturas de LiteYouTube
  "font-src 'self'",
  "media-src 'self'",
  "connect-src 'self'",
  // Videos (LiteYouTube) y mapa de /contacto/, que solo se cargan al pedirlos.
  'frame-src https://www.youtube-nocookie.com https://maps.google.com https://www.google.com',
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  'upgrade-insecure-requests',
].join('; ');

const headers = {
  'Content-Security-Policy': csp,
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  // Aísla la pestaña de ventanas de otros sitios y evita que otras webs incrusten
  // nuestras fotos y archivos directamente (hotlinking). Los buscadores y las redes
  // sociales que generan vistas previas no se ven afectados.
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-origin',
};

// Apache: `always` también cubre respuestas de error y redirecciones.
const apache =
  `\n# Encabezados de seguridad (generado por scripts/build-headers.mjs)\n<IfModule mod_headers.c>\n` +
  Object.entries(headers).map(([k, v]) => `  Header always set ${k} "${v}"`).join('\n') +
  `\n</IfModule>\n`;
fs.appendFileSync(path.join(DIST, '.htaccess'), apache);

// GitHub Pages no permite encabezados propios: se repite la política como <meta> en cada página
// (sin frame-ancestors ni upgrade-insecure-requests, que el navegador ignora en <meta>).
const metaCsp = csp.split('; ').filter((d) => !/^(frame-ancestors|upgrade-insecure-requests)/.test(d)).join('; ');
for (const file of htmlFiles(DIST)) {
  const html = fs.readFileSync(file, 'utf8');
  if (html.includes('http-equiv="Content-Security-Policy"')) continue;
  fs.writeFileSync(file, html.replace(/(<meta charset="[^"]*"\s*\/?>)/i, `$1<meta http-equiv="Content-Security-Policy" content="${metaCsp}">`));
}

// Netlify / Cloudflare Pages.
fs.writeFileSync(
  path.join(DIST, '_headers'),
  `/*\n${Object.entries(headers).map(([k, v]) => `  ${k}: ${v}`).join('\n')}\n` +
    `\n/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n`,
);

console.log(`✓ Encabezados de seguridad: ${hashes.size} scripts en línea autorizados por SHA-256`);
