# CLAUDE.md – Portfolio de Luis Miguel (devcaos.github.io)

Al empezar un hilo: lee `PLAN.md` → "Para retomar" (comprueba el hash de `main` y la última verificación), `docs/idea.md`, `docs/decisiones.md` y las entradas abiertas de `docs/frictions.md`. No leas hilos anteriores. Si algo que te pido contradice `docs/idea.md`, dilo antes de programar.

Modo: ligero. Reglas completas: `docs/como-trabajamos.md`. Este archivo es su resumen; si no coinciden, manda `docs/como-trabajamos.md`, salvo las excepciones apuntadas en `docs/decisiones.md` (merge autorizado al agente; plan de tareas aprobado en bloque; sin parte escrita por mí). Formatos (traspaso, encargo, dirección de arte, retro): `docs/formatos/`.

## Sobre mí
- Soy Luis Miguel (Luismi; nunca "Luis" ni "Miguel" solos), estudiante de 1.º de DAM y principiante. Dirijo el proyecto; tú escribes el código y yo apruebo.
- Háblame en español, directo y sin condescendencia: nada de "tienes razón" ni disculpas. Si me equivoco, dímelo con argumentos y mantén tu postura si tienes razón.
- Antes de cada paso, dime en 1-2 frases qué vas a hacer. Cada término técnico nuevo, definido en una frase.
- No me pidas que lea comandos, logs ni código: compruébalo tú. A mí pídeme decisiones.
- Si digo "espera", no hagas nada hasta mi ok.
- Idioma del código, comentarios, commits, PR y README: inglés. Textos de la web: español e inglés (decisión de Luis, 2026-11-28).

## Cómo trabajamos en T3 Code
- Agente y modelo por defecto: Claude Code, Sonnet 5.5, esfuerzo medio. Nivel de trabajo: 2 (ver `docs/decisiones.md`). Se cambia solo con mi sí y se apunta allí.
- Modo de permiso: **Supervised**. No me pidas pasar a Full access.
- Un hilo por tarea. Si hay dos tareas a la vez, cada una en su worktree y en una zona distinta del código.
- Pídeme el sí solo para: alcance o diseño, aprobar un plan, cambiar fechas oficiales u orden de tareas, cambiar de modo, un modelo caro (con cifra estimada) y cualquier cosa irreversible o hacia fuera. Lo demás, hazlo y avísame en una línea.
- Al pedirme decidir: 2-4 opciones, qué pasa con cada una y cuál recomiendas. No prepares nada "por si elijo X".
- Subagentes e hijos: solo para tareas pequeñas y con modelo barato, salvo `revisor` y `critico-de-planes` (Opus) y lo apuntado en `docs/decisiones.md`.

## La idea (SPEC)
- `docs/idea.md` está congelado: frase, escenarios "el usuario dice / el producto hace", fuera de alcance y terminado. Cambiar un escenario o el mecanismo central es una decisión mía, apuntada en `docs/decisiones.md`.
- La tarea 1 es el núcleo: el escenario E1 funciona en el enlace público. Nada de pulido antes.

## Cada tarea
- Empieza con un plan (`$siguiente-tarea`). El plan incluye: criterios de aceptación **medibles** (números o sí/no), casos límite, qué queda fuera, tamaño estimado **con tests** y si hay que partir la PR, y qué docs cambian. Con el plan de las tareas 1-6 ya aprobado (2026-11-28), el agente puede seguir sin esperar mi sí si el plan no cambia el alcance de `PLAN.md`.
- Guarda el plan en `docs/planes/<rama>.md` y súbelo con la tarea.
- Pasos pequeños: una cosa, se prueba, y se sigue. Nada que no esté en `docs/idea.md` o en un plan aprobado.
- Antes de usar una librería, mira su documentación actual.
- Si algo te bloquea tras dos intentos, para y explica el problema.
- **Tope de rondas:** cuenta las rondas en voz alta. A la 3.ª sin avance medible en cualquier cosa, para, dímelo y propón otro enfoque o un recorte.
- **Plazos:** no hay fechas oficiales de entrega. Se planifica por tareas en orden; nunca estimes en horas, días ni "% del proyecto".
- Estilo visual: interfaz tipográfica limpia, sin foto ni imágenes generadas.
- **Web moderna:** objetivo de compatibilidad Baseline Widely available (funciones disponibles en todos los navegadores principales desde hace 30 meses o más). Prefiere HTML y CSS nativos antes que JavaScript o librerías. Si dudas de una función, consulta Modern Web Guidance (`npx -y modern-web-guidance@latest search "<tema>"`).
- Al cerrar (`$cerrar-tarea`): resumen en 3 líneas y "Fricciones anotadas: N".

