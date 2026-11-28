# Plan: feat/proyectos (tarea 2, escenario E2)

Parte de `main` en `68f8f89`. Modelo: Claude Opus 5.5. Datos de los proyectos: README de cada repo (resumidos por un subagente Haiku de solo lectura) y CV de Luis. Sin `critico-de-planes` (tarea pequeña que repite el patrón de la tarea 1); sí `revisor`.

## Qué hace (para el usuario)
Debajo de la primera pantalla, una sección "Proyectos" con 3 tarjetas (Haunted Repo, Duly, mcp-bedrock-bridge): qué hace, contexto, reto técnico, tecnologías y enlaces a código, demo y vídeo cuando existen.

## Archivos
- `index.html`: `<section id="proyectos">` con 3 `<article class="project">`.
- `src/styles.css`: rejilla adaptable (`grid` + `minmax(min(100%, 20rem), 1fr)`), tarjetas y etiquetas.
- `tests/proyectos.spec.js`: tests de E2.
- Docs: `PLAN.md`, `docs/frictions.md`.

## Terminado (medible)
- [ ] 3 tarjetas, cada una con `h3`, un párrafo "Reto técnico" no vacío y un enlace a `https://github.com/devcaos/<repo>`.
- [ ] Enlaces de demo y vídeo: Haunted Repo y Duly. mcp-bedrock-bridge sin demo ni vídeo (no existen).
- [ ] Todos los enlaces externos de las tarjetas responden 2xx/3xx (comprobado con la red real, fuera de CI).
- [ ] Ninguna etiqueta de tecnología con barra o porcentaje.
- [ ] Lighthouse móvil sobre la versión construida: Rendimiento ≥ 90 y Accesibilidad ≥ 95.
- [ ] Los tests de la tarea 1 siguen pasando; sin scroll horizontal a 320-1920 px.

## Fuera
Navegación (tarea 3), tecnologías globales (3), CV (4).

## Tamaño estimado
~220 líneas con tests.

## Parte que escribe Luis
No aplica (`docs/decisiones.md`).
