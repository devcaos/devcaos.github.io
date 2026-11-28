# Plan: feat/nucleo (tarea 1, escenarios E1 y E7)

Parte de `main` en `11ebb5f`. Modelo: Claude Opus 5.5 (hilo principal). Revisión: `revisor` (Opus) + revisión cruzada con Gemini 4 Hydrogen (alto) vía `delegate_task`, solo lectura.

## Qué hace (para el usuario)
https://devcaos.github.io muestra la primera pantalla: nombre, "Estudiante de Desarrollo de Aplicaciones Multiplataforma (DAM)", que busca prácticas (FCT) y un enlace visible a GitHub. Cada push a `main` publica la web sola.

## Archivos
- `index.html`: una sola página; `<main>` con la sección de inicio (el `<header>` con navegación llega en la tarea 3) (`h1`, estudios, frase de prácticas, enlace a GitHub). Metas: `lang="es"`, viewport, `description`, `color-scheme`.
- `src/styles.css`: fuentes del sistema (sin descargar fuentes), tamaños en `rem` con `clamp()`, líneas ≤ 60ch, modo claro/oscuro con `prefers-color-scheme` y `color-scheme` (sin `light-dark()`, que aún no es Widely available).
- `package.json` (+ lock): Vite, Prettier, ESLint, html-validate, Playwright. Scripts `dev`, `build`, `preview`, `lint`, `format`, `test`, `check`.
- `eslint.config.js`, `.htmlvalidate.json`, `.prettierignore`, `playwright.config.js`, `.gitattributes` (`eol=lf`, para que Prettier no falle en Windows).
- `tests/nucleo.spec.js`: tests de E1, E7 y scroll horizontal.
- `.github/workflows/ci.yml`: un solo workflow; job `check` (con Chromium para Playwright) y job `deploy` a GitHub Pages con `needs: check`, solo en push a `main`. Node desde `.nvmrc` (24); `engines` ≥ 22.13.
- `README.md` (inglés): qué es, comandos, enlace.
- Docs: `PLAN.md` (Para retomar), `docs/frictions.md`.

## Pasos
1. Herramientas y `npm run check` vacío pero en verde.
2. HTML y CSS de la primera pantalla.
3. Tests de E1, E7 y scroll horizontal.
4. CI y despliegue; activar GitHub Pages con origen "GitHub Actions" (`gh api`).
5. Revisión (`revisor` + Gemini), arreglos, merge y comprobación del enlace público.

## Terminado (medible)
- [ ] `npm run check` pasa en local y en CI.
- [ ] E1: con 390x844 y 1366x768, el `h1` contiene "Luis Miguel Castel Osuna" y están visibles sin scroll el texto "Desarrollo de Aplicaciones Multiplataforma" y la palabra "prácticas".
- [ ] E7: con 390x844, el enlace con `href="https://github.com/devcaos"` está visible sin scroll.
- [ ] Sin scroll horizontal (`scrollWidth <= clientWidth`) a 320, 390, 1366 y 1920 px de ancho.
- [ ] Tras el merge, `https://devcaos.github.io/` responde 200 y contiene el `h1`.
- [ ] `https://devcaos.github.io/haunted-repo/` sigue respondiendo 200.

## Casos límite
- Texto al 200 % (zoom): sin tamaños de letra en `px`.
- Modo oscuro del sistema: contraste ≥ 4.5:1 en texto normal (se mide en la tarea 5 con Lighthouse).
- Pantallas de 320 px (WCAG Reflow).

## Fuera
Navegación a otras secciones (tarea 3), proyectos (2), CV (4), SEO y vista previa al compartir (5).

## Tamaño estimado
~250 líneas propias (sin `package-lock.json`), tests incluidos. No hace falta partir.

## Cambios tras el `critico-de-planes`
- Despliegue dentro del mismo workflow, detrás de `check`.
- E1 y E7 con `toBeInViewport({ ratio: 1 })`.
- Node fijado; `git add --renormalize`; Pages ya estaba activo en modo "rama": se cambia a "GitHub Actions" con `PUT`.
- No aceptado: usar `light-dark()`. La guía de Google lo marca aún como Newly available (consultado el 2026-11-28); la media query funciona en todos.

## Parte que escribe Luis
No aplica (`docs/decisiones.md`).
