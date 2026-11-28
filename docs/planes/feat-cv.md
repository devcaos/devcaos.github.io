# Plan: feat/cv (tarea 4, escenario E6)

Parte de `main` en `cc917c5`. Modelo: Claude Opus 5.5. Sin `critico-de-planes` (tarea pequeña); sí `revisor`.

## Qué hace (para el usuario)
Botón "Descargar CV (PDF)" en la primera pantalla y en Contacto. El PDF es la opción A del CV de Luis, sin teléfono, con el email de la web y con LinkedIn.

## Cómo
- El PDF original se generó con Chrome desde HTML (metadatos: `HeadlessChrome`, `Skia/PDF`) y sus fuentes son Type3, que no se pueden reutilizar para escribir texto nuevo. Tapar el teléfono en el PDF (redacción) dejaría texto con otra fuente.
- Por eso se rehace el CV en `cv/cv.html` con el mismo diseño y la misma fuente (Inter, paquete `@fontsource/inter`, licencia OFL) y se genera con `npm run cv` (`scripts/build-cv.mjs`, Chromium de Playwright) en `public/cv.pdf`. Vite lo publica en `/cv.pdf`.
- Texto: el del CV de Luis palabra por palabra, salvo el bloque de contacto (sin teléfono, email de la web, LinkedIn añadido).

## Terminado (medible)
- [ ] `/cv.pdf` responde 200 con `application/pdf`, empieza por `%PDF-` y pesa más de 10 KB.
- [ ] El enlace del CV está entero en la primera pantalla a 390x844 y también en Contacto.
- [ ] El texto del CV no tiene ningún teléfono (expresión regular) y su único email es el de la web (test sobre `cv/cv.html`; comprobado también sobre el texto del PDF con PyMuPDF: 0 teléfonos, 1 email).
- [ ] Tests anteriores en verde.

## Riesgo conocido
`public/cv.pdf` es un archivo generado que se sube al repo: si alguien edita `cv/cv.html` y no ejecuta `npm run cv`, el PDF se queda viejo. Se documenta en el README.

## Tamaño estimado
~330 líneas con tests (el CV en HTML ocupa ~300).

## Parte que escribe Luis
No aplica (`docs/decisiones.md`).
