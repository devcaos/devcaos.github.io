# Plan: versión en inglés (tarea 7, rama `feat/version-ingles`)

Estado: **aprobado por Luis el 2026-11-28** (plan completo y cambio del enlace del perfil), tras la revisión de `critico-de-planes`. El CV en inglés (tarea 8) pide otro sí.

## Por qué
El perfil de GitHub está en inglés y busca "internships and junior opportunities, remote included". La web está solo en español. Luis quiere llegar a empresas de España y remotas (2026-11-28).

## Qué hace falta aprobar (un solo sí)
1. Descongelar `PLAN.md` ("a partir de aquí, solo textos") y añadir la tarea 7 (y la 8 si se hace el CV).
2. Cambiar `docs/idea.md`: escenario E8, quitar "Versión en inglés" de fuera de alcance.
3. Cambiar `CLAUDE.md`: "Textos de la web: español" pasa a "español e inglés".
4. Apuntarlo todo en `docs/decisiones.md`. La aprobación en bloque de las tareas 1-6 no cubre esto.

## Mecanismo
- `/` sigue en español (el enlace ya compartido no cambia). `/en/` es una página HTML aparte con el mismo CSS y la misma estructura. Mismos `id` de ancla (`#proyectos`, `#tecnologias`, `#contacto`) para que los tests y el diseño se reutilicen.
- Enlace de idioma: `<a href="/en/" hreflang="en" lang="en">English</a>` (y `Español` en la inglesa), fuera de la lista de "Secciones". Sin JavaScript y sin redirección automática por idioma del navegador.
- `<html lang>` correcto; `hreflang` es/en/x-default y `canonical` propio en cada página; `sitemap.xml` con las dos URL.
- Vite con dos entradas (`vite.config.js` nuevo). Antes de escribirlo, consultar la documentación actual de Vite 8 (puede ser `build.rolldownOptions.input` y no `rollupOptions`).
- Nada de librerías de traducción.

## Frases fijas de la primera pantalla en inglés
Se fijan con Luis antes de programar. El texto de `/en/` es traducción de lo ya contrastado en español, sin afirmaciones nuevas. No se añade "remote" a la web (el español no lo dice; el perfil sí). Se pueden explicar siglas ("DAM", "FCT") sin añadir datos.
Propuesta: "Multiplatform App Development (DAM) student", "looking for an internship". El test busca "DAM" y "internship".

## Criterios de aceptación (medibles)
1. `/en/` responde 200; `<html lang="en">` en `/en/`, `lang="es"` en `/`.
2. Test "E8 same structure": mismo número de secciones, tarjetas de proyecto y tecnologías en las dos páginas, y el mismo conjunto de `href` externos (los de E4 exactos).
3. **Todos** los specs existentes (nucleo, contacto, proyectos, mejoras, textos, cv, revision) corren sobre las dos páginas con una tabla `pages = [{path, lang, strings}]` compartida. `testMatch` del proyecto `mobile` se amplía si se crea un spec nuevo.
4. El enlace de idioma está en la primera pantalla a 390x844. Plan B si a 320 px la cabecera no cabe en una fila: mover el enlace al bloque de inicio por debajo de 40rem. Sin scroll horizontal a 320, 390, 1366 y 1920 px. Prueba con fuente ancha desde el primer commit.
5. `hreflang` (es, en, x-default) y `canonical` propio en cada página; `sitemap.xml` lista `/` y `/en/` (el test de `revision.spec.js` se amplía).
6. Lighthouse móvil, mediana de 3, en `/` y en `/en/`: Rendimiento ≥ 90, Accesibilidad ≥ 95, Buenas prácticas ≥ 95, SEO ≥ 95, LCP ≤ 2,5 s, CLS ≤ 0,1 (umbrales de E5; se apuntan las cifras reales).
7. Sin palabras españolas en `/en/`: test con lista corta y límites de palabra ("prácticas", "Estudiante", "Proyectos", "Reto técnico", "Descargar"). El test mira solo el texto visible (`innerText`), distinguiendo mayúsculas (así no falla con `#proyectos` en los `href`). Nada de regex de tildes: "Río", "Córdoba", "Jaén" son legítimos.
8. Metadatos al compartir en `/en/`: `og:locale=en_US`, `og:locale:alternate=es_ES` (y al revés, como en `index.html`), título, descripción y `og:image:alt` en inglés. La imagen sigue con texto español hasta la tarea 8.
9. `npm run check` y `npm run links` pasan, y `lint` y `check-links` incluyen `en/index.html`. `/en/` responde 200 en el enlace público tras el despliegue.

## Texto de E8 (para `docs/idea.md`)
| E8 | "Prefiero leerlo en inglés (o en español)" | Misma web en `/en/`; enlace de cambio de idioma en las dos páginas | `/en/` responde 200 con `lang="en"`; la primera pantalla a 390x844 y 1366x768 tiene el nombre, "DAM" e "internship"; mismos `href` de E4; el enlace de idioma está en la primera pantalla; sin palabras españolas de la lista; `hreflang` y `canonical` correctos |

## Casos límite
- Cabecera móvil con un enlace más (costó 2 rondas de CI en la 5b): ver criterio 4.
- Anclas con cabecera fija: el salto no tapa el título en `/en/` (test existente, ampliado).
- Botón de CV en `/en/` tras la PR A: "Download CV (PDF, in Spanish)" con `hreflang="es"` apuntando a `/cv.pdf`.

## Fuera de alcance
Redirección automática por idioma, librería de traducción, más idiomas, traducir los README de los proyectos, blog.

## Cómo se parte (tamaño estimado con tests)
- **PR 0, solo docs (~40 líneas):** `idea.md`, `decisiones.md`, `PLAN.md`, `CLAUDE.md`, este plan. Se aprueba primero.
- **PR A, página en inglés (estimada en ~550-650 líneas; salió de ~950, por encima del corte de 900), partida en dos el 2026-11-28:** **A1** (PR #14, ~430 líneas, casi todo reindentado): los 7 specs iteran sobre `tests/pages.js`, hoy solo con la página española, y la web no cambia. **A2:** `en/index.html`, enlace de idioma, `vite.config.js`, `hreflang`, sitemap, `lint` y `check-links`, `tests/idiomas.spec.js` y la entrada `en` en `pages.js`. En A2, E1 solo se comprueba en `es` y el equivalente en inglés se llama E8 (CLAUDE.md pide el número del escenario en el nombre).
- **Tarea 8, CV en inglés (~250 líneas), con su propio sí:** `cv/cv-en.html`, `build-cv.mjs` por idioma, `public/cv-en.pdf`, `build-og.mjs` en inglés, tests (sin teléfono, solo el email de la web, PDF al día por idioma). Duplica el mantenimiento del CV; por eso se decide aparte.

## Docs que cambian
`idea.md` (frase, "Escenarios (8)", "Piezas" con `en/index.html`, E8, checklist de terminado), `decisiones.md` (decisión nueva; actualizar la fila del 2026-11-28 sobre el enlace del perfil si cambia), `PLAN.md` ("Para retomar" y tareas), `CLAUDE.md`, `README.md` (hoy dice "The site is in Spanish."; entra siempre en la PR A), `docs/frictions.md` si hay fricciones.

## Fuera del repo (aprobado; se hace cuando `/en/` esté publicada)
Cambiar el enlace del README del perfil (`devcaos/devcaos`) a `https://devcaos.github.io/en/`, porque ese perfil está en inglés.
