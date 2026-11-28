# PLAN

Estado del proyecto. Lo actualiza el agente que escribe el código, en la misma PR de cada cambio. Es la única memoria entre hilos: T3 Code no guarda nada entre ellos. Aquí va el **estado**; las **reglas** van en `CLAUDE.md` / `AGENTS.md`, la idea en `docs/idea.md` y los motivos en `docs/decisiones.md`.

Se planifica **por tareas, en orden**. Solo hay fechas oficiales; nada de fechas internas, horas ni porcentajes.

## Fechas oficiales
| Qué | Fecha | Fuente |
|---|---|---|
| Entrega | No hay (proyecto personal) | Luis, 2026-11-28 |
| Demo viva y gratis | Indefinida (GitHub Pages no caduca) | Luis, 2026-11-28 |

Modo: ligero (motivo en `docs/decisiones.md`).

## Presupuesto
- Plan del agente: Claude (suscripción de Luis), sin fecha de fin conocida (supuesto). Uso semanal: sin medir (página Usage de T3 Code). Cada subagente gasta aparte.

## En curso
- Nada. Tareas 1-8 hechas.

## Siguientes (en orden)
1. [x] Núcleo (E1, E7): `npm run check`, CI, despliegue en GitHub Pages y primera pantalla con nombre, estudios y enlace a GitHub en https://devcaos.github.io — terminado: el enlace público responde 200; tests de E1 y E7 pasan a 390x844 y 1366x768; sin scroll horizontal a 390 px — tamaño estimado con tests: ~250 líneas
2. [x] Proyectos (E2): tarjetas de Duly, Haunted Repo y mcp-bedrock-bridge — terminado: 3 tarjetas, cada una con enlace al código (y a la demo si existe); Lighthouse móvil Rendimiento ≥ 90 y Accesibilidad ≥ 95 — tamaño estimado con tests: ~200 líneas
3. [x] Tecnologías (E3) y contacto (E4) — terminado: ≤ 12 tecnologías sin barras de nivel; email, GitHub y LinkedIn a 1 clic desde la primera pantalla — tamaño estimado con tests: ~150 líneas
4. [x] CV descargable (E6) — terminado: `/cv.pdf` responde 200 con `application/pdf`, sin teléfono y con el email de la web — tamaño estimado con tests: ~60 líneas
5. [x] Revisión final (E5): móvil, rendimiento, SEO básico y vista previa al compartir; añadir `public/robots.txt` y favicon (Lighthouse del 2026-11-28: SEO 91 por `robots.txt`, Buenas prácticas 96 por un error 404 en consola) — terminado: umbrales de E5 en el enlace público; enlaces externos responden — tamaño estimado con tests: ~100 líneas

5b. [x] Mejoras de la revisión de diseño (crítico Gemini, aprobado por Luis el 2026-11-28) — terminado: criterios de `docs/planes/feat-mejoras-critica.md` cumplidos; despliegue en verde y Lighthouse en el enlace público 99/100/100/100 — tamaño estimado con tests: ~200 líneas

6. [x] Textos finales: cada afirmación contrastada con su repo y declaración de uso de IA en la web — terminado: criterios de `docs/planes/feat-textos-finales.md` — ~40 líneas con tests

— Descongelado el 2026-11-28 por decisión de Luis (web bilingüe, ver `docs/decisiones.md`) —

