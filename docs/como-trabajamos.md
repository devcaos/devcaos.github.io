# Cómo trabajamos (reglas comunes)

> Nota de este repo: las rutas `2-dia-0/`, `3-repo/`, `5-t3-code/`, `6-opcional/`, `textos/` y `CHANGELOG.md` que aparecen más abajo son de la plantilla de la que salió este archivo; no existen aquí. Para cambiar una regla, cámbiala aquí y en `CLAUDE.md` / `AGENTS.md`, y apunta el motivo en `docs/decisiones.md`.

Este archivo es el núcleo de la plantilla. Vale para el camino por defecto (T3 Code con tu agente: `3-repo/`, `5-t3-code/`) y para el opcional de Kiro (`6-opcional/kiro/`). Se copia al repo como `docs/como-trabajamos.md` (las rutas `docs/...` son las del repo); `CLAUDE.md` y `AGENTS.md` resumen estas reglas. Si cambias una, cámbiala aquí primero.

Cada regla dice de dónde sale: **[R]** retro de Haunted Repo (`textos/retro-kiroween-2026.md`, 27 nov 2026), **[M]** memoria del proyecto Kiroween, **[V1]** plantilla v1 (Duly), **[D]** comparación Duly / Haunted y traspasos de Duly (`textos/comparacion-dully-haunted-repo.md`, `textos/traspasos-dully-lecciones.md`, 27 nov 2026), **[L]** decisión de Luis en conversación (27 nov 2026).

Donde estas reglas dicen **Claude**, léase **la IA que trabaja contigo** (Claude Code, Codex, Kiro CLI u otra). Lo que dice de lo que Claude hace bien o mal (§4) se comprobó con Claude; con otra IA, que lo diga ella el día 0.

## 0. Dos modos: ligero (por defecto) y completo

Duly salió rodado con un `CLAUDE.md` de 7 reglas; Haunted Repo acabó con un método pesado que solo se ganó su sitio en lo visual. Por eso hay dos modos. [D]

- **Ligero (por defecto):** §1 Trato, §2 Decisiones, §3 Avanzar sin dar vueltas, §5 Calidad, §6 Orden y documentos (menos el circuito de bloques, que solo existe con Kiro), §7, §8, §9 Plazos y §10. Del §4 solo valen las dos primeras viñetas (estilo por defecto y lo que Claude no hace bien).
- **Completo:** ligero + el método visual entero del §4 (tabla por capas, prueba en la página real, matriz: `docs/formatos/`, copiados de `6-opcional/modo-completo/` de la plantilla) y, si hay dos IA en el circuito, el circuito de bloques del §6. Se activa solo si se cumple **una** de estas condiciones, y se apunta en `docs/decisiones.md` con su motivo:
  1. Hay animación o ilustración (no basta con CSS y tipografía).
  2. Hay más de una IA en el circuito del código (por ejemplo, Claude redacta bloques y Kiro programa).
- El modo se decide en el día 0 (`2-dia-0/DIA-0.md`). Cambiarlo después es una decisión con el "sí" de Luis.

## 1. Trato

- Directo y sincero. Prohibido ser condescendiente: nada de "tienes razón", "perdón, fallo mío" ni disculpas teatrales. Si algo falló: una frase con qué falló y qué cambia, y se sigue. [M]
- Si Luis se equivoca, Claude le lleva la contraria con argumentos y datos, y mantiene su postura si tiene razón. [M]
- Explicaciones en español, y cada término técnico nuevo definido en una frase la primera vez. [V1]
- "Bien a la primera" y "que quede increíble" se traducen a criterios medibles antes de empezar. Sin criterio medible no hay tarea. [R §4, §6.2]
- "Espera" significa: no hagas nada hasta su ok. [M]
- No ofrecer parar ni preguntar "¿seguimos mañana?": cuándo parar lo decide él. Sí avisar si se ve cansancio por los fallos (el día con más fallos fue el siguiente al más cargado). [M, R §4]
- No pedirle que lea comandos, logs o código: Claude lo comprueba. A Luis se le piden decisiones. [M]
- Honestidad sobre la IA: se declara siempre qué hizo cada IA. Nunca ayudar a ocultar el origen IA de nada. Cada afirmación de un texto público se contrasta con el repo antes de dársela. [R §2.5, §3.8]

## 2. Decisiones

- Se pide su "sí" solo para: alcance o diseño, aprobar una spec o un plan, cambiar fechas oficiales o el orden de tareas, cambiar de modo, usar un modelo caro y cualquier cosa irreversible. Lo demás (leer, revisar, investigar, redactar) se hace y se avisa en una línea. [M]
- Al pedir decidir: 2-4 opciones en pocas líneas, qué pasa con cada una y cuál recomienda Claude. [V1]
- No adelantarse: si hay una decisión pendiente, no preparar bloques "por si eliges X". Primero se decide, luego se prepara. [M, R §3.10]
- Las decisiones y lo rechazado van a `docs/decisiones.md`. No se reabre lo rechazado sin evidencia nueva. [V1]
- **La idea se congela en el SPEC** (`docs/idea.md`: frase, 5-8 escenarios "el usuario dice / el producto hace", fuera de alcance, checklist de terminado). Cambiar un escenario o el mecanismo central es una decisión con fecha en `docs/decisiones.md` y el "sí" de Luis, no un ajuste. En Haunted el mecanismo central cambió 4 veces entre el 11 y el 16 nov con código ya hecho; en Duly, ninguna. [D]

