# Tarjeta de partido

**Módulo:** react
**Estado:** implementada

## Problema
La portada no muestra los partidos. La persona quiere ver cada uno en una tarjeta y reconocer quién ganó.

## Decisiones
- La tarjeta muestra "Fecha N", local, marcador ("2 - 1") y visitante, con el local siempre primero.
- Ganador: nombre en negrita y verde oscuro (contraste mínimo 4.5:1 sobre blanco), con "(Ganó)" al lado del nombre.
- El nombre del ganador va en un elemento `<strong>`; los tests de CA-1 lo comprueban así, no por clase CSS.
- CA-1 tiene dos casos (CA-1a y CA-1b), con un test cada uno.
- Empate: marcador y "Empate", sin destacar a nadie. La palabra "Empate" va en negrita con `fontWeight`, no con `<strong>`, que es solo para el ganador.
- Sin jugar (goles en `null`): "vs" en lugar del marcador y "Por jugarse" como etiqueta: fondo amarillo y texto oscuro (contraste mínimo 4.5:1), con los colores en constantes con nombre.
- Nombre accesible de cada tarjeta: "<local> vs <visitante>", por ejemplo "Camba Cuá FC vs River Plate".
- Se muestran los 12 partidos en el orden del JSON, debajo de los equipos, con el subtítulo "Partidos".
- Si un equipo no está en `equipos.json`, se muestra su id.
- Supuesto: si falta uno solo de los dos goles, el partido cuenta como sin jugar.

## Historias de usuario

| ID | Como | Quiero | Para |
|---|---|---|---|
| HU-1 | hincha | ver cada partido en una tarjeta en la portada | saber cómo salió y quién ganó |

## Criterios de aceptación

| ID | Historia | Dado | Cuando | Entonces |
|---|---|---|---|---|
| CA-1a | HU-1 | Camba Cuá FC 2, River Plate 1 (fecha 1) | veo la tarjeta "Camba Cuá FC vs River Plate" | dice "Fecha 1", "2 - 1" y "Camba Cuá FC (Ganó)" en `<strong>`; River Plate no dice "(Ganó)" |
| CA-1b | HU-1 | River Plate 0, Deportivo Mandiyú 1 (fecha 2) | veo la tarjeta "River Plate vs Deportivo Mandiyú" | dice "0 - 1" y "Deportivo Mandiyú (Ganó)" en `<strong>`; River Plate no dice "(Ganó)" |
| CA-2 | HU-1 | un partido 1 a 1 | veo su tarjeta | dice "1 - 1" y "Empate", y nadie dice "Ganó" |
| CA-3 | HU-1 | un partido con goles en `null` | veo su tarjeta | dice "vs" y "Por jugarse", sin marcador ni "Ganó" |
| CA-4 | HU-1 | un partido cuyo local no está en `equipos.json` | veo su tarjeta | muestra el id de ese equipo y el resto se ve igual |

El E2E de HU-1 comprueba que la portada muestra las 12 tarjetas y un ganador.

## Fuera de alcance
- Filtros, tabla de posiciones, escudos y edición de resultados.
