---
name: siguiente-tarea
description: Coge la siguiente tarea de PLAN.md y propone un plan con criterios medibles, sin escribir código todavía
---

1. Lee `PLAN.md` (empieza por "Para retomar" y comprueba el hash y la última verificación), `docs/idea.md`, `docs/decisiones.md` y las entradas abiertas de `docs/frictions.md`; di si alguna afecta a esta tarea. Si te paso una tarea concreta, usa esa.
2. Si hay algo en "En curso", pregúntame si seguimos con eso. Si no, coge la primera de "Siguientes".
3. Comprueba que el worktree parte del `main` actualizado y sin cambios sin guardar. Si no, para y avísame.
4. Propón un plan con: rama, archivos, pasos, criterios de aceptación medibles, casos límite, pruebas (y prueba contra el servicio real si aplica), tamaño estimado con tests y si conviene partir (en líneas, nunca en horas), qué docs cambian en la misma PR, qué queda fuera, **la parte que escribo yo** (una función pequeña con sus tests; en este proyecto no aplica, ver `docs/decisiones.md`) y qué modelo y esfuerzo usarías para cada parte.
5. Si es una tarea importante, pásale el plan al subagente `critico-de-planes` y corrige lo que encuentre antes de enseñármelo.
6. Espera mi aprobación. No escribas código todavía. Excepción de este proyecto (`docs/decisiones.md`, 2026-11-28): si el plan no cambia el alcance de la tarea en `PLAN.md`, guárdalo en `docs/planes/<rama>.md` y sigue sin esperar.
