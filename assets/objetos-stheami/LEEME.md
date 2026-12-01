# Objetos STHEAMI del hero

- Dibujo: `src/data/hero-objects.ts` (fuente única; también lo usa el SVG de respaldo).
- Animación: `src/assets/rive/objetos-stheami.riv`. Un artboard `objetos`, máquina `Luz`; el view model tiene `cual` (1 a 7) y `on`.
- Archivo editable en Rive: https://editor.rive.app/file/untitled/2754247 (cuenta del colegio).

Para regenerarlo: abrir Rive con un archivo nuevo y, desde esta carpeta, `node --experimental-strip-types svg.mjs`, `python3 build.py` y `python3 exp.py` (deja `objetos.riv`).
`build.py` borra los artboards del archivo abierto: úselo solo en un archivo destinado a esto.

El plan gratuito de Rive exporta un solo artboard e incluye su marca (`Watermark`) dentro del archivo; no la quite.
