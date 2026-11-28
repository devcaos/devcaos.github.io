# Plan: feat/textos-finales (tarea 6)

Parte de `main` en `6573f65`. Modelo: Kiro (hilo principal). Sin `critico-de-planes` (tarea pequeña); sí `revisor`.

## Qué hace (para el usuario)
- Cada afirmación de la web sobre Haunted Repo, Duly y mcp-bedrock-bridge se contrasta con su README (hecho el 2026-11-28, resultado abajo).
- La web declara en un pie de página que se construyó con agentes de IA, con enlace al repositorio (`docs/idea.md`: "La web declara que se construyó con ayuda de IA").

## Contraste con los repos (resultado)
- Haunted Repo: "sin APIs de IA de pago y sin pedir ningún token" (README: "never calls a paid AI API and never asks for a token"), agente revisor de solo lectura (`.kiro/agents/reviewer.md`), TypeScript, MCP, Vite, Playwright, GitHub Pages: respaldado.
- Duly: dos versiones del protocolo (2025-11-25 y 2026-07-28) según el cliente, Next.js, Bedrock, DynamoDB, Vercel, tests (`test:unit`), octubre de 2026 (repo creado el 2026-10-17): respaldado. `AGENTS.md` y `CLAUDE.md` respaldan que se dirigió con agentes.
- mcp-bedrock-bridge: sin dependencias de ejecución, mezcla de `text` y `json` hace que Bedrock quite las herramientas sin error, licencia MIT: respaldado.
- Sin cambios de texto necesarios. Las dos frases del CV ya se corrigieron en la PR #8.

## Terminado (medible)
- [ ] El pie de la web contiene "agentes de IA" y un enlace a `https://github.com/devcaos/devcaos.github.io` (test de Playwright).
- [ ] `npm run check` pasa (51 tests) y sin scroll horizontal a 320 y 390 px.
- [ ] Lighthouse en el enlace público tras el merge: igual o mejor que los mínimos de E5.

## Fuera
Cambiar el diseño, añadir proyectos, tocar los README de los otros repos (Low de la PR #4: Duly y mcp-bedrock-bridge no dicen que se hicieran con IA; es decisión de Luis y no afecta a la web).

## Tamaño estimado
~40 líneas con tests.

## Parte que escribe Luis
No aplica (`docs/decisiones.md`).