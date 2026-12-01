/**
 * Objetos STHEAMI del hero con Rive (src/assets/rive/objetos-stheami.riv: máquina "Luz"; `cual` elige el objeto, `on` lo enciende).
 * Solo en pantallas grandes con mouse, cuando la página ya cargó y el navegador está libre: no compite con el contenido.
 * En los demás casos se queda el SVG con CSS, que es el mismo dibujo. Un objeto apagado no consume: su lienzo se detiene.
 */
import { OBJ_KINDS, type HeroObj } from '@/data/hero-objects';
import rivUrl from '@/assets/rive/objetos-stheami.riv?url';
import wasmUrl from '@rive-app/canvas-lite/rive.wasm?url';

const idle = (cb: () => void) => ('requestIdleCallback' in window ? requestIdleCallback(cb, { timeout: 4000 }) : setTimeout(cb, 1200));

export function initHeroRive(hero: HTMLElement) {
  const conn = (navigator as any).connection;
  if (!matchMedia('(min-width: 901px) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches || conn?.saveData) return;
  const go = () => idle(() => load(hero).catch(() => { /* queda el SVG */ }));
  if (document.readyState === 'complete') go(); else addEventListener('load', go, { once: true });
}

async function load(hero: HTMLElement) {
  const [{ Rive, RiveFile, RuntimeLoader, Layout, Fit, EventType }, buffer] = await Promise.all([
    import('@rive-app/canvas-lite'),
    fetch(rivUrl).then((r) => r.arrayBuffer()),
  ]);
  RuntimeLoader.setWasmUrl(wasmUrl);
  const file = new RiveFile({ buffer });
  await new Promise<void>((ok, no) => { file.on(EventType.Load, () => ok()); file.on(EventType.LoadError, () => no()); file.init(); });

  let visible = true;
  const all: { run: () => void }[] = [];
  for (const el of hero.querySelectorAll<HTMLElement>('[data-obj]')) {
    const canvas = document.createElement('canvas');
    el.append(canvas);
    // Medida de maquetación (sin la escala de la entrada) y densidad acotada a 2
    const size = () => { const d = Math.min(devicePixelRatio || 1, 2); canvas.width = Math.round(el.offsetWidth * d); canvas.height = Math.round(el.offsetHeight * d); };
    size();
    let stop = 0;
    const r = new Rive({
      riveFile: file, canvas, artboard: 'objetos', stateMachine: 'Luz', autoplay: true, autoBind: true,
      layout: new Layout({ fit: Fit.Contain }),
      onLoad: () => {
        const vm = r.viewModelInstance, on = vm?.boolean('on'), cual = vm?.number('cual');
        if (!on || !cual) { r.cleanup(); canvas.remove(); return; }
        cual.value = OBJ_KINDS.indexOf(el.dataset.obj as HeroObj) + 1;
        let rest = false;
        const run = () => {
          clearTimeout(stop);
          if (!visible || rest) { r.pause(); return; }
          r.play('Luz');
          if (!on.value) stop = window.setTimeout(() => r.pause(), 1000); // ya se apagó: lienzo quieto
        };
        on.value = el.classList.contains('on');
        (el as any).__light = (v: boolean) => { on.value = v; run(); };
        (el as any).__rest = () => { rest = true; run(); };
        all.push({ run });
        new ResizeObserver(() => { size(); r.resizeToCanvas(); r.drawFrame(); }).observe(el);
        setTimeout(() => { el.classList.add('rive'); run(); }, 700); // el fundido inicial ya terminó
      },
      onLoadError: () => canvas.remove(),
    });
  }
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; all.forEach((o) => o.run()); }).observe(hero);
}
