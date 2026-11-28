# Plan: feat/mejoras-critica (tarea 5b, mejoras de la revisión de diseño)

Parte de `main` en `02d3a4a`. Modelo: Claude Opus 5.5. Origen: informe del hilo "Crítico artístico del portfolio" (Gemini 3.8 Flash). Luis aprobó aplicar las propuestas "con sentido y base sólida" (2026-11-28). Qué se aplica y qué se rechaza: `docs/decisiones.md`.

## Qué cambia (para el usuario)
1. "Inglés C1 acreditado (CEALM, Universidad de Jaén)" en la primera pantalla (dato del CV).
2. Tecnologías con títulos sin tono de excusa y sin afirmar un dominio no respaldado.
3. Escritorio: las 3 tarjetas de proyectos en una fila (antes 2 + 1 con hueco).
4. Móvil: los dos botones de la primera pantalla a ancho completo.
5. Móvil: cabecera en una fila desde 320 px con cualquier fuente del sistema. En móvil se quita el enlace "Luis Miguel" de la cabecera (el nombre es el titular de justo debajo). Primera versión: solo reducía tamaños y en la CI (Linux, fuente más ancha) volvía a dos filas.
6. Flecha ↗ en los enlaces externos de los proyectos, oculta a lectores de pantalla.
7. "Inglés C1" en la imagen al compartir.
8. Workflow: botón "Run workflow" (`workflow_dispatch`) para volver a desplegar sin commit (el despliegue de la PR #6 falló por un error de GitHub).

## Terminado (medible)
- [ ] C1 entero en la primera pantalla a 390x844 y 1366x768.
- [ ] A 1366 px, las 3 tarjetas tienen el mismo `top`.
- [ ] A 320 y 390 px, los dos botones miden lo mismo.
- [ ] A 320 y 390 px, la cabecera mide ≤ 56 px y el enlace "Contacto" se ve.
- [ ] 7 flechas con `aria-hidden="true"`; los nombres accesibles de los enlaces no cambian.
- [ ] Tests anteriores en verde; Lighthouse en el enlace público tras el merge con los umbrales de E5.

## Tamaño estimado
~200 líneas con tests.

## Parte que escribe Luis
No aplica (`docs/decisiones.md`).
