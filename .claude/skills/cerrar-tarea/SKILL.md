---
name: cerrar-tarea
description: Tras el merge, deja PLAN.md, decisiones y fricciones al día y da un resumen de 3 líneas
---

La PR ya está fusionada (la fusiona Luis Miguel o, con su autorización de `docs/decisiones.md`, el agente).

1. Comprueba en GitHub que la PR está fusionada. Si no, para.
2. Si la PR ya traía `PLAN.md` al día (regla: los docs viajan con el código), solo comprueba que "Para retomar" sigue el formato de traspaso (hash, PR abiertas, última verificación, en curso, roto, temporales, esperando a Luis, primer paso) y borra lo desfasado. Si no, actualízalo en una rama `docs/plan-<fecha>` y abre la PR.
3. Añade a `docs/decisiones.md` lo decidido y lo rechazado. Comprueba que `docs/frictions.md` tiene cada atasco de esta tarea con tipo, coste y prueba; si falta alguno, añádelo; si no hubo ninguno, dilo. Marca como resueltas las que esta tarea resolvió.
4. Apunta el gasto de la tarea si lo sabes (página Usage de T3 Code).
5. Resumen en 3 líneas: qué se hizo, qué queda pendiente y cuál es la siguiente tarea. Termina con "Fricciones anotadas: N".
