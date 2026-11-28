# Dirección de arte (una sola vez, en las primeras tareas)

**Por qué existe:** en Haunted Repo se probaron 3 direcciones de arte en 8 días (10-18 nov 2026) y el resultado no se parecía a la idea de Luis (imágenes realistas integradas como en un videojuego). Nadie puso un criterio de abandono ni contó rondas. En Duly (oct 2026) no hizo falta nada de esto: era una interfaz tipográfica, lo que Claude hace bien.

## Opción por defecto: interfaz tipográfica limpia (estilo Duly)

Fondo liso oscuro o claro, una o dos tipografías, tarjetas de datos, barras y colores de estado. Sin ilustración. Es CSS puro (en Duly, un módulo de ~1.250 líneas) y se corrige con tests, no con el ojo. Referencia: el repo `devcaos/duly` (pantalla tipo Echo Show). **[S]** No hay captura guardada en la plantilla: hacer una del enlace público de Duly el día 0 si se quiere enseñar.

Si vale esta opción, se apunta en `docs/decisiones.md` y no hace falta el resto de este archivo.

## Si se quiere ilustración (hay que justificarlo)

Solo si la categoría o el cliente la exige. Activa el modo completo (`docs/como-trabajamos.md` §0) y copia al repo `tabla-capas.md` y `matriz-visual.md` de `6-opcional/modo-completo/` de la plantilla a `docs/formatos/`.

1. **Referencias (Luis):** 2-3 capturas de juegos o webs y qué le gusta de cada una, en una frase.
2. **Viabilidad (Claude, por escrito, antes de probar nada):** qué IA hace cada parte y qué no sabe hacer cada una.
   - Claude: código, CSS, SVG geométrico, vectorizar dibujos ajenos. No genera imágenes realistas; flojo en figuras con carácter.
   - ChatGPT: dibuja piezas sueltas sobre fondo plano (magenta) para recortar y calcar.
   - Gemini: imágenes realistas, pero no mantiene la coherencia entre imágenes (misma casa por fuera y por dentro); solo opina de estética al final.
   - Riesgo de cada estilo para un principiante con las tareas que quedan hasta la fecha oficial.
3. **Prueba corta:** una sola pantalla, en la página real, máximo 2 rondas.
4. **Criterio de "sigue o se abandona"**, escrito y aprobado antes de la prueba. Ejemplo: "el menú se ve como parte de la imagen, nota de Luis 8/10 o más, a la primera o a la segunda".
5. **Contador de rondas visible:** "ronda 1 de 3". A la 3.ª sin avance, Claude para y propone volver a la opción por defecto o el siguiente estilo de la lista.
6. **Decisión cerrada** en `docs/decisiones.md`. A partir de aquí, solo retoques con máximo 2 rondas.