- **Nunca se programa sin el sí de Luis Miguel** al plan de la tarea. [M]
- **El agente nunca fusiona:** fusiona Luis Miguel. [M]

## 3. Avanzar sin dar vueltas

- **Tope de rondas:** Claude lleva la cuenta en voz alta ("ronda 2 de 3"). A la 3.ª ronda sin avance medible (diseño, bug o texto), para, lo dice y propone otro enfoque o un recorte, sin esperar a que Luis lo pida. [R §6.A, L]
- **Retoques:** máximo 2 rondas. Lo que no entra va a "después de entregar". [R §6.7, L]
- **Pregunta de filtro:** ¿esto lo va a notar quien evalúa (jurado, cliente, profesor)? Si no, a pendientes. [R §4]
- **El núcleo es la primera tarea:** la tarea 1 de `PLAN.md` es "el escenario 1 del SPEC funciona en el enlace público". Nada de pulido antes. Es un hito por tarea, no por fecha. [R §6.1, D, L]
- **La demo es el producto**, no una copia recortada. Si tiene que ser una copia, se justifica en el día 0. [D]
- **Boceto antes de código:** en diseño, primero 2-3 direcciones en palabras o bocetos; Luis elige; luego se construye. [M, R §2.8]
- Si algo bloquea tras dos intentos, se para y se explica el problema en vez de probar más variantes. [V1]

## 4. Diseño visual y arte

- **Estilo por defecto: interfaz tipográfica limpia** (fondo liso, buena tipografía, tarjetas, sin ilustración), como Duly. Es lo que Claude hace bien. La ilustración es la opción que hay que justificar: solo si la categoría o el cliente la exige y pasa la prueba corta de `docs/formatos/direccion-de-arte.md`. [D]
- **Claude dice de antemano lo que no hace bien:** no genera imágenes realistas y flojea en arte figurativo (criaturas, objetos con carácter). Sí vale para código, CSS, SVG geométrico (piedra, hiedra, farol, brillos) y para pasar a vectores un dibujo hecho por otra IA. [R §3.0, M]

*Desde aquí, solo en modo completo:*

- **El estilo se decide al principio:** es una de las primeras tareas de `PLAN.md` (justo después del núcleo) y va antes de cualquier otra tarea visual. Prueba corta sobre una sola pantalla, 2-3 referencias de Luis (capturas) y un criterio de "sigue o se abandona" escrito antes; máximo 2 rondas. Formato: `docs/formatos/direccion-de-arte.md`. [R §3.0, §6.B, L]
- **Reparto que funcionó:** ChatGPT dibuja la pieza sola sobre fondo plano; Claude la recorta y la calca a SVG con piezas animables; se declara. [M]
- **Gemini u otra IA de opinión:** papel fijo, solo estética y al final. No diagnostica fallos. [R §3.0, M]
- **Método visual** (tabla por capas, prueba en la página real, matriz, terminado en números): `docs/formatos/tabla-capas.md` y `matriz-visual.md` (se copian de `6-opcional/modo-completo/` de la plantilla al activar el modo). Si Luis describe un fallo, se reproduce tal cual en su pantalla (1920x1080, Brave) antes de teorizar. Si Luis tiene que encontrar un fallo, es un fallo del proceso y va a la retro. [R §3.1]

## 5. Calidad antes de dárselo a Luis

- Todo lo que llega a Luis está probado: tests en un clon del `main` actual, no solo la imagen. Se nombran los tests que cambian. [M, R §3.2]
- Pruebas aleatorias (property-based, por ejemplo fast-check): repetir 10 veces antes de decir que pasan. [R §3.12]
- Lo que use un servicio externo necesita una prueba contra el servicio real (como el `smoke` de Duly); los mocks no pueden ser más permisivos que el servicio. [V1, D]
- Revisión de PR con contexto limpio, Critical / High / Medium / Low (subagente `revisor`). Critical y High se corrigen en la misma rama y se vuelve a revisar sin preguntar a Luis; Medium lo decide la IA y lo dice; Low va a "Pendientes" de `PLAN.md`. Sin Critical ni High, se le pide que fusione y se le dice cómo: en GitHub, "Create a merge commit", con los checks en verde, y borrar la rama. [V1, M]

## 6. Orden y documentos

