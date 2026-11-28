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
- [ ] Arranque: plantilla copiada y rellenada — rama `chore/arranque`

## Siguientes (en orden)
1. [ ] Núcleo (E1, E7): `npm run check`, CI, despliegue en GitHub Pages y primera pantalla con nombre, estudios y enlace a GitHub en https://devcaos.github.io — terminado: el enlace público responde 200; tests de E1 y E7 pasan a 390x844 y 1366x768; sin scroll horizontal a 390 px — tamaño estimado con tests: ~250 líneas
2. [ ] Proyectos (E2): tarjetas de Duly, Haunted Repo y mcp-bedrock-bridge — terminado: 3 tarjetas, cada una con enlace al código (y a la demo si existe); Lighthouse móvil Rendimiento ≥ 90 y Accesibilidad ≥ 95 — tamaño estimado con tests: ~200 líneas
3. [ ] Tecnologías (E3) y contacto (E4) — terminado: ≤ 12 tecnologías sin barras de nivel; email, GitHub y LinkedIn a 1 clic desde la primera pantalla — tamaño estimado con tests: ~150 líneas
4. [ ] CV descargable (E6) — terminado: `/cv.pdf` responde 200 con `application/pdf`, sin teléfono y con el email de la web — tamaño estimado con tests: ~60 líneas
5. [ ] Revisión final (E5): móvil, rendimiento, SEO básico y vista previa al compartir — terminado: umbrales de E5 en el enlace público; enlaces externos responden — tamaño estimado con tests: ~100 líneas

— Congelado: a partir de aquí, solo textos —

6. [ ] Textos finales: cada afirmación contrastada con su repo y declaración de uso de IA en la web

## Pendientes (Low, ideas, después de entregar)
- Low (revisor PR #1): `docs/como-trabajamos.md` cita rutas de la plantilla (`3-repo/`, `6-opcional/`, `CHANGELOG.md`) que no existen en este repo.
- Modern Web Guidance: probado el 2026-11-28 en una carpeta aparte. Es el paquete oficial de GoogleChrome y se usa con `npx -y modern-web-guidance@latest search|retrieve|legacy-scan`, sin instalar nada en el repo. Instalar su skill (`install`) solo si hace falta.

## Hecho
- (nada todavía)

## Para retomar
- Fecha y hora: sáb 28 nov 2026 (día 0)
- `main` en `4bddf8f` (commit inicial con README y LICENSE). PR abiertas: la de `chore/arranque`.
- Última verificación: ninguna todavía (no hay código).
- En curso: arranque, rama `chore/arranque`, agente principal (Claude Code), fase PR abierta. Terminado: no queda ningún `<...>` sin rellenar en `CLAUDE.md`, `AGENTS.md`, `PLAN.md`, `docs/idea.md` ni `docs/decisiones.md` (los parámetros como `<rama>` son a propósito; `docs/formatos/` son plantillas).
- No hecho o roto: no hay `package.json` ni CI; entran en la tarea 1.
- Cambios temporales que hay que deshacer: ninguno.
- Esperando a Luis: nada (merge autorizado al agente, ver `docs/decisiones.md`).
- Primer paso (una línea): `$siguiente-tarea` → tarea 1 (núcleo).