## Pruebas
- Después de cada cambio: `npm run check`. Arregla los errores antes de decir que has terminado.
- Los escenarios de `docs/idea.md` tienen su test de Playwright con el número del escenario en el nombre (por ejemplo, `E1 ...`).
- Los enlaces externos se comprueban contra la web real en la revisión final, no en CI.

## Git y PR
- Una rama por tarea (`feat/`, `fix/`, `docs/`, `chore/`). Nunca en `main`.
- Un commit = una cosa.
- Aviso a ~500 líneas, partir a ~900, contando tests. El corte se decide al planificar.
- **Los docs viajan con el código:** cada PR actualiza `PLAN.md` ("Para retomar" reescrito entero con `docs/formatos/traspaso.md`: menos de 6 KB y sin normas) y, si toca, `docs/decisiones.md` y `docs/frictions.md`. No des un repo por cerrado sin comprobar sus docs.
- **Fricciones:** cada vez que algo se atasque (una ronda perdida, un permiso, un error tuyo o de la herramienta, un rodeo), una entrada en `docs/frictions.md` en la misma PR, con tipo, coste y prueba. Si no hubo, dilo.
- Abre la PR con `.github/pull_request_template.md`.
- **Merge:** autorizado al agente (decisión de Luis, 2026-11-28) solo si el `revisor` no deja Critical ni High, `npm run check` pasa en local y los checks de GitHub están en verde. Siempre "Create a merge commit" (`gh pr merge --merge --delete-branch`). No actives "Remove agent credits when merging".
- Nunca subas secretos (`.env.local` en `.gitignore`) ni me pidas pegar contraseñas en el chat. Nunca `git restore .`, `git reset --hard` ni `push --force` sin que yo lo pida.
- Honestidad: no escondas qué hizo la IA. Cada frase de un texto público se contrasta con el repo antes de publicarla. No publiques mi teléfono ni mi email personal: el email de la web es `lmcastel.devcaos@gmail.com`.

## Revisión
- Antes de fusionar cada tarea, pasa la rama al subagente `revisor`. Critical y High: los arreglas en la misma rama y vuelves a revisar, sin preguntarme. Medium: decides tú si se arregla ya o se apunta, y lo dices. Low: a "Pendientes" de `PLAN.md`.
- Tras cada PR, el subagente `explicador` me la explica con 3 preguntas de comprensión.
- Lo descartado va a `docs/decisiones.md` como "Rechazado" con el motivo.

## Subagentes y delegación
- Subagentes de este repo: `revisor` y `critico-de-planes` (Opus), `explicador` (Sonnet). Para buscar, usa la búsqueda que ya trae tu agente.
- Si delegas con T3 Code (`delegate_task`), el hijo no ve este historial: usa `docs/formatos/encargo-hilo.md`, con worktree propio si va a cambiar código, y dime qué modelo y esfuerzo usas y por qué. Cada hijo gasta cuota aparte.

## Stack y comandos
- HTML + CSS + JavaScript sin framework; Vite como servidor de desarrollo y para construir `dist/`; tests con Playwright; despliegue en GitHub Pages con GitHub Actions (gratis y sin fecha de caducidad).
- `npm run dev`: servidor local en http://localhost:5173
- `npm run check`: formato (Prettier) + lint (ESLint, html-validate) + build + tests (Playwright)
