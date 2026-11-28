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
- [ ] Tarea 2, proyectos (E2) — rama `feat/proyectos`, plan en `docs/planes/feat-proyectos.md`

## Siguientes (en orden)
1. [x] Núcleo (E1, E7): `npm run check`, CI, despliegue en GitHub Pages y primera pantalla con nombre, estudios y enlace a GitHub en https://devcaos.github.io — terminado: el enlace público responde 200; tests de E1 y E7 pasan a 390x844 y 1366x768; sin scroll horizontal a 390 px — tamaño estimado con tests: ~250 líneas
2. [ ] Proyectos (E2): tarjetas de Duly, Haunted Repo y mcp-bedrock-bridge — terminado: 3 tarjetas, cada una con enlace al código (y a la demo si existe); Lighthouse móvil Rendimiento ≥ 90 y Accesibilidad ≥ 95 — tamaño estimado con tests: ~200 líneas
3. [ ] Tecnologías (E3) y contacto (E4) — terminado: ≤ 12 tecnologías sin barras de nivel; email, GitHub y LinkedIn a 1 clic desde la primera pantalla — tamaño estimado con tests: ~150 líneas
4. [ ] CV descargable (E6) — terminado: `/cv.pdf` responde 200 con `application/pdf`, sin teléfono y con el email de la web — tamaño estimado con tests: ~60 líneas
5. [ ] Revisión final (E5): móvil, rendimiento, SEO básico y vista previa al compartir; añadir `public/robots.txt` y favicon (Lighthouse del 2026-11-28: SEO 91 por `robots.txt`, Buenas prácticas 96 por un error 404 en consola) — terminado: umbrales de E5 en el enlace público; enlaces externos responden — tamaño estimado con tests: ~100 líneas

— Congelado: a partir de aquí, solo textos —

6. [ ] Textos finales: cada afirmación contrastada con su repo y declaración de uso de IA en la web

## Pendientes (Low, ideas, después de entregar)
- Low (revisor PR #1): `docs/como-trabajamos.md` cita rutas de la plantilla (`3-repo/`, `6-opcional/`, `CHANGELOG.md`) que no existen en este repo.
- Low (revisor PR #2): los tests de 390 px usan Chrome de escritorio con ventana estrecha; en la tarea 5, añadir un proyecto de Playwright con dispositivo móvil.
- Low (revisor PR #2): `deploy` vuelve a construir en vez de reutilizar el `dist/` de `check` (mismo commit y lockfile; opcional).
- Modern Web Guidance: probado el 2026-11-28 en una carpeta aparte. Es el paquete oficial de GoogleChrome y se usa con `npx -y modern-web-guidance@latest search|retrieve|legacy-scan`, sin instalar nada en el repo. Instalar su skill (`install`) solo si hace falta.

## Hecho
- [x] Arranque: plantilla copiada y rellenada — PR #1
- [x] Tarea 1, núcleo: primera pantalla publicada en https://devcaos.github.io — PR #2

## Para retomar
- Fecha y hora: sáb 28 nov 2026 (día 0, tarea 2)
- `main` en `68f8f89` (merge de la PR #2). PR abiertas: la de `feat/proyectos` (tarea 2).
- Última verificación: `npm run check` en `feat/proyectos` → 14 tests pasan (esperado: 14). Lighthouse móvil (3 ejecuciones): Rendimiento 100, Accesibilidad 100, Buenas prácticas 96, SEO 91. https://devcaos.github.io/ responde con el `h1` (despliegue de la PR #2 correcto).
- En curso: tarea 2 (proyectos), rama `feat/proyectos`, agente principal (Claude Code, Opus 5.5), fase PR abierta y en revisión. Terminado: criterios de `docs/planes/feat-proyectos.md`.
- No hecho o roto: SEO 91 y Buenas prácticas 96 (`robots.txt` y favicon; entra en la tarea 5).
- Cambios temporales que hay que deshacer: ninguno.
- Esperando a Luis: nada (merge autorizado al agente). Recomendado: abrir `C:\proyectos\devcaos.github.io` como proyecto en T3 Code.
- Primer paso (una línea): si la PR de la tarea 2 está fusionada, `$siguiente-tarea` → tarea 3 (tecnologías y contacto).
