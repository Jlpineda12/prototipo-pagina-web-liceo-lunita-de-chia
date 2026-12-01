// node --experimental-strip-types assets/objetos-stheami/svg.mjs  → escribe un SVG por objeto para importar en Rive.
// Los círculos transparentes fijan el pivote: Rive centra cada grupo en su caja.
import fs from 'node:fs';
import { objSvg, OBJ_KINDS } from '../../src/data/hero-objects.ts';
for (const k of OBJ_KINDS) {
  const svg = objSvg(k)
    .replace(/<g id="(m_\w+|root)"[^>]*>/g, (m, id) => `${m}<circle r="${id === 'root' ? 600 : id === 'm_pal' || id === 'm_ring' ? 300 : 130}" fill="#fff" fill-opacity="0"/>`)
    .replace(/ id="(\w+)"/g, ` id="${k}-$1"`);
  fs.writeFileSync(new URL(`${k}.svg`, import.meta.url), svg);
}
