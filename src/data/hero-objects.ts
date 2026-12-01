/**
 * Objetos STHEAMI del hero, en el estilo de Lunita: aro azul de grosor variable, placa blanca y color plano a dos tonos.
 * Una sola fuente para el hero (Hero.astro, animado con CSS) y para el archivo editable de Rive (assets/objetos-stheami).
 *
 * Lienzo 240 × 240 con el centro en (0, 0). Convención de grupos, la misma que usa Rive:
 *   glow   halo de luz        c_*  capas de color (apagadas = opacidad 0)        m_*  piezas que se mueven (pivote = su origen)
 */
export type HeroObj = 'ciencia' | 'tecnologia' | 'humanidades' | 'ingenieria' | 'artes' | 'matematicas' | 'inclusion';

const B = '#3047d9', W = '#fff', Y = '#ffc800', O = '#ff9600';
const ol = `stroke="${B}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"`;
const f = (n: number) => +n.toFixed(1);
let nested = false;
const g = (id: string, body: string, x = 0, y = 0, r = 0) => {
  const t = x || y || r ? ` transform="translate(${f(x)} ${f(y)})${r ? ` rotate(${r})` : ''}"` : '';
  return nested && t && id.startsWith('m_') ? `<g${t}><g id="${id}">${body}</g></g>` : `<g id="${id}"${t}>${body}</g>`;
};
const el = (cx: number, cy: number, rx: number, ry: number, sweep = 1) =>
  `M${f(cx - rx)} ${cy}A${rx} ${ry} 0 1 ${sweep} ${f(cx + rx)} ${cy}A${rx} ${ry} 0 1 ${sweep} ${f(cx - rx)} ${cy}Z`;
/** Aro de grosor variable: elipse menos otra corrida, como el de Lunita. */
const ring = (rx: number, ry: number, w: number, dx = -1.6, dy = -1.2) =>
  `<path fill-rule="evenodd" fill="${B}" d="${el(0, 0, rx, ry)}${el(dx, dy, rx - w, ry - w, 0)}"/>`;
const glow = (c: string) => g('glow', `<circle r="108" fill="${c}" opacity=".1"/><circle r="84" fill="${c}" opacity=".16"/>`);
/** Media luna que sombrea un círculo por la derecha. */
const shade = (r: number, c: string) => `<path d="M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${f(r * 1.45)} ${f(r * 1.45)} 0 0 0 0 ${-r}Z" fill="${c}"/>`;
const spark = (x: number, y: number, s: number, c: string) =>
  `<path transform="translate(${x} ${y}) scale(${s})" d="M0-14C2-4 4-2 14 0C4 2 2 4 0 14C-2 4-4 2-14 0C-4-2-2-4 0-14Z" fill="${c}"/>`;

function gear(R: number, r: number, n: number) {
  const pts: string[] = [];
  for (let i = 0; i < n; i++) {
    const c = (i / n) * Math.PI * 2, w = Math.PI / n;
    for (const [off, rad] of [[-0.72, r], [-0.4, R], [0.4, R], [0.72, r]] as const) {
      const t = c + off * w;
      pts.push(`${f(rad * Math.cos(t))} ${f(rad * Math.sin(t))}`);
    }
  }
  return `M${pts.join('L')}Z`;
}
/** Luna creciente que se abre hacia afuera (cuerpo de cada figura de Inclusión). */
const HUG = 'M-44 60A45 45 0 1 1 44 60A46 46 0 0 0-44 60Z';

export const OBJ_COLOR: Record<HeroObj, string> = {
  ciencia: '#1cb0f6', tecnologia: '#ce82ff', humanidades: '#ff9600', ingenieria: '#58cc02', artes: '#ff86d0', matematicas: '#ffc800', inclusion: '#ff4b4b',
};

