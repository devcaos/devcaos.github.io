# Plan: feat/cv-ingles (tarea 8, escenario E6 en las dos versiones)

Parte de `main` en `a98d99a`. Sí de Luis el 2026-11-28 ("sí lo hacemos"). Sin `critico-de-planes` (tarea pequeña, como la 4); sí `revisor`. El texto inglés del CV lo confirma Luis antes del merge (es su CV).

## Qué hace (para el usuario)
En `/en/` los dos botones de CV descargan un CV en inglés (`/cv-en.pdf`), sin la nota "in Spanish". La imagen al compartir `/en/` está en inglés (`/og-en.png`). `/` no cambia.

## Cómo
- `cv/cv.css` nuevo: el CSS que hoy está dentro de `cv/cv.html`, compartido. `cv/cv.html` solo lo enlaza (el CV español no cambia de texto).
- `cv/cv-en.html` nuevo: mismo diseño, texto traducido sin añadir ni quitar datos. Misma fuente (Inter).
- `scripts/build-cv.mjs` genera los dos PDF (`public/cv.pdf`, `public/cv-en.pdf`). `scripts/build-og.mjs` genera `og.png` y `og-en.png`.
- `en/index.html`: botones a `/cv-en.pdf` con `download="CV-Luis-Miguel-Castel-Osuna-EN.pdf"` y texto "Download CV (PDF)"; `og:image` y `og:image:alt` en inglés.
- `scripts/check-links.mjs` también lee `cv/cv-en.html`.

## Terminado (medible)
1. `/cv-en.pdf` responde 200 con `application/pdf`, empieza por `%PDF-` y pesa más de 10 KB.
2. Los dos botones de `/en/` apuntan a `/cv-en.pdf` y el de la primera pantalla se ve entero a 390x844; en `/` siguen apuntando a `/cv.pdf`.
3. El texto del PDF inglés no tiene teléfono (misma expresión regular) y su único email es el de la web, y también el de `cv/cv-en.html`.
4. "PDF al día": cada línea de `cv/cv-en.html` está en `public/cv-en.pdf` (y lo mismo para el español, como hoy).
5. El CV inglés cabe en una página A4 y no se corta texto (`.main` sin desbordar, 1 página).
6. `/og-en.png` responde 200 con 1200x630 y `/en/` lo declara; `/` sigue con `og.png`.
7. Sin palabras españolas de la lista de E8 en el texto de `cv-en.html` (mismo test que la página).
8. `npm run check` pasa; `npm run links` sin enlaces rotos.

## Casos límite
- El inglés es más largo que el español en algunas frases: el test 5 lo detecta.
- Extraer el CSS no debe cambiar el CV español: el test "PDF al día" y una mirada al PDF.
- El texto de `cv/cv.html` y `cv/cv-en.html` debe decir lo mismo: se compara a mano al traducir y lo revisa Luis.

## Fuera de alcance
Otros idiomas, CV distinto por puesto, cambiar el diseño del CV.

## Tamaño estimado con tests
~300 líneas (el CV inglés ~190, scripts y tests ~80, docs ~30). Salió de ~590 (el CV inglés repite el marcado del español y los tests de E6 se reescribieron en bucle); sigue lejos del corte de ~900, no hace falta partir la PR.

## Docs que cambian
`docs/idea.md` (E6: se cumple para los dos PDF), `docs/decisiones.md`, `PLAN.md`, `README.md` (`npm run cv` y `npm run og` generan las dos versiones), `docs/frictions.md` si hay.
