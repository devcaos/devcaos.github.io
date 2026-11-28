# Plan: feat/contacto (tarea 3, escenarios E3 y E4)

Parte de `main` en `c952a64`. Modelo: Claude Opus 5.5. Sin `critico-de-planes` (tarea pequeña); sí `revisor`.

## Qué hace (para el usuario)
- Cabecera fija con navegación (Proyectos, Tecnologías, Contacto): el contacto queda a 1 clic desde la primera pantalla.
- Sección "Tecnologías" en tres grupos: lo que Luis estudia y usa, lo usado en sus proyectos con agentes de IA, y las herramientas de IA. Se separa porque el README de haunted-repo dice que Luis aún no revisa TypeScript (honestidad ante un reclutador).
- Sección "Contacto": email de la web, GitHub y LinkedIn.

## Archivos
`index.html`, `src/styles.css`, `tests/contacto.spec.js`, docs (`PLAN.md`, `docs/frictions.md`).

## Terminado (medible)
- [ ] E3: ≤ 12 tecnologías, solo texto, sin porcentajes; cada una aparece en el CV o en un repo público.
- [ ] E4: `href` exactos de email, GitHub y LinkedIn; 3 enlaces en Contacto; GitHub responde 2xx (red real); LinkedIn solo `href` (bloquea peticiones automáticas).
- [ ] E4: el enlace "Contacto" de la navegación está entero en la primera pantalla a 390x844 y 1366x768 y al pulsarlo el título de Contacto queda visible.
- [ ] Saltar a una sección intermedia no deja su título bajo la cabecera fija (test que falla con el fallo y pasa con el arreglo).
- [ ] Ningún teléfono ni email que no sea el de la web en el HTML.
- [ ] Tests anteriores en verde; sin scroll horizontal.

## Fuera
CV (tarea 4), SEO y vista previa (tarea 5), declaración de IA en el pie (tarea 6).

## Tamaño estimado
~250 líneas con tests.

## Parte que escribe Luis
No aplica (`docs/decisiones.md`).
