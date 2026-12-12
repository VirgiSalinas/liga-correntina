# Resultados y partidos

**Módulo:** node
**Estado:** implementada

## Problema
La API solo lista equipos: no se puede cargar un resultado ni consultar los partidos de un equipo.

## Decisiones

- `POST /partidos` recibe `fecha`, `local`, `visitante`, `golesLocal`, `golesVisitante`.
- Un partido se identifica por `fecha` + `local` + `visitante`. Si está pendiente (goles `null`), se completa; si no existe, se crea con el `id` siguiente. No se controla si el equipo ya juega esa fecha.
- Es inválido: campo faltante, goles que no son enteros ≥ 0, fecha que no es entero ≥ 1, equipo inexistente, local igual a visitante.
- Si el partido ya tiene resultado, se rechaza con `400` y no se pisa.
- Error: `{ "error": "mensaje" }`, y el mensaje nombra el campo que está mal.
- Supuestos: si hay varios campos mal, se informa el primero; los campos de más (como `id`) se ignoran.

## Historias de usuario

| ID | Como | Quiero | Para |
|---|---|---|---|
| HU-1 | organizador de la liga | cargar un resultado y verlo en los partidos del equipo | seguir su campaña |

## Criterios de aceptación

| ID | Historia | Dado | Cuando | Entonces |
|---|---|---|---|---|
| CA-1 | HU-1 | un partido pendiente, o uno que no está en el fixture | cargo un resultado válido | `201` con el partido completo: conserva su `id` si estaba pendiente, o recibe el siguiente si es nuevo |
| CA-2 | HU-1 | datos inválidos, o un partido que ya tiene resultado | intento cargarlo | `400`, el error nombra el campo y los partidos no cambian |
| CA-3 | HU-1 | un equipo que existe | hago `GET /equipos/{id}/partidos` | `200` con sus partidos de local y visitante, por fecha, incluidos los pendientes |
| CA-4 | HU-1 | un equipo que no existe | hago `GET /equipos/{id}/partidos` | `404` con un error que nombra el `id` |

**Aclaraciones de la aprobación**

- Un test por caso: CA-1a (completa un pendiente), CA-1b (crea uno nuevo), CA-2a (datos inválidos), CA-2b (ya tiene resultado).
- El test de CA-4 revisa el status `404` y que el error nombre el `id`: Express ya devuelve `404` si la ruta no existe.

## Fuera de alcance
- Editar o borrar resultados, tabla de posiciones, filtros, login, guardar en disco.
- Cambiar la respuesta de Express ante un JSON mal formado.
