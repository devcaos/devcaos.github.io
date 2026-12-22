# Fricciones

Lo que se atasca con la IA, la herramienta o el proceso: fallos, límites, rondas perdidas y rodeos.

- **Cuándo:** cada vez que pase, en la misma PR del cambio. Al cerrar la tarea, el resumen dice "Fricciones anotadas: N" (0 si no hubo).
- **Quién lo lee:** el agente antes de planificar la siguiente tarea (para no repetir), la retro (agrupa por tipo y cuenta las repetidas) y los textos de entrega (declaración de uso de IA).
- **Si se repite** dos veces, es candidata a regla (`docs/como-trabajamos.md` §10). Un fallo aislado se queda aquí.

## 2026-11-28 — Mensaje cortado en la entrevista

- **Tipo:** proceso
- **Qué intentaba:** recoger las 5 frases de reclutador (bloque C).
- **Qué pasó:** la respuesta llegó incompleta; el agente no supo si faltaba texto y tuvo que preguntar.
- **Coste:** 1 ronda
- **Cómo lo rodeé:** ofrecer A (adoptar las frases propuestas) o B (escribir las suyas). Luis eligió que el agente investigara y decidiera.
- **Prueba:** hilo del día 0 en T3 Code
- **¿Se repite?:** no
- **Estado:** resuelto

## 2026-11-28 — Modo completo pedido para ver subagentes

- **Tipo:** proceso
- **Qué intentaba:** decidir modo y estilo (bloque D).
- **Qué pasó:** Luis eligió modo completo con imágenes generadas para ver al agente dirigir subagentes; tras el aviso, volvió a ligero. El modo no era la forma de conseguir lo que quería.
- **Coste:** 1 ronda
- **Cómo lo rodeé:** separar "modo" de "nivel de trabajo con subagentes" (nivel 2 + una revisión cruzada con otro proveedor).
- **Prueba:** hilo del día 0; `docs/decisiones.md`, Rechazado
- **¿Se repite?:** no
- **Estado:** resuelto

## 2026-11-28 — Cambio de modelo del hilo a mitad del día 0

- **Tipo:** herramienta (T3 Code)
- **Qué intentaba:** seguir la entrevista con Sonnet 5.5.
- **Qué pasó:** el hilo pasó a Opus 5.5 (más caro) sin que el agente lo pidiera; Luis había dicho que el principal no tenía que ser Opus.
- **Coste:** ninguna ronda; más gasto por mensaje
- **Cómo lo rodeé:** avisar a Luis y apuntarlo; él decide en el selector del hilo.
- **Prueba:** hilo del día 0, mensaje de las cuatro decisiones
- **¿Se repite?:** no
- **Estado:** abierto

## 2026-11-28 — Reglas de merge y aprobación sin encajar con la autonomía

- **Tipo:** IA
- **Qué intentaba:** fusionar la PR #1 de arranque con la autorización de Luis.
- **Qué pasó:** el agente escribió una condición de merge (`npm run check` en verde) que la propia PR de arranque no podía cumplir, y no apuntó en `docs/decisiones.md` la excepción de no esperar el sí de cada plan. Lo encontró el `revisor` (2 High).
- **Coste:** 1 ronda de revisión
- **Cómo lo rodeé:** dos filas nuevas en `docs/decisiones.md` y skills adaptadas.
- **Prueba:** PR #1
- **¿Se repite?:** no
- **Estado:** resuelto

## 2026-11-28 — `git add -A` metió un archivo que debía esperar

- **Tipo:** IA
- **Qué intentaba:** subir los arreglos de la revisión de la PR #1.
- **Qué pasó:** `git add -A` incluyó `.github/workflows/ci.yml`, que debía entrar en la tarea 1; la CI habría fallado sin `package.json`.
- **Coste:** ninguna ronda (se vio en el log del commit y se sacó en el siguiente)
- **Cómo lo rodeé:** `git rm --cached` y commit aparte; desde entonces, `git add` con rutas explícitas.
- **Prueba:** PR #1, commit abf841e
- **¿Se repite?:** no
- **Estado:** resuelto

## 2026-11-28 — html-validate y Prettier no coinciden en el estilo del HTML

