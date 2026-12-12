# Revisión: Resultados y partidos (node)

**Veredicto: cumple la spec, sin hallazgos bloqueantes.** Quedan un desvío claro del estándar (menor), tres observaciones y algunos casos borde sin test.

**Alcance:** lectura estática. No ejecuté `npm test`, `npm run e2e` ni `npm run typecheck` porque no tengo terminal. "Cumple" significa que el código y las aserciones coinciden con la spec, no que vi los tests en verde.

Rutas relativas a `node/`.

## Historias y criterios

| ID | Estado | Código | Test que lo prueba |
|---|---|---|---|
| HU-1 | Cumple | `src/app.ts:75-89` | `e2e/partidos.e2e.test.ts:23` (carga y consulta por HTTP real) |
| CA-1a (completa pendiente, conserva `id`) | Cumple | `src/app.ts:56-63` | `tests/partidos.test.ts:16` |
| CA-1b (crea con `id` siguiente) | Cumple | `src/app.ts:58-60` | `tests/partidos.test.ts:25` |
| CA-2a (datos inválidos) | Cumple | `src/app.ts:36-45`, `84` | `tests/partidos.test.ts:34-48` (7 casos) |
| CA-2b (ya tiene resultado, no se pisa) | Cumple | `src/app.ts:51-54`, `85-87` | `tests/partidos.test.ts:50` |
| CA-3 (local y visitante, por fecha, con pendientes) | Cumple | `src/app.ts:65-69`, `78` | `tests/partidos.test.ts:60` (invierte el fixture, así que prueba el orden) |
| CA-4 (`404` que nombra el `id`) | Cumple | `src/app.ts:77` | `tests/partidos.test.ts:69` (status y mensaje, como pide la aclaración) |

Los dos supuestos de la spec también se cumplen: se informa el primer error (`src/app.ts:38-43`) y los campos de más se ignoran (`src/app.ts:56-59`). Ninguno tiene test.

## Hallazgos

1. **Menor, desvío del estándar.** `src/app.ts:28`: `existeEquipo` devuelve un booleano sin el prefijo `es`/`tiene`/`hay` (`general.md:28`). Ejemplo: `hayEquipo`.
2. **Observación, código solo para tests.** `src/app.ts:26`: el `export` de `fixture` solo lo usa `tests/partidos.test.ts:3`. El arreglo sí es necesario; lo que está de más es exportarlo. El plan preveía restaurarlo entre tests (`plan.md:25`), pero no dice que haya que exportarlo.
3. **Observación, tipado.** `src/app.ts:82`: `req.body` es `any` en Express, así que `datos` también lo es, y entra sin control de tipos en `tieneResultado` y `guardarResultado` (líneas 85 y 88). No hay `any` escrito y los datos se validan antes, por lo que no es un error en ejecución, pero TypeScript no protege ese paso (`node.md:44`).
4. **Observación, textos repetidos.** `src/app.ts:38`, `42` y `43` repiten "tiene que ser un entero desde"; `39` y `40` repiten "el equipo no existe". Con lectura estricta de "sin textos mágicos" (`general.md:29`), irían en constantes.

## Casos borde sin test

Leyendo el código, todos se resuelven bien; falta la prueba:

- Falta `local`, `visitante`, `golesLocal` o `golesVisitante` (solo se prueba que falte `fecha`), o no se manda body.
- Goles `null` o como texto (`"2"`); `fecha` decimal o como texto.
- Varios campos mal a la vez: se informa el primero (`spec.md:16`).
- Un `id` enviado en el body se ignora (`spec.md:16`).
- Cargar dos veces el mismo partido nuevo: la segunda da `400`.

`0` goles, riesgo señalado en `plan.md:27`, está cubierto para `golesVisitante` (`tests/partidos.test.ts:6`), no para `golesLocal`.

## Límites numéricos

| Regla | Máximo | Medido | Estado |
|---|---|---|---|
| Archivo de código | 150 | `src/app.ts`: 89 | Cumple |
| Archivo de test | 200 | `tests/partidos.test.ts`: 75; `e2e/partidos.e2e.test.ts`: 35 | Cumple |
| Función | 20 | La más larga, `buscarErrorDeDatos` (36-45): 10 | Cumple |
| Handler | 12 | `POST /partidos` (81-89): 9; `GET` partidos (75-79): 5 | Cumple |
| Parámetros | 3 | 2 (`esEnteroDesde`, línea 32); `guardarResultado` usa un objeto | Cumple |
| Anidamiento | 2 | 1 | Cumple |

Los `describe` agrupan tests y no los conté como función (el de `POST /partidos` ocupa las líneas 15-57).

## Resto de los estándares

| Regla | Estado |
|---|---|
| Dominio en español, identificadores sin tildes ni ñ | Cumple |
| Comentarios en español y sobre el porqué | Cumple (`src/app.ts:25`, `tests/partidos.test.ts:10`) |
| Verbo + objeto en funciones | Cumple |
| Formato de archivos, tipos, constantes y URLs | Cumple |
| Sin números mágicos | Cumple (`FECHA_MINIMA`, `GOLES_MINIMOS`, líneas 19-20) |
| Sin código comentado, `TODO` ni `console.log` de debug | Cumple |
| Sin abstracciones "por si acaso" | Cumple |
| `<recurso>.routes.ts` | Excepción justificada: `README.md:20` pide `src/app.ts` (`plan.md:8`) |
| `app.ts` sin `listen`, datos en memoria | Cumple |
| Handler valida, llama y responde | Cumple |
| JSON, status 200/201/400/404, formato `{ "error" }` en español que nombra el campo | Cumple |
| `strict`, sin `any` explícito, `_req` | Cumple (ver hallazgo 3) |
| ID del criterio en el nombre del test | Cumple; la división a/b la autoriza `spec.md:35` |
| Dado/Cuando/Entonces, sin `if`/`for` | Cumple (`it.each` es parametrización) |
| Tests independientes | Cumple (`beforeEach`, `tests/partidos.test.ts:11-13`) |
| Vitest + supertest sin abrir puerto | Cumple |
| Un solo E2E por tarea | Cumple |

## Tareas y alcance

- **T1 a T5:** todas marcadas en `tasks.md:9-13`, y los entregables existen. El estado de la spec es `implementada` (`spec.md:4`) y el README está actualizado (`README.md:28-34`) y coincide con el código.
- **T3 antes de los E2E:** T3 está marcada (`tasks.md:11`), pero los archivos no permiten comprobar que se marcó antes de T4 ni que lo hizo la persona. Tampoco se puede comprobar que T1 estuvo en rojo. Lo tiene que confirmar la persona.
- **Alcance:** sin cambios fuera de la spec. Según el git status inicial, solo cambió `node/`, con un único archivo de código y sin dependencias nuevas (`package.json` sin modificar).

## Sugerencia

Lo único que conviene corregir es el nombre de `existeEquipo`. Si se suman tests, priorizaría los dos supuestos de `spec.md:16`, porque son decisiones escritas que hoy nada protege.

---

## Nota de la sesión que implementó (no es del revisor)

- **Hallazgo 2:** el `export` de `fixture` ya estaba en `src/app.ts` antes de esta tarea; no lo agregó este cambio.
- **Hallazgo 1:** corregido. `existeEquipo` ahora se llama `hayEquipo` en `src/app.ts`, sin cambios de comportamiento ni de tests.
