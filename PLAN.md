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
- [ ] Tarea 5b, mejoras de la revisión de diseño — rama `feat/mejoras-critica`, plan en `docs/planes/feat-mejoras-critica.md`

## Siguientes (en orden)
1. [x] Núcleo (E1, E7): `npm run check`, CI, despliegue en GitHub Pages y primera pantalla con nombre, estudios y enlace a GitHub en https://devcaos.github.io — terminado: el enlace público responde 200; tests de E1 y E7 pasan a 390x844 y 1366x768; sin scroll horizontal a 390 px — tamaño estimado con tests: ~250 líneas
2. [x] Proyectos (E2): tarjetas de Duly, Haunted Repo y mcp-bedrock-bridge — terminado: 3 tarjetas, cada una con enlace al código (y a la demo si existe); Lighthouse móvil Rendimiento ≥ 90 y Accesibilidad ≥ 95 — tamaño estimado con tests: ~200 líneas
3. [x] Tecnologías (E3) y contacto (E4) — terminado: ≤ 12 tecnologías sin barras de nivel; email, GitHub y LinkedIn a 1 clic desde la primera pantalla — tamaño estimado con tests: ~150 líneas
4. [x] CV descargable (E6) — terminado: `/cv.pdf` responde 200 con `application/pdf`, sin teléfono y con el email de la web — tamaño estimado con tests: ~60 líneas
5. [x] Revisión final (E5): móvil, rendimiento, SEO básico y vista previa al compartir; añadir `public/robots.txt` y favicon (Lighthouse del 2026-11-28: SEO 91 por `robots.txt`, Buenas prácticas 96 por un error 404 en consola) — terminado: umbrales de E5 en el enlace público; enlaces externos responden — tamaño estimado con tests: ~100 líneas

5b. [ ] Mejoras de la revisión de diseño (crítico Gemini, aprobado por Luis el 2026-11-28) — terminado: criterios de `docs/planes/feat-mejoras-critica.md` — tamaño estimado con tests: ~200 líneas

— Congelado: a partir de aquí, solo textos —

6. [ ] Textos finales: cada afirmación contrastada con su repo y declaración de uso de IA en la web

## Pendientes (Low, ideas, después de entregar)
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

## Para retomar
- Fecha y hora: sáb 28 nov 2026 (día 0, tarea 5b)
- `main` en `02d3a4a` (merge de la PR #6). PR abiertas: la de `feat/mejoras-critica` (tarea 5b).
- Última verificación: `npm run check` en `feat/mejoras-critica` → 46 tests pasan (esperado: 46). Lighthouse en https://devcaos.github.io/ (versión de la PR #5): 100/100/96/100.
- En curso: tarea 5b, rama `feat/mejoras-critica`, agente principal (Claude Code, Opus 5.5), fase PR abierta y en revisión.
- No hecho o roto: el despliegue de la PR #6 falló dos veces en `deploy-pages` (error de GitHub al leer el artefacto); la web pública sigue con la versión de la PR #5. El merge de la tarea 5b vuelve a desplegar todo.
- Cambios temporales que hay que deshacer: ninguno.
- Esperando a Luis: decidir si el CV mantiene dos frases que el README de Duly no respalda del todo ("compara facturas para detectar cobros de más" y "revisar el código"). Recomendado: abrir `C:\proyectos\devcaos.github.io` como proyecto en T3 Code.
- Primer paso (una línea): comprobar que el despliegue tras la tarea 5b terminó en verde y pasar `npm run lighthouse -- https://devcaos.github.io/`; luego tarea 6.