7. [x] Página en inglés `/en/` (E8): criterios en `docs/planes/feat-version-ingles.md`; PR 0 de docs (#13), luego PR A partida en A1 (tests por idioma, #14) y A2 (página `/en/`) porque salió de ~950 líneas con tests
8. [x] CV en inglés: `cv-en.pdf`, imagen `og` en inglés — sí de Luis el 2026-11-28; plan en `docs/planes/feat-cv-ingles.md`; PR #17; Luis confirmó el texto inglés del CV

## Pendientes (Low, ideas, después de entregar)
- Revisor PR #15: sin Low abiertos (los 6 se corrigieron en `d5077ad`); su informe está como comentario en la PR.
- Low (revisor PR #17): `npm run cv` regenera siempre los dos PDF y git ve cambiado el que no se tocó (se descarta con `git checkout public/<pdf>`); aceptar un argumento `es`/`en` si molesta.
- Low (revisor PR #1): `docs/como-trabajamos.md` cita rutas de la plantilla (`3-repo/`, `6-opcional/`, `CHANGELOG.md`) que no existen en este repo.
- Low (revisor PR #2): `deploy` vuelve a construir en vez de reutilizar el `dist/` de `check` (mismo commit y lockfile; opcional).
- Low (revisor PR #4): los README de duly y mcp-bedrock-bridge no dicen que se hicieran con agentes de IA; añadirlo o tenerlo en cuenta en la tarea 6.
- Low (revisor PR #5): el test "PDF al día" solo mira en un sentido; si se borra una frase de `cv/cv.html` sin regenerar, no lo detecta (el teléfono sí lo detecta el test de privacidad).
- Low (revisor PR #6): solo hay favicon SVG; Safari antiguo puede pedir `/favicon.ico` y recibir 404. Añadir un `apple-touch-icon` PNG si se quiere.
- Modern Web Guidance: probado el 2026-11-28 en una carpeta aparte. Es el paquete oficial de GoogleChrome y se usa con `npx -y modern-web-guidance@latest search|retrieve|legacy-scan`, sin instalar nada en el repo. Instalar su skill (`install`) solo si hace falta.

## Hecho
- [x] Arranque: plantilla copiada y rellenada — PR #1
- [x] Tarea 1, núcleo: primera pantalla publicada en https://devcaos.github.io — PR #2
- [x] Tarea 2, proyectos: 3 tarjetas con textos contrastados con cada README — PR #3
- [x] Tarea 3, navegación, tecnologías y contacto — PR #4
- [x] Tarea 4, CV rehecho en HTML y descargable, sin teléfono — PR #5
- [x] Tarea 5, robots, sitemap, favicon, vista previa, proyecto móvil y scripts de medición — PR #6
- [x] Tarea 5b, mejoras de la revisión de diseño (inglés C1, rejilla de 3 tarjetas, cabecera móvil, títulos de tecnologías) — PR #7
- [x] Cierre de 5b y corrección de dos frases del CV — PR #8
- [x] Tarea 6, textos finales y declaración de uso de IA en la web — PR #9
- [x] Perfil de GitHub: campo web, descripción y topics del repo, enlace en el README del perfil (`devcaos/devcaos`, PR #1)
- [x] Revisión final y cierre del desarrollo — PR #11
- [x] Decisión del enlace al perfil de GitHub apuntada en `docs/decisiones.md` — PR #12
- [x] Tarea 7, web bilingüe: decisión y plan (PR #13), tests por idioma (PR #14), página `/en/` (PR #15) y enlace del perfil a `/en/` (`devcaos/devcaos` PR #2)
- [x] Cierre de la tarea 7 — PR #16
- [x] Tarea 8, CV en inglés (`/cv-en.pdf`) e imagen al compartir en inglés (`/og-en.png`) — PR #17
- [x] Cierre de la tarea 8 — PR #18

## Para retomar
- Fecha y hora: sáb 28 nov 2026 (web bilingüe con CV en inglés publicada)
- `main` = merge de la PR #18 (su padre es `6f4f6e8`, merge de la PR #17). Hechas las tareas 1-8. Sin otras PR abiertas.
- Última verificación (2026-11-28, tras el despliegue de la PR #17): CI y despliegue en verde; 123 tests; en el enlace público `/en/`, `/cv-en.pdf` (`application/pdf`), `/cv.pdf`, `/og-en.png` y `/og.png` responden 200; `/en/` enlaza `/cv-en.pdf` y `og-en.png`; `npm run links`: 12 enlaces, 0 rotos; Lighthouse (mediana de 3) en `/en/`: 100/100/100/100, LCP 905 ms, CLS 0.
- En curso: nada.
- No hecho o roto: nada en la web. Dos fricciones de proceso siguen abiertas en `docs/frictions.md` (cambio de modelo del hilo; worktree del hijo de Gemini) y no afectan al producto.
- Cambios temporales que hay que deshacer: ninguno.
- Esperando a Luis: nada (confirmó el texto inglés de su CV el 2026-11-28). Opcional: decir en el README de Duly y de mcp-bedrock-bridge que se hicieron con agentes de IA (Low de la PR #4).
- Primer paso (una línea): proyecto bilingüe entregado; solo queda lo de "Pendientes" si Luis quiere seguir.