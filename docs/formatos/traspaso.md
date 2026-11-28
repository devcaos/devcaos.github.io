# Formato: traspaso entre chats

Para pasar el estado de un hilo de T3 Code (o un chat) a otro nuevo. Sale de los 10 traspasos de Duly (oct 2026): lo que funcionó se queda, lo que hizo crecer el archivo hasta 24 KB se quita.

## Reglas del traspaso
1. **Solo estado.** Las normas de trabajo NO van aquí: viven en `CLAUDE.md` / instrucciones del proyecto. Si en esta sesión salió una regla nueva, va en "Lecciones" y entra en las normas solo si el fallo se repite dos veces o lo decide la retro (`docs/como-trabajamos.md` §10).
2. **Se reescribe entero**, no se amplía. Nada de "ver vN": si algo sigue siendo verdad, se copia; si no, se borra.
3. **Tope: 6 KB** (unas 900 palabras). Si no cabe, sobra contexto estable que ya está en el repo (`docs/idea.md`, `CLAUDE.md`, `docs/decisiones.md`).
4. **Todo comprobable:** hash de commit, número de PR y resultado de la última verificación con su valor esperado.
5. **Fecha y hora absolutas** del momento del traspaso ("mié 21 oct, 23:55"), nunca "ayer". Son la marca de cuándo se escribió, no plazos: el orden de trabajo va por tareas (`como-trabajamos.md` §9).
6. **Dónde vive:** `PLAN.md` → "Para retomar" (repo). En T3 Code no hay otra memoria: si no está aquí, el siguiente hilo no lo sabe.

## Plantilla

```
# Traspaso <proyecto> · v<N> (<día> <fecha>, <hora>)

Pega esto al empezar el chat y di: "Seguimos con <proyecto>; este es el estado".
No leas chats anteriores: todo lo necesario está aquí y en el repo. Sustituye a v1–v<N-1>.
Normas: `CLAUDE.md` / instrucciones del proyecto (no se repiten aquí).

## 1. Estado comprobable (<fecha, hora>)
- `main` en `<hash>`. Fusionadas: #<n> <título corto>, #<n> …  PR abiertas: <ninguna / #n, rama>.
- Última verificación: `<comando>` → <resultado> (esperado: <valor>).
- Producción / demo: <URL> — <funciona / qué falla>.

## 2. En curso
- <tarea> — rama `<rama>`, <quién: hilo o hijo, proveedor>, <modelo y esfuerzo>, fase: <plan aprobado / PR abierta / en revisión>.
  Criterio de terminado: <medible>.
(Si no hay nada: "Nada en curso".)

## 3. No hecho o roto (dicho tal cual)
- <lo que se empezó y no salió, o lo que se sabe que falla>.

## 4. Cambios temporales que hay que deshacer
- <qué se cambió> — deshacer cuando <condición>. (Si no hay: "Ninguno".)

## 5. Esperando a Luis
- Decisión: <pregunta> — opciones y recomendación en <enlace o una línea>.
- Paso suyo: <qué tiene que hacer y dónde>.

## 6. Siguiente
- **Primer paso (una línea):** <qué se hace nada más abrir el chat>.
- Después, en orden de tareas: 1. <…> 2. <…>  (si no cabe antes de la fecha oficial, se cae: <…>).
- Encargo listo: <en anexo / no hace falta>.

## 7. Decisiones recientes y lecciones
- Decidido hoy: <…> (detalle en `docs/decisiones.md`). No reabrir: <…>.
- Lección de esta sesión: <…> (candidata a norma si se repite).
- Presupuesto: <uso del plan> a <fecha>.
- Fricciones abiertas: <n> (detalle en `docs/frictions.md`).

## Anexo (opcional)
<encargo completo para el primer paso (`encargo-hilo.md`)>
```

## Traspaso de cierre (cuando se entrega)
Mismo formato, cambiando 2-6 por:
- **Qué se entregó**, con enlaces (envío, vídeo, repo, demo) y último resultado de verificación.
- **No tocar hasta <fecha oficial>:** <repo, despliegue, servicios> y por qué.
- **Recordatorios con fecha** (fechas oficiales: juicio, resultados) y dónde están programados.
- **Después:** <siguientes proyectos o limpieza (claves, cuentas)>.

## Comprobación antes de darlo por bueno
- [ ] El hash y las PR coinciden con GitHub ahora mismo.
- [ ] Ningún punto copiado de la versión anterior que ya no sea verdad.
- [ ] Ninguna norma de trabajo dentro del traspaso.
- [ ] El primer paso cabe en una línea.
- [ ] Menos de 6 KB (`wc -c`).