const make = (): Record<HeroObj, string> => ({
  /* S · átomo: tres órbitas como el aro de Lunita */
  ciencia:
    glow('#1cb0f6') +
    [0, 60, 120].map((r, i) => g(`o${i}`, ring(93, 36, 7), 0, 0, r)).join('') +
    g('m_core', `<circle r="27" fill="${W}"/>` + g('c_core', `<circle r="27" fill="${Y}"/>` + shade(27, O) + `<circle cx="-9" cy="-9" r="5" fill="${W}"/>`) + `<circle r="27" fill="none" ${ol}/>`) +
    (['#1cb0f6', '#58cc02', '#ff86d0'] as const).map((c, i) => {
      const t = [0.5, 3.6, 2.3][i], a = ([0, 60, 120][i] * Math.PI) / 180, x = 90 * Math.cos(t), y = 33 * Math.sin(t);
      return g(`m_e${i}`, `<circle r="11" fill="${W}"/>` + g(`c_e${i}`, `<circle r="11" fill="${c}"/>`) + `<circle r="11" fill="none" stroke="${B}" stroke-width="6"/>`, x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a));
    }).join(''),

  /* T · chip con la luna como núcleo */
  tecnologia:
    glow('#ce82ff') +
    [0, 90, 180, 270].map((r) => `<g transform="rotate(${r})">${[-28, 0, 28].map((x) => `<path d="M${x}-58V-84" fill="none" ${ol}/>`).join('')}</g>`).join('') +
    [0, 1, 2, 3].map((i) => {
      const [x, y] = [[0, -94], [94, 0], [0, 94], [-94, 0]][i];
      return g(`m_n${i}`, `<circle r="10" fill="${W}"/>` + g(`c_n${i}`, `<circle r="10" fill="${['#ffc800', '#1cb0f6', '#ff86d0', '#58cc02'][i]}"/>`) + `<circle r="10" fill="none" stroke="${B}" stroke-width="6"/>`, x, y);
    }).join('') +
    `<rect x="-60" y="-60" width="120" height="120" rx="30" fill="${W}"/>` +
    g('c_body', `<rect x="-60" y="-60" width="120" height="120" rx="30" fill="#ce82ff"/><path d="M30-60a30 30 0 0 1 30 30v60a30 30 0 0 1-30 30h-60q78-12 78-62Q48-44 30-60Z" fill="#a568cc"/>`) +
    `<rect x="-60" y="-60" width="120" height="120" rx="30" fill="none" ${ol}/>` +
    `<rect x="-36" y="-36" width="72" height="72" rx="20" fill="${W}" ${ol}/>` +
    g('m_core', `<path d="M6-22A22 22 0 1 0 22 8A18 18 0 0 1 6-22Z" fill="#e4e7f6"/>` + g('c_core', `<path d="M6-22A22 22 0 1 0 22 8A18 18 0 0 1 6-22Z" fill="${Y}"/><path d="M22 8A22 22 0 0 1-12 18Q6 18 22 8Z" fill="${O}"/>`)),

  /* H · libro abierto, la hoja pasa y sube una estrella */
  humanidades:
    glow('#ff9600') +
    `<path d="M0 72C-28 52-62 48-94 56V-34C-62-42-28-38 0-18C28-38 62-42 94-34V56C62 48 28 52 0 72Z" fill="${W}"/>` +
    g('c_cover', `<path d="M0 72C-28 52-62 48-94 56V-34C-62-42-28-38 0-18C28-38 62-42 94-34V56C62 48 28 52 0 72Z" fill="#ff9600"/><path d="M0 72C28 52 62 48 94 56V-34Q84-36 76-36V40C48 38 24 44 0 60Z" fill="#e08600"/>`) +
    `<path d="M0 72C-28 52-62 48-94 56V-34C-62-42-28-38 0-18C28-38 62-42 94-34V56C62 48 28 52 0 72Z" fill="none" ${ol}/>` +
    `<path d="M0 52C-22 36-48 32-76 36V-48C-48-52-22-46 0-28Z" fill="${W}" ${ol}/><path d="M0 52C22 36 48 32 76 36V-48C48-52 22-46 0-28Z" fill="${W}" ${ol}/>` +
    g('c_lines', `<path d="M-58-26Q-36-26-18-14M-58-4Q-36-4-18 8M-58 18Q-36 18-18 28" fill="none" stroke="#1cb0f6" stroke-width="6" stroke-linecap="round"/><path d="M58-26Q36-26 18-14M58-4Q36-4 18 8M58 18Q36 18 18 28" fill="none" stroke="#ff9600" stroke-width="6" stroke-linecap="round"/>`) +
    g('m_page', `<path d="M0 52C22 34 44 28 66 30V-54C44-56 22-48 0-28Z" fill="${W}" ${ol}/>` + g('c_page', `<path d="M10-18C26-32 42-38 58-40V22C42 22 26 28 10 38Z" fill="#fff0d6"/>`)) +
    g('m_star', `<path d="M0-21L6-6L21 0L6 6L0 21L-6 6L-21 0L-6-6Z" fill="${W}" ${ol}/>` + g('c_star', `<path d="M0-21L6-6L21 0L6 6L0 21L-6 6L-21 0L-6-6Z" fill="${Y}"/>`), 0, -78),

  /* E · dos engranajes */
  ingenieria:
    glow('#58cc02') +
    g('m_big', `<path d="${gear(74, 57, 9)}" fill="${W}"/>` + g('c_big', `<path d="${gear(74, 57, 9)}" fill="#58cc02"/>`) + `<path d="${gear(74, 57, 9)}" fill="none" ${ol}/>`, -22, 22) +
    g('c_bigshade', shade(52, '#46a302'), -22, 22) + `<circle cx="-22" cy="22" r="25" fill="${W}" ${ol}/>` +
    g('m_hub', g('c_hub', `<path d="M3-13A13 13 0 1 0 13 5A11 11 0 0 1 3-13Z" fill="${Y}"/>`), -22, 22) +
    g('m_small', `<path d="${gear(45, 33, 8)}" fill="${W}"/>` + g('c_small', `<path d="${gear(45, 33, 8)}" fill="${Y}"/>`) + `<path d="${gear(45, 33, 8)}" fill="none" ${ol}/>`, 60, -58) +
    g('c_smallshade', shade(29, O), 60, -58) + `<circle cx="60" cy="-58" r="12" fill="${W}" ${ol}/>`,

  /* A · paleta oval y pincel */
  artes:
    glow('#ff86d0') +
    g('m_pal', `<path d="M-6 84C-60 84-98 48-98 0C-98-50-54-82 2-82C56-82 98-50 98-8C98 18 82 30 58 30H38C20 30 14 44 22 56C30 70 18 84-6 84Z" fill="${W}"/>` +
      g('c_pal', `<path d="M-6 84C-60 84-98 48-98 0C-98-50-54-82 2-82C56-82 98-50 98-8C98 18 82 30 58 30H38C20 30 14 44 22 56C30 70 18 84-6 84Z" fill="#ff86d0"/><path d="M98-8C98 18 82 30 58 30H38C20 30 14 44 22 56C30 70 18 84-6 84Q-26 84-42 78C-4 74 4 58 0 44C-6 22 10 8 36 8H54C78 8 88-10 82-42Q98-26 98-8Z" fill="#e266b3"/>`) +
      `<path d="M-6 84C-60 84-98 48-98 0C-98-50-54-82 2-82C56-82 98-50 98-8C98 18 82 30 58 30H38C20 30 14 44 22 56C30 70 18 84-6 84Z" fill="none" ${ol}/>` +
      ([[-58, 2, Y], [-36, -44, '#1cb0f6'], [16, -54, '#58cc02'], [-44, 46, '#ce82ff']] as const).map(([x, y, c], i) => g(`m_d${i}`, `<circle r="13" fill="${W}"/>` + g(`c_d${i}`, `<circle r="13" fill="${c}"/>`) + `<circle r="13" fill="none" stroke="${B}" stroke-width="6"/>`, x, y)).join('')) +
    g('m_brush', `<path d="M-7 22L-9-64Q0-84 9-64L7 22Z" fill="${W}"/>` + g('c_brush', `<path d="M-7 22L-9-64Q0-84 9-64L7 22Z" fill="${Y}"/><path d="M1 22L2-74Q7-70 9-64L7 22Z" fill="${O}"/>`) + `<path d="M-7 22L-9-64Q0-84 9-64L7 22Z" fill="none" ${ol}/><path d="M-11 22H11V38H-11Z" fill="${W}" ${ol}/><path d="M-11 40Q-18 62 0 78Q18 62 11 40Z" fill="${W}"/>` + g('c_tip', `<path d="M-11 40Q-18 62 0 78Q18 62 11 40Z" fill="#1cb0f6"/>`) + `<path d="M-11 40Q-18 62 0 78Q18 62 11 40Z" fill="none" ${ol}/>`, 62, 18, 34),

  /* M · compás sobre transportador */
  matematicas:
    glow('#ffc800') +
    `<path d="M-92 70A92 92 0 0 1 92 70Z" fill="${W}"/>` +
    g('c_pro', `<path d="M-92 70A92 92 0 0 1 92 70Z" fill="${Y}"/><path d="M92 70A92 92 0 0 0 34-15Q62 22 58 70Z" fill="${O}"/>`) +
    `<path d="M-92 70A92 92 0 0 1 92 70Z" fill="none" ${ol}/>` +
    [-165, -140, -115, -90, -65, -40, -15].map((a) => { const t = (a * Math.PI) / 180; return `<path d="M${f(91 * Math.cos(t))} ${f(70 + 91 * Math.sin(t))}L${f(78 * Math.cos(t))} ${f(70 + 78 * Math.sin(t))}" fill="none" stroke="${B}" stroke-width="5" stroke-linecap="round"/>`; }).join('') +
    g('m_legL', `<path d="M-9 0L-5 92L0 118L5 92L9 0Z" fill="${W}"/>` + g('c_legL', `<path d="M-9 0L-5.4 84L5.4 84L9 0Z" fill="#1cb0f6"/><path d="M2 0L1.5 84L5.4 84L9 0Z" fill="#1899d6"/>`) + `<path d="M-9 0L-5 92L0 118L5 92L9 0Z" fill="none" ${ol}/>`, 0, -70, 23) +
    g('m_legR', `<path d="M-9 0L-5 92L0 118L5 92L9 0Z" fill="${W}"/>` + g('c_legR', `<path d="M-9 0L-5.4 84L5.4 84L9 0Z" fill="#ff4b4b"/><path d="M2 0L1.5 84L5.4 84L9 0Z" fill="#ea2b2b"/>`) + `<path d="M-9 0L-5 92L0 118L5 92L9 0Z" fill="none" ${ol}/>`, 0, -70, -23) +
    g('m_hinge', `<path d="M0-22V-36" fill="none" ${ol}/><circle r="20" fill="${W}"/>` + g('c_hinge', `<circle r="20" fill="${Y}"/>${shade(20, O)}`) + `<circle r="20" fill="none" ${ol}/>`, 0, -70),

  /* I · tres figuras distintas: lunas crecientes que abrazan y se tocan en el centro */
  inclusion:
    glow('#ff4b4b') +
    g("m_ring", [180, 300, 60].map((r, i) => {
      const c = [['#1cb0f6', '#1899d6'], ['#ffc800', '#ff9600'], ['#ff4b4b', '#ea2b2b']][i];
      return g(`f${i}`, `<path d="${HUG}" fill="${W}"/>` + g(`c_f${i}`, `<path d="${HUG}" fill="${c[0]}"/><path d="M12 7A45 45 0 0 1 44 60A46 46 0 0 0 23 35Q27 18 12 7Z" fill="${c[1]}"/>`) + `<path d="${HUG}" fill="none" ${ol}/>` +
        g(`m_h${i}`, `<circle r="19" fill="${W}"/>` + g(`c_h${i}`, `<circle r="19" fill="${c[0]}"/>${shade(19, c[1])}`) + `<circle r="19" fill="none" ${ol}/>`, 0, 68), 0, 0, r);
    }).join('')),
});

/** Dibujos para la página: la posición va en un grupo y el movimiento en otro, y los id pasan a clases. */
export const pageObjects = () => {
  nested = true;
  const o = make();
  nested = false;
  return o;
};
/** SVG suelto para importar en Rive (assets/objetos-stheami/LEEME.md). */
export const objSvg = (k: HeroObj) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240"><g id="root" transform="translate(120 120)">${make()[k]}</g></svg>`;
export const OBJ_KINDS = Object.keys(OBJ_COLOR) as HeroObj[];
