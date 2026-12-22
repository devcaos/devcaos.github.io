# Decisiones

Una línea por decisión importante: qué se eligió y por qué.

| Fecha | Decisión | Por qué | Alternativas descartadas |
|---|---|---|---|
| 2026-11-28 | Audiencia: reclutadores y empresas, para prácticas y FCT | Elección de Luis | Profesores y compañeros; clientes freelance |
| 2026-11-28 | Escenarios E1-E7 (ver `docs/idea.md`) | Investigación (fuentes abajo): portfolio como punto de entrada a GitHub, CV y contacto; pocos proyectos bien contados; tecnologías sin barras; móvil | — |
| 2026-11-28 | Modo **ligero** | No hay ilustración ni animación; un solo agente que dirige subagentes | Modo completo (ver Rechazado) |
| 2026-11-28 | Estilo: interfaz tipográfica limpia, sin foto ni imágenes generadas | Las guías priorizan claridad y proyectos sobre adorno; es lo que la IA hace bien | Ilustraciones; foto en la primera pantalla |
| 2026-11-28 | Stack: HTML + CSS + JS sin framework, Vite como herramienta; despliegue en GitHub Pages con GitHub Actions | Gratis y sin caducidad; código fácil de leer; nada que se quede anticuado | Astro (ver umbral abajo); React + Vite |
| 2026-11-28 | Pendiente con umbral: migrar a Astro si hay más de 8 proyectos o se quiere una página por proyecto | Astro escala mejor en páginas; migrar desde HTML/CSS es barato | — |
| 2026-11-28 | Objetivo de compatibilidad: Baseline Widely available; consultar Modern Web Guidance de Google cuando haya dudas | Petición de Luis; es el objetivo por defecto de la herramienta (codelab "Modern Web Guidance 101") | Instalar la herramienta sin probarla: se prueba antes en una carpeta aparte |
| 2026-11-28 | Proyectos en la web: Duly, Haunted Repo, mcp-bedrock-bridge | Son los repos públicos de Luis; 3 proyectos reales | Repos privados |
| 2026-11-28 | CV: opción A, publicado sin teléfono y con `lmcastel.devcaos@gmail.com` | Los datos de contacto de una web pública se recogen para spam; el email de la web lo dio Luis para eso | Publicar los PDF tal cual |
| 2026-11-28 | Agente: Claude Code (hilo con Sonnet 5.5, luego Opus 5.5). Nivel de trabajo **2**: `critico-de-planes` y `revisor` en cada tarea, `explicador` tras cada PR; una revisión cruzada con Gemini 4 Hydrogen (alto) vía `delegate_task` en la tarea 1 | Luis quiere ver cómo el agente dirige subagentes; nivel 2 es el uso con sentido en un proyecto de una sola línea de trabajo | Nivel 0 (el que recomienda la plantilla para empezar); nivel 3 con Director (no hay trabajo en paralelo) |
| 2026-11-28 | **Merge autorizado al agente** cuando el `revisor` no deja Critical ni High y `npm run check` pasa en local y en CI | Decisión de Luis: el agente termina el proyecto con las comprobaciones como condición | Merge siempre por Luis (lo que dice la plantilla) |
| 2026-11-28 | Excepción al merge: una PR **sin código** y anterior a que exista `npm run check` (solo la de arranque) se fusiona con el `revisor` sin Critical ni High | La condición de `npm run check` no se puede cumplir sin `package.json`; hallazgo High del revisor en la PR #1 | Esperar al merge de Luis |
| 2026-11-28 | Plan de tareas 1-6 aprobado en bloque: el agente guarda el plan de cada tarea en `docs/planes/` y sigue sin esperar el sí, salvo que cambie el alcance de `PLAN.md` | Aprobado por Luis para terminar el proyecto; se aparta de `docs/como-trabajamos.md` §2 | Pedir el sí de cada plan |
| 2026-11-28 | Criterios de E1, E4 y E6 precisados tras la revisión de la PR #1 (antes del merge): "prácticas" visible, `href` exactos con LinkedIn sin petición automática, teléfono comprobado con expresión regular | Hacerlos comprobables con un test; no cambian el alcance de los escenarios aprobados | Dejar criterios no comprobables |
| 2026-11-28 | Datos públicos de la primera pantalla: centro (IES Antonio Gala, Palma del Río), localidad (Fuente Palmera, Córdoba), 1.º curso de DAM e interés por la ciberseguridad | Salen literalmente del CV (opción A) que Luis entregó para publicar; el teléfono y el email personal no se publican | Ocultar centro y localidad (a una empresa de prácticas le sirve saber la zona) |
| 2026-11-28 | CV rehecho en HTML (`cv/cv.html`) y generado con `npm run cv`; LinkedIn añadido en el hueco del teléfono | El PDF original salía de HTML con Chrome y sus fuentes Type3 no permiten escribir texto nuevo; así no queda rastro del teléfono y el CV se puede actualizar como código | Tapar el teléfono sobre el PDF (redacción) con otra fuente |
| 2026-11-28 | Aprender: sin parte escrita por Luis en este proyecto; tras cada PR, explicación del `explicador` con 3 preguntas | Luis pidió que el agente lo termine solo; se aparta de `docs/como-trabajamos.md` §8 | Una función con tests escrita por Luis en cada tarea |
| 2026-11-28 | Repo `devcaos/devcaos.github.io`, público, licencia MIT | Sitio de usuario en https://devcaos.github.io; GitHub Pages gratis exige repo público | Otro nombre (la web quedaría en una subruta) |
| 2026-11-28 | Tarea 8: CV en inglés (`cv/cv-en.html` → `public/cv-en.pdf`) y imagen al compartir en inglés (`og-en.png`) para `/en/`; el CSS del CV pasa a `cv/cv.css`, compartido; E6 se cumple para los dos PDF | Luis dijo "sí lo hacemos" a la tarea 8; la web `/en/` enlazaba un CV en español | Dejar el CV solo en español con aviso; duplicar el CSS en cada CV |
| 2026-11-28 | Enlace de idioma con texto visible "EN" / "ES" (más una parte oculta "English" / "Español" para lectores de pantalla), no "English" / "Español" como decía el plan | No cabía en una fila de cabecera a 320 px; el nombre accesible empieza por el texto visible (WCAG 2.5.3, señalado por el `revisor`) | "English" / "Español" completo (obligaba a mover el enlace fuera de la cabecera en móvil) |
| 2026-11-28 | Subagentes e hijos con otros modelos y otro esfuerzo permitidos cuando ayuden a terminar antes (el agente decide cuáles); el agente comprueba siempre el resultado antes de darlo por bueno | Luis lo pidió el 2026-11-28; se aparta de "solo tareas pequeñas y con modelo barato" de `CLAUDE.md` | Seguir limitado a tareas pequeñas |
| 2026-11-28 | **Web bilingüe, aprobada por Luis**: `/` en español y `/en/` en inglés (escenario E8); se descongela `PLAN.md` para las tareas 7 (página en inglés) y 8 (CV en inglés, con su propio sí); `CLAUDE.md` pasa a "español e inglés"; el README del perfil enlaza a `/en/` (hecho el 2026-11-28, `devcaos/devcaos` PR #2; sustituye al enlace a `/` de la fila anterior sobre el perfil) | Luis quiere llegar a empresas de España y remotas; el perfil de GitHub está en inglés y la web solo en español. Plan en `docs/planes/feat-version-ingles.md`, revisado por `critico-de-planes` | Solo español (como estaba); solo inglés; redirección automática por idioma del navegador (sorprende y no se prueba bien); librería de traducción |
| 2026-11-28 | Enlazar el portfolio desde GitHub: campo web, descripción y topics (`portfolio`, `dam`, `github-pages`) del repo de la web, línea "Portfolio" en el README del perfil (`devcaos/devcaos`, PR #1) y campo web del perfil personal | Luis lo preguntó en el hilo de cierre y el agente lo hizo; el campo del perfil lo rellenó Luis a mano | No hacer nada; tocar `mcp-bedrock-bridge` (no tiene demo) |
| 2026-12-22 | **Nunca se programa sin el sí de Luis Miguel**: el agente propone el plan de cada tarea y espera su aprobación. Anula la decisión del 2026-11-28 "Plan de tareas 1-6 aprobado en bloque"; anula también "Merge autorizado al agente" y su excepción: fusiona Luis Miguel | Decisión de Luis Miguel. Las tareas 1-6 ya están hechas y la skill `siguiente-tarea` aplicaba la excepción a cualquier tarea | Mantener la excepción para tareas nuevas |

Fuentes de la investigación de escenarios (consultadas el 2026-11-28): encuesta de Profy.dev a 60 responsables de contratación (dev.to/profydev, 2021); guías de freeCodeCamp, Codecademy, Scrimba, Coderhouse y Jobrise (opinión, no estudios); auditoría de 50 portfolios (dev.to/robobobboy). La cifra de "30 segundos" no tiene estudio detrás.

Revisión de diseño del 2026-11-28 (hilo "Crítico artístico del portfolio", Gemini 3.8 Flash). Luis pidió aplicar las recomendaciones que tuvieran una base sólida.

| Fecha | Decisión | Por qué | Alternativas descartadas |
|---|---|---|---|
| 2026-11-28 | Tarea 5b: inglés C1 en la primera pantalla; 3 tarjetas en una fila en escritorio; botones a ancho completo en móvil; cabecera de una fila desde ~360 px; flecha ↗ en enlaces externos; "Inglés C1" en la imagen al compartir | Propuestas del crítico con base comprobable (dato del CV, maquetación visible en capturas) | — |
| 2026-11-28 | Tecnologías: títulos "Estudio y uso a diario" / "Stack de mis proyectos" / "Herramientas de IA" | Quita el tono de excusa sin afirmar un dominio que los repos no respaldan | Presentar TypeScript como "stack dominado" (ver Rechazado) |

## Rechazado (no volver a proponer sin evidencia nueva)

| Fecha | Propuesta | Quién la hizo | Por qué no |
|---|---|---|---|
| 2026-11-28 | Modo completo con imágenes generadas por Gemini o ChatGPT | Luis | Luis lo retiró: lo propuso para ver subagentes, y las guías priorizan lo tipográfico. Los subagentes se usan igualmente (nivel 2) |
| 2026-11-28 | Formulario de contacto (Formspree u otro) | Agente (como opción) | Pieza externa que puede romperse; a un reclutador le basta `mailto:` |
| 2026-11-28 | React como base de la web | Agente (como opción) | Demasiado pesado para una web casi sin interacción |
| 2026-11-28 | Presentar TypeScript, Playwright y MCP como "stack dominado" | Crítico (Gemini) | Afirmaría un dominio que los repos no respaldan |
| 2026-11-28 | Mostrar LinkedIn como `linkedin.com/in/luismiguelcastel` | Crítico (Gemini) | Esa URL no es el perfil de Luis (la inventó); se mantiene su nombre como texto del enlace |
| 2026-11-28 | Tecnologías en la imagen al compartir | Crítico (Gemini) | Recarga la tarjeta; solo se añade "Inglés C1" |
| 2026-11-28 | Que `deploy` reutilice el `dist/` de `check` en vez de volver a construir | Revisor (PR #2) | El despliegue sale en verde y lo que falló dos veces fue `deploy-pages`, no la construcción; sin evidencia de que ayude. Reabrir si `deploy-pages` falla una tercera vez |
| 2026-11-28 | Frase en el README de Duly diciendo que se hizo con agentes de IA | Revisor (PR #4) | Luis no quiere hacerlo; la web ya lo declara y no contradice el README. Reserva añadida por el agente (no dicha por Luis): Duly fue el proyecto del hackathon y quizá convenga no tocarlo tras entregarlo |
| 2026-11-28 | Instalar la skill de Modern Web Guidance en el repo | Agente (como opción) | Se usa con `npx` cuando hace falta; no pide instalar nada |