- **Tipo:** herramienta
- **Qué intentaba:** pasar `npm run check` por primera vez.
- **Qué pasó:** Prettier escribe `<!doctype html>` y `<meta ... />`; la configuración recomendada de html-validate exige lo contrario (6 errores).
- **Coste:** ninguna ronda
- **Cómo lo rodeé:** configurar `doctype-style: lowercase` y `void-style: selfclose` en `.htmlvalidate.json`.
- **Prueba:** PR de la tarea 1
- **¿Se repite?:** no
- **Estado:** resuelto

## 2026-11-28 — El hijo de Gemini no pudo crear su worktree

- **Tipo:** herramienta (T3 Code)
- **Qué intentaba:** revisión cruzada de la PR #2 con Gemini 4 Hydrogen vía `delegate_task` con `isolation: worktree`.
- **Qué pasó:** "Workspace preparation failed during provision worktree": T3 Code usó la carpeta del proyecto del hilo (`C:\proyectos\portfolio`, sin git) en vez del repo.
- **Coste:** 1 intento perdido
- **Cómo lo rodeé:** relanzarlo con `isolation: shared`, solo lectura y la ruta absoluta del repo en el encargo. Solución de fondo: abrir el repo como proyecto en T3 Code.
- **Prueba:** hilo del día 0, PR #2
- **¿Se repite?:** no
- **Estado:** abierto (hasta abrir el repo como proyecto)

## 2026-11-28 — Bloque de shell demasiado largo con comillas

- **Tipo:** IA
- **Qué intentaba:** escribir HTML, CSS y tests de la tarea 2 en un único comando con varios heredocs.
- **Qué pasó:** el shell no entendió las comillas (`unexpected EOF`) y no se ejecutó nada.
- **Coste:** ninguna ronda (un intento)
- **Cómo lo rodeé:** escribir los archivos con la herramienta de edición en vez de con el shell.
- **Prueba:** PR de la tarea 2
- **¿Se repite?:** no
- **Estado:** resuelto

## 2026-11-28 — Afirmación no respaldada en la web ("reviso cada cambio")

- **Tipo:** IA
- **Qué intentaba:** escribir la introducción de la sección Proyectos.
- **Qué pasó:** el agente escribió que Luis revisa cada cambio y que Duly detecta "cobros de más", y los README de haunted-repo y duly no respaldaban esas frases. Lo encontró el `revisor` (1 High, 1 Medium).
- **Coste:** 1 ronda de revisión
- **Cómo lo rodeé:** reescribir las frases con lo que dicen los README; no afirmar cómo se hizo mcp-bedrock-bridge porque su README no lo dice.
- **Prueba:** PR #3
- **¿Se repite?:** no
- **Estado:** resuelto

## 2026-11-28 — Despliegue de GitHub Pages fallido tras la PR #6

