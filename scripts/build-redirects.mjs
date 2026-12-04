// Genera redirecciones 301 reales para el hosting a partir de src/data/redirects.mjs
import fs from 'node:fs';
import { legacyRedirects } from '../src/data/redirects.mjs';
const entries = Object.entries(legacyRedirects);
fs.writeFileSync('public/_redirects', entries.map(([f, t]) => `${f} ${t} 301`).join('\n') + '\n');
fs.writeFileSync(
  'public/.htaccess',
  `# Redirecciones 301 del sitio WordPress anterior (generado por scripts/build-redirects.mjs)\nRewriteEngine On\nErrorDocument 404 /404.html\n` +
    entries.map(([f, t]) => `RewriteRule ^${f.slice(1).replace(/\/$/, '')}/?$ ${t.replace('#', '\\#')} [R=301,L,NE]`).join('\n') +
    `\n\n# Caché (Apache 2.4)\n` +
    `# - /assets/: Astro pone una huella en el nombre, así que pueden guardarse un año sin riesgo.\n` +
    `# - Archivos de /public (logos, íconos, audio): conservan su nombre al cambiar; un día y revalidar.\n` +
    `# - HTML: siempre se revalida para que los cambios se vean de inmediato.\n` +
    `<IfModule mod_headers.c>\n` +
    `  <If "%{REQUEST_URI} =~ m#/assets/#">\n    Header set Cache-Control "public, max-age=31536000, immutable"\n  </If>\n` +
    `  <ElseIf "%{REQUEST_URI} =~ m#\\.(svg|png|jpe?g|webp|avif|ico|mp3|woff2|webmanifest)$#">\n    Header set Cache-Control "public, max-age=86400, must-revalidate"\n  </ElseIf>\n` +
    `  <Else>\n    Header set Cache-Control "no-cache"\n  </Else>\n` +
    `</IfModule>\n`,
);
console.log(`✓ ${entries.length} redirecciones en public/_redirects y public/.htaccess`);
