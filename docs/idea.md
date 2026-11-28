# Idea (SPEC)

Una página. Es lo que se congela: cambiar un escenario o el mecanismo central es una decisión con fecha en `docs/decisiones.md` y el "sí" de Luis, no un ajuste. Modelo: el `SPEC.md` de Duly, cuyos escenarios no cambiaron en todo el proyecto.

## En una frase
Portfolio personal estático, en español e inglés, de Luis Miguel Castel Osuna (1.º de DAM), para que reclutadores y empresas vean en pocos segundos quién es, qué ha construido y cómo contactarle para prácticas y FCT.

## Problema
Un reclutador dedica poco tiempo a cada candidato (las guías hablan de unos 30 segundos; cifra orientativa, sin estudio detrás) y suele mirar antes GitHub, LinkedIn y el CV que una web. La web tiene que ser un punto de entrada rápido a esas tres cosas y a los proyectos, no un fin en sí misma. Fuentes: `docs/decisiones.md`, bajo la tabla.

## Escenarios (8)
Frases que diría un reclutador real. Aprobadas por Luis el 2026-11-28.

| # | El usuario dice o hace | El producto hace | Terminado cuando (medible) |
|---|---|---|---|
| E1 | "¿Quién es esta persona y qué estudia?" | La primera pantalla muestra nombre, "Estudiante de DAM" y que busca prácticas | Con 390x844 y 1366x768, el `h1` con el nombre, la línea de estudios y la palabra "prácticas" están dentro de la primera pantalla sin hacer scroll (test de Playwright) |
| E2 | "¿Qué ha construido de verdad?" | Sección Proyectos: una tarjeta por proyecto con qué hace, reto técnico y enlaces a código y demo | 3 tarjetas (Duly, Haunted Repo, mcp-bedrock-bridge); cada una con enlace al código y, si existe, a la demo; todos los enlaces externos responden 2xx/3xx |
| E3 | "¿Con qué tecnologías trabaja?" | Lista corta de tecnologías usadas de verdad | Como mucho 12 elementos, ninguna barra ni porcentaje de nivel, cada una aparece en el CV o en un repo público |
| E4 | "¿Cómo le escribo?" | Contacto: email, GitHub y LinkedIn | Los 3 `href` son exactamente `mailto:lmcastel.devcaos@gmail.com`, `https://github.com/devcaos` y `https://www.linkedin.com/in/luis-miguel-castel-osuna-259518452/` (test); GitHub responde 2xx; LinkedIn bloquea peticiones automáticas (código 999), así que se comprueba solo el `href` exacto; la sección está a 1 clic desde la primera pantalla |
| E5 | "¿Puedo verlo en el móvil?" | Diseño adaptable, rápido y accesible | Sin scroll horizontal a 390, 1366 y 1920 px; Lighthouse móvil (mediana de 3): Rendimiento ≥ 90, Accesibilidad ≥ 95, Buenas prácticas ≥ 95, SEO ≥ 95; LCP ≤ 2,5 s, CLS ≤ 0,1 |
| E6 | "¿Tiene un CV que pueda descargar?" | Botón que descarga el CV en PDF | El enlace responde 200 con `application/pdf`; el texto del PDF no tiene ningún número de teléfono (expresión regular `(\+34)?\s?[6-9](\s?\d){8}`, sin escribir el número real en el repo) y su único email es el de la web; lo mismo en `/en/` con `/cv-en.pdf` (CV en inglés) |
| E7 | "¿Dónde está su código?" | Enlace a GitHub visible desde la primera pantalla | Con 390x844 el enlace a `github.com/devcaos` está en la primera pantalla sin scroll |
| E8 | "Prefiero leerlo en inglés (o en español)" | Misma web en `/en/`; enlace de cambio de idioma en las dos páginas | `/en/` responde 200 con `lang="en"`; la primera pantalla a 390x844 y 1366x768 tiene el nombre, "DAM" e "internship"; mismos `href` de E4; en `/` y en `/en/` el enlace de idioma está en la primera pantalla a 390x844; el texto visible de `/en/` no contiene "prácticas", "Estudiante", "Proyectos", "Reto técnico" ni "Descargar" (distingue mayúsculas); `hreflang` es→`/`, en→`/en/`, x-default→`/` y `canonical` de cada página apuntando a sí misma |

E2-E7 se cumplen en `/` y en `/en/` (E1 en `/`; su equivalente en inglés es E8).

E1 es el núcleo: la primera tarea de `PLAN.md` es que funcione en el enlace público.

## Piezas
- `index.html` (español) y `en/index.html` (inglés): una sola página cada una, con secciones Inicio, Proyectos, Tecnologías y Contacto. Entrada: nada. Salida: HTML estático.
- `src/styles.css`: estilo tipográfico limpio, objetivo Baseline Widely available.
- `public/cv.pdf` y `public/cv-en.pdf`: CV descargable en español y en inglés (opción A de Luis, sin teléfono, email de la web), generados desde `cv/cv.html` y `cv/cv-en.html` con el CSS común `cv/cv.css`.
- Tests (Playwright): comprueban los escenarios en el navegador sobre la versión construida.
- Despliegue: GitHub Actions publica `dist/` en GitHub Pages en cada push a `main`.

## La demo
La demo pública es el producto: https://devcaos.github.io es el portfolio entero.

## Fuera de alcance
- Blog.
- Backend o base de datos (GitHub Pages solo sirve archivos estáticos).
- Formulario de contacto propio (contacto por enlaces).
- Panel de edición o CMS.
- Ilustraciones, imágenes generadas y foto (decisión del 2026-11-28).

## Checklist de terminado (del proyecto)
- [x] E1-E7 pasan en el enlace público. (Lighthouse 99/100/100/100 en el enlace público; E1-E7 en `npm run check`; enlaces: `npm run links`, 0 rotos. 2026-11-28)
- [x] `npm run check` pasa en `main` y en CI. (123 tests; CI en verde en `main`, 2026-11-28)
- [x] La web declara que se construyó con ayuda de IA.
- [x] Cada afirmación sobre un proyecto está contrastada con su repo. (tarea 6, PR #9)
- [x] E8 pasa en el enlace público (`/en/`, con CV e imagen al compartir en inglés). (PR #15 y #17; `/en/` 200, 123 tests, Lighthouse 100/100/100/100, 2026-11-28)

## Requisitos (concurso o enunciado)
No aplica: proyecto personal, sin bases ni enunciado. No hay herramienta obligatoria.

## Riesgos
| Riesgo | Probabilidad | Qué hacemos |
|---|---|---|
| Publicar datos personales de más (teléfono, email personal) | Media | El CV publicado se edita sin teléfono y con el email de la web; el revisor lo comprueba |
| Afirmar algo de un proyecto que el repo no respalda | Media | Tarea 6: cada frase contrastada con su repo |
| Lighthouse varía entre ejecuciones | Media | Se mide 3 veces y se toma la mediana |
| Un enlace externo deja de funcionar | Baja | Se comprueba en la revisión final con la red real; no en CI, para no depender de webs ajenas |