- **Tipo:** herramienta (GitHub Actions / Pages)
- **Qué intentaba:** publicar la tarea 5.
- **Qué pasó:** `actions/deploy-pages@v5` dio "Fetching artifact metadata failed... re-run the deployment at a later time". Al relanzar el job, falló por "Multiple artifacts named github-pages" (el relanzamiento sube un segundo artefacto en la misma ejecución). Los 4 despliegues anteriores, con el mismo workflow, funcionaron.
- **Coste:** 1 relanzamiento
- **Cómo lo rodeé:** dejar que el siguiente merge despliegue; añadir `workflow_dispatch` para poder relanzar con una ejecución nueva.
- **Prueba:** ejecución 46154439536 (intentos 1 y 2)
- **¿Se repite?:** no
- **Estado:** resuelto (el despliegue de la PR #7 salió en verde y la web responde 200, comprobado por Luis)

## 2026-11-28 — El crítico de diseño inventó una URL

- **Tipo:** IA
- **Qué intentaba:** revisión estética con Gemini 3.8 Flash en un hilo aparte.
- **Qué pasó:** propuso mostrar LinkedIn como `linkedin.com/in/luismiguelcastel`, que no es el perfil de Luis. El resto de propuestas eran comprobables.
- **Coste:** ninguna ronda (se detectó al contrastar)
- **Cómo lo rodeé:** contrastar cada propuesta con el repo y el CV antes de aplicarla; descartada en `docs/decisiones.md`.
- **Prueba:** hilo "Crítico artístico del portfolio"
- **¿Se repite?:** no
- **Estado:** resuelto

## 2026-11-28 — Subagente revisor sin herramientas

- **Tipo:** herramienta (Claude Code)
- **Qué intentaba:** revisar la PR #7 con el subagente `revisor`.
- **Qué pasó:** en el primer intento todas sus herramientas fallaron ("Claude V2 adapter has no active turn for this tool request"); en el segundo pudo leer archivos pero no ejecutar `npm run check`. No inventó hallazgos.
- **Coste:** 1 relanzamiento
- **Cómo lo rodeé:** relanzarlo una vez; lo que no pudo comprobar (tests y el Medium de la rejilla a 864-1000 px) lo comprobó el agente principal: 50 tests en verde y sin scroll horizontal.
- **Prueba:** PR #7
- **¿Se repite?:** no
- **Estado:** resuelto

## 2026-11-28 — Cabecera móvil: tests verdes en Windows, rojos en la CI

- **Tipo:** IA
- **Qué intentaba:** cabecera de una fila en móvil (tarea 5b).
- **Qué pasó:** el agente ajustó tamaños midiendo solo con la fuente de Windows; en la CI (Linux, DejaVu Sans, más ancha) la cabecera volvía a dos filas (69 px). Falló dos veces seguidas en la CI (390 px y luego 320 px).
- **Coste:** 2 rondas de CI
- **Cómo lo rodeé:** reproducir el caso peor en local con Verdana (medidas casi iguales a DejaVu), quitar el enlace del nombre en móvil y reducir la letra por debajo de 360 px; el test fuerza ahora esa fuente ancha, así que falla igual en cualquier máquina.
- **Prueba:** PR #7, ejecuciones 46155085351 y 46155532525
- **¿Se repite?:** no (candidata a lección: medir el diseño también con una fuente ancha)
- **Estado:** resuelto (CI de `main` en verde tras la PR #7)

## 2026-11-28 - El despliegue de main falla otra vez en deploy-pages

- **Tipo:** herramienta (GitHub Actions / Pages)
- **Qué intentaba:** publicar el cierre de la tarea 5b y el CV corregido (PR #8).
- **Qué pasó:** igual que con la PR #6, ctions/deploy-pages@v5 dijo "Found 0 artifact(s)" y, al relanzar el job con gh run rerun --failed, "Multiple artifacts named github-pages". check salió en verde las dos veces. Es la segunda vez en el proyecto.
- **Coste:** 1 relanzamiento fallido y 1 ejecución manual
- **Cómo lo rodeé:** `gh workflow run CI --ref main` (`workflow_dispatch`) lanzó una ejecución nueva que salió en verde; `cv.pdf` público y local pesan lo mismo (39524 bytes).
- **Prueba:** ejecuciones 46159095192 (intentos 1 y 2) y 46160107659 (verde)
- **¿Se repite?:** sí (2 veces; si hay una tercera, proponer cambiar el workflow)
- **Estado:** resuelto

## 2026-11-28 - La PR A de la versión en inglés se pasó del corte de tamaño

- **Tipo:** IA (estimación)
- **Qué intentaba:** web bilingüe en una PR (tarea 7).
- **Qué pasó:** el plan estimó 550-650 líneas con tests; salieron unas 950 (la mitad, reindentado mecánico de los tests al envolverlos en bucles por idioma). Pasa del corte de ~900 de `CLAUDE.md`.
- **Coste:** 1 replanificación: partir en A1 (tests) y A2 (página) y rehacer las ramas.
- **Cómo lo rodeé:** guardé el trabajo completo en `feat/version-ingles-wip`, saqué A1 desde `main` y A2 se restaurará desde esa rama.
- **Prueba:** PR #14 y la rama `feat/version-ingles-wip`
- **¿Se repite?:** no (candidata a lección: estimar aparte el reindentado cuando un cambio envuelve código existente)
- **Estado:** resuelto

## 2026-11-28 - Cabecera móvil a 320 px con el enlace de idioma

- **Tipo:** IA
- **Qué intentaba:** añadir el enlace de idioma (EN/ES) a la cabecera de una fila (tarea 7, A2).
- **Qué pasó:** a 320 px con fuente ancha la cabecera pasó a dos filas (68 px) en las dos páginas; tras reducir huecos, en español seguía en 66 px (palabras más largas). Es el riesgo que el crítico del plan ya había señalado.
- **Coste:** 3 intentos con el test de la 5b (el tercero dejó 320 y 390 px en verde en las dos páginas)
- **Cómo lo rodeé:** a 320 px, letra de 13 px, márgenes de 12 px, huecos de 8 px y un enlace de idioma más compacto. No hizo falta el plan B (mover el enlace al bloque de inicio).
- **Prueba:** `tests/mejoras.spec.js` ("the mobile header fits in one row"), PR #15
- **¿Se repite?:** no
- **Estado:** resuelto

## 2026-11-28 - Otra vez un bloque de shell largo con comillas

- **Tipo:** IA
- **Qué intentaba:** extraer el CSS del CV, crear el CV en inglés y adaptar dos scripts en un solo comando con un script de Python dentro.
- **Qué pasó:** el shell no entendió las comillas (`unexpected EOF`) y no se ejecutó nada. Es la segunda vez (ya pasó en la tarea 2).
- **Coste:** 1 intento
- **Cómo lo rodeé:** escribir el script de Python con la herramienta de edición y ejecutarlo después.
- **Prueba:** PR #17
- **¿Se repite?:** sí (2 veces; norma práctica: scripts largos a un archivo, nunca dentro de un heredoc del shell)
- **Estado:** resuelto

## 2026-11-28 - Dos tests nuevos que no podían fallar

- **Tipo:** IA
- **Qué intentaba:** tests de la tarea 8: "el CV inglés no tiene palabras españolas" y "el CV cabe en una página A4".
- **Qué pasó:** el primero usaba `\b` dentro de un template literal (se convierte en un carácter de retroceso, no en un límite de palabra) y no tenía en cuenta que los títulos salen en mayúsculas; el segundo medía `.main` en vez de `.page`, que es la caja que recorta. Los dos pasaban siempre. Los encontró el `revisor` (2 High); yo no los había probado con un defecto a propósito.
- **Coste:** 1 ronda de revisión
- **Cómo lo rodeé:** arreglar los dos y comprobarlos metiendo a propósito una palabra española y mucho texto en el CV inglés (fallan) y quitándolos (pasan).
- **Prueba:** PR #17, commits `cb74190` y `ff477c2`
- **¿Se repite?:** no (lección: probar cada test nuevo contra un defecto inyectado antes de darlo por bueno)
- **Estado:** resuelto

## 2026-12-22 — Los tests no encontraban el navegador en la sesión en la nube

- **Tipo:** herramienta
- **Qué intentaba:** ejecutar `npm run check` en la PR #22.
- **Qué pasó:** la versión de Playwright del proyecto pide el Chromium 1255 y el contenedor trae el 1243; fallaron 120 de 126 tests sin llegar a abrir el navegador.
- **Coste:** 1 intento
- **Cómo lo rodeé:** repetir los tests con una configuración temporal (sin commit) que apunta al Chromium instalado: 126 pasan.
- **Prueba:** PR #22
- **¿Se repite?:** no
- **Estado:** abierto (rodeado; volverá a pasar mientras el contenedor traiga otra versión de Chromium)

## 2026-12-22 — La red de la sesión en la nube no dejaba abrir la web publicada

- **Tipo:** herramienta
- **Qué intentaba:** comprobar el enlace público tras fusionar la PR #22.
- **Qué pasó:** el entorno no permitía `devcaos.github.io` y las peticiones fallaban sin llegar al sitio.
- **Coste:** 1 intento y 1 permiso
- **Cómo lo rodeé:** pedir que se añadiera `devcaos.github.io` a los hosts permitidos del entorno; aprobado por Luis Miguel.
- **Prueba:** hilo del cierre de la PR #22
- **¿Se repite?:** no
- **Estado:** resuelto
