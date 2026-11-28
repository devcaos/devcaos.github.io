# Plan: feat/revision-final (tarea 5, escenario E5)

Parte de `main` en `85606f9`. Modelo: Claude Opus 5.5. Sin `critico-de-planes` (tarea pequeña); sí `revisor`.

## Qué hace (para el usuario)
- La web aparece bien en buscadores (`robots.txt`, `sitemap.xml`, URL canónica) y tiene icono de pestaña (favicon SVG con las iniciales).
- Al compartir el enlace (LinkedIn, WhatsApp...) sale una tarjeta con título, descripción e imagen (Open Graph). La imagen se genera desde HTML con `npm run og`.
- Pruebas de diseño también en un móvil emulado (Pixel 7: táctil, densidad de píxeles), que era un Low pendiente de la PR #2.
- Dos scripts para repetir las mediciones con la red real, fuera de CI: `npm run lighthouse [-- URL]` (3 ejecuciones, mediana, umbrales de E5) y `npm run links` (enlaces externos).

## Terminado (medible)
- [ ] Lighthouse móvil (mediana de 3) en local y en https://devcaos.github.io/ tras el merge: Rendimiento ≥ 90, Accesibilidad ≥ 95, Buenas prácticas ≥ 95, SEO ≥ 95; LCP ≤ 2,5 s; CLS ≤ 0,1.
- [ ] `robots.txt` (text/plain, con Sitemap), `sitemap.xml`, `favicon.svg` (image/svg+xml) y `og.png` (1200x630) se sirven con 200.
- [ ] Ninguna petición con error ni error en consola al cargar.
- [ ] Sin scroll horizontal a 320, 390, 1366 y 1920 px (ya cubierto) y tests de diseño también en el proyecto móvil.
- [ ] `npm run links`: 0 enlaces externos rotos (LinkedIn solo se lista).

## Fuera
Textos finales y declaración de uso de IA (tarea 6).

## Tamaño estimado
~300 líneas con tests y scripts.

## Parte que escribe Luis
No aplica (`docs/decisiones.md`).