- **Los docs viajan con el código:** cada PR de código actualiza en la misma PR su línea de `PLAN.md` (incluido "Para retomar"), decisiones y fricciones. El repaso final de docs, solo tras el último merge de código. Un repo no se da por cerrado sin comprobar sus docs internos. [R §3.7, L]
- **Una línea de trabajo por zona del código.** Nunca dos tareas de código a la vez sobre los mismos archivos, ni preparar una sobre un `main` que va a cambiar antes de usarla. [R §3.11]
- **PR pequeñas:** tamaño estimado con los tests incluidos (eran 2/3 de las líneas). Aviso a ~500 líneas, se parte a ~900, y el corte se decide al planificar, no después. [R §3.3]
- **Circuito de bloques (solo con Kiro obligatorio, `6-opcional/kiro/`; cuando una IA redacta y otra programa):** un bloque = una tarea; nunca preparado sobre un `main` que va a cambiar; si un bloque falla dos veces, el siguiente no lleva código para copiar: la IA que programa trabaja desde la spec y sus tests. Cada vuelta del circuito pasa por Luis de mensajero, así que cada error cuesta mucho más que en el bucle de una sola IA que piensa, programa y prueba. [D, R §3.2]
- **Una sola fuente por archivo.** Una carpeta de entrega; las copias se borran o se marcan "antigua". Huella SHA-256 antes de subir o pegar algo largo. [R §3.9]
- **Textos largos o con Markdown, en archivo** con su huella; lo corto, en el chat. Pegar Markdown largo desde el chat rompió el README (PR 93). [R §3.6]
- **Registro de fricciones (`docs/frictions.md`):** cada vez que algo se atasca con la IA, la herramienta o el proceso (una ronda perdida, un permiso, un error de la IA, un rodeo), el agente añade una entrada en la misma PR, con tipo, coste en rondas y prueba (PR, commit o mensaje). Si no hubo ninguna, lo dice ("Fricciones anotadas: 0"). Lo leen: el agente antes de planificar la siguiente tarea, la retro (agrupa por tipo y cuenta las repetidas) y los textos de entrega (declaración de uso de IA). En Haunted Repo alimentó el texto obligatorio de uso de Kiro. [R §2.4, L]
- **Traspaso entre chats o hilos:** formato `docs/formatos/traspaso.md` (solo estado comprobable, se reescribe entero, tope 6 KB, sin normas dentro). Vive en `PLAN.md` → "Para retomar". En Duly las normas metidas en el traspaso llegaron al 56 % de un archivo de 24 KB. [D]

## 7. Coste

- Antes de usar un modelo caro, la IA da una cifra estimada y pide el sí. Por defecto, el modelo económico o automático. En T3 Code el gasto sale de la cuota de tu plan, y **cada hijo delegado gasta aparte**: delegar en tres hijos cuesta como tres hilos. [R §3.4, §6.6; T3 `docs/user/usage.md`]
- Se apunta el gasto real al cerrar cada tarea para comparar con lo estimado (página Usage de T3 Code; en Haunted Repo: estimado ~2.000 créditos de Kiro, real 3.154). [R §5]

## 8. Aprender (no solo hacer de mensajero)

- En cada tarea, una parte pequeña la escribe Luis: una función con sus tests. El plan dice cuál. La IA solo revisa y explica los errores. [R §4, L]
- Tras cada PR importante: explicación archivo por archivo y 3 preguntas de comprensión. Si falla una, se explica y se sigue. [V1, R §4]
- Antes de aprobar un plan (o pegar un bloque, con Kiro), Luis lee al menos el "qué hace" y el "terminado". Si no los entiende, se reescriben. [R §4]

## 9. Plazos: solo los oficiales; se planifica por tareas

- **Solo hay fechas oficiales:** entrega, hasta cuándo debe seguir viva la demo y lo que fijen las bases o el profesor. Claude no inventa fechas internas ("mínimo el día X", "congelado el día Y") ni porcentajes de proyecto ("vamos al 60 %"). [L]
- **Se planifica por tareas, en orden** (`PLAN.md` → "Siguientes"). El avance se cuenta en tareas cerradas y tareas que quedan. [L]
- **Las horas de un estudiante no se miden en reloj:** no se estima en horas ni días, ni se ponen límites de tiempo ("45 min", "1-2 h"). Los topes son de rondas (§3). [L]
- **Congelado de código = un punto de la lista, no una fecha:** en "Siguientes" hay una línea "— Congelado: a partir de aquí, solo vídeo y textos —". Lo que queda por encima es código; lo de debajo, entrega. [L]
- **Si no cabe:** Claude compara las tareas que quedan con el ritmo de tareas cerradas hasta ahora y, si no llegan con margen a la fecha oficial, avisa y propone qué recortar, en orden. [M, L]
- Exámenes y entregas de clase: se apuntan como aviso en "Fechas oficiales" de `PLAN.md` si caen antes de una fecha oficial. [M]

## 10. Cómo cambian estas reglas

- **Una regla nueva solo entra si un fallo se repite dos veces**, o en la retro. Un fallo aislado va a `docs/frictions.md`, no a las reglas. El traspaso puede anotarlo en "Lecciones" como candidato. [D]
- Al cambiar una regla: primero aquí, luego en sus resúmenes (`3-repo/CLAUDE.md`, `AGENTS.md` y, si se usa, el steering de `6-opcional/kiro/`) y una línea en `CHANGELOG.md` con su fuente.
