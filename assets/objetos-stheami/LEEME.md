# Objetos STHEAMI del hero

- Dibujo: `src/data/hero-objects.ts` (fuente única). En el sitio se anima con SVG y CSS (`src/components/home/Hero.astro`).
- Versión Rive (no se usa en el sitio): `objetos-stheami.riv`. Un artboard `objetos`, máquina `Luz`; el view model tiene `cual` (1 a 7) y `on`.
- Archivo editable en Rive: https://editor.rive.app/file/untitled/2754247 (cuenta del colegio).

Para regenerarlo: abrir Rive con un archivo nuevo y, desde esta carpeta, `node --experimental-strip-types svg.mjs`, `python3 build.py` y `python3 exp.py` (deja `objetos.riv`).
`build.py` borra los artboards del archivo abierto: úselo solo en un archivo destinado a esto.

El plan gratuito de Rive incluye una marca de agua: al arrancar tapa cada objeto con un fondo negro y el logo de Rive. No se debe quitar ni esconder,
por eso el sitio no usa este archivo. Con un plan de pago de Rive se puede exportar sin marca y volver a conectarlo (runtime en el commit 51a11e3).
