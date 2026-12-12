# Node: resultados y partidos

**Pedido:** "Quiero cargar resultados y consultar los partidos de un equipo."

## Los 2 endpoints

| Endpoint | Para qué |
|---|---|
| `POST /partidos` | Cargar el resultado de un partido |
| `GET /equipos/{id}/partidos` | Ver los partidos de un equipo |

Forma de un partido:

```json
{ "id": 1, "fecha": 1, "local": "camba-cua", "visitante": "river", "golesLocal": 2, "golesVisitante": 1 }
```

Los datos se guardan en memoria.

- Dónde: los dos endpoints en `src/app.ts`.
- Ejemplo a seguir: `GET /equipos` y `tests/equipos.test.ts`.
- E2E: en `e2e/`. Una sola prueba: cargar un resultado y verlo al consultar el equipo.

El pedido está incompleto a propósito: descubrí qué falta decidir.

Probar a mano: `npm run dev` (puerto 3000)

## Qué hace

- `POST /partidos` recibe `fecha`, `local`, `visitante`, `golesLocal` y `golesVisitante`. Completa el partido si estaba pendiente o lo crea si no existe, y responde `201`.
- Si un dato es inválido o el partido ya tiene resultado, responde `400` con `{ "error": "..." }`, que nombra el campo.
- `GET /equipos/{id}/partidos` devuelve los partidos del equipo por fecha; los pendientes tienen los goles en `null`. Si el equipo no existe, responde `404`.

Cómo probarlo: `npm test` y `npm run e2e`. Detalle en `specs/resultados-y-partidos/spec.md`.
