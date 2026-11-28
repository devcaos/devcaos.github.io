# Encargo para un hilo o subagente

Sustituye al bloque PARA KIRO como formato por defecto (v2.2). Se usa cuando un hilo (por ejemplo, el Director) pasa trabajo a otro agente que **no ve su historial**: un hijo de `delegate_task`, un hilo nuevo o un subagente. También vale para pegarlo tú en un hilo nuevo.

Reglas: un encargo = una tarea; nunca preparado sobre un `main` que va a cambiar antes de usarlo; si un encargo falla dos veces, el siguiente no lleva código para copiar: el agente trabaja desde `docs/idea.md`, el plan y los tests. Lo largo va en archivo (`docs/planes/<rama>.md`) y el encargo lo cita.

```
ENCARGO: <título corto>
Quién: <proveedor y modelo> · esfuerzo <bajo/medio/alto> · rol <implementation/research/review/test> · <worktree propio / carpeta compartida>
Por qué este modelo: <una frase>

CONTEXTO MÍNIMO
- Lee antes: CLAUDE.md (o AGENTS.md), PLAN.md → Para retomar, docs/idea.md (escenarios <E..>), docs/planes/<rama>.md, fricciones abiertas de docs/frictions.md
- Parte de main en <hash>. Rama: <feat/...>

QUÉ HACER
0. Si estás en un worktree nuevo, ejecuta npm install (en Supervised, T3 Code no lanza Setup en los worktrees que crea un agente)
1. <paso>
2. <paso>
Archivos: <lista>. No toques: <lista>.

TERMINADO (medible)
- [ ] <criterio en números o sí/no>
- [ ] npm run check pasa (<n> tests esperados)
- [ ] Docs en la misma PR: PLAN.md (Para retomar reescrito), decisiones/fricciones si toca

LÍMITES
- Tope: 3 rondas sin avance medible → para y explica.
- No hagas merge. No cambies docs/idea.md.

DEVUELVE
- Enlace a la PR (o "sin PR" y por qué), resultado de los tests, tamaño en líneas con tests, fricciones encontradas (anotadas en docs/frictions.md) y dudas pendientes.
```
