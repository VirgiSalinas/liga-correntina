# Revisión: Tarjeta de partido (react)

**Veredicto:** cumple la spec. Sin hallazgos graves: 1 medio y el resto bajos.
Revisión por lectura del agente `revisor`: no se ejecutaron los tests ni el E2E.

## Historias y criterios

| ID | Código | Prueba |
|---|---|---|
| HU-1 | Cumple | `e2e/partidos.spec.ts:3` (12 tarjetas y un ganador) |
| CA-1a | Cumple | `src/components/TarjetaPartido.test.tsx:23` |
| CA-1b | Cumple | `TarjetaPartido.test.tsx:33` |
| CA-2 | Cumple | `TarjetaPartido.test.tsx:45` |
| CA-3 | Cumple | `TarjetaPartido.test.tsx:57` |
| CA-4 | Cumple | `TarjetaPartido.test.tsx:69` |

**Decisiones de la spec:** todas están en el código. Contraste calculado a mano: verde `#166534` sobre blanco ≈ 7:1; `#1f2937` sobre amarillo `#fde047` ≈ 11:1 (mínimo 4.5:1).

## Hallazgos

| Gravedad | Dónde | Regla o criterio | Detalle |
|---|---|---|---|
| Media | `src/components/TarjetaPartido.tsx:27` | react.md, "un componente por archivo" | `NombreEquipo` es un segundo componente en el archivo. Choca con "un archivo de código por tarea": decide la persona si lo separa o acepta la excepción. |
| Baja | `TarjetaPartido.tsx:29, 36, 40, 43, 48, 49` | general.md, "sin textos mágicos" | "(Ganó)", "vs" (dos veces), "Fecha", "Empate" y "Por jugarse" están sin constante. La spec solo exige constantes para los colores. |
| Baja | `TarjetaPartido.tsx:41` | general.md, "sin números mágicos" | Medidas del estilo en línea; la etiqueta sí usa una constante (`ESTILO_ETIQUETA`). |
| Baja | `TarjetaPartido.test.tsx:69` | CA-4, "el resto se ve igual" | No comprueba "Fecha 1". |
| Baja | `specs/tarjeta-partido/plan.md:13` | Plan contra código | Solo menciona el verde; faltan el amarillo y el texto oscuro de la etiqueta. |

## Casos borde sin test
- **Falta un solo gol** (supuesto de la spec): es el más importante. El código lo resuelve en `TarjetaPartido.tsx:22`.
- Empate 0 a 0.
- Visitante que no está en `equipos.json` (CA-4 solo pide el local).
- Orden del JSON, subtítulo "Partidos" y local primero.
- Estilos (colores y negrita de "Empate"): solo se ven en la prueba humana.

## Estándares verificados
- **Límites:** componente `TarjetaPartido` 21 líneas (máx. 50; el límite de react.md gana al general de 20), `App` 16, demás funciones hasta 5. Archivo de código 52 (máx. 150), de test 76 (máx. 200). Props: 2 (máx. 5).
- **Código:** `import type`, sin `any`, `key` por `id`, lógica pura fuera del componente, nombres correctos.
- **Tests:** por rol o texto, no por clase CSS; ID del criterio en el nombre; sin `if` ni `for`; un solo E2E.

## Proceso y alcance
- **Tareas:** T1 a T5 marcadas y coherentes con los archivos; spec en `implementada` y README actualizado.
- **T3 (prueba humana):** está marcada, pero no se puede comprobar que fue antes del E2E ni quién la marcó: no hay commits de la tarea. Tampoco se puede comprobar que T1 estuvo en rojo. Lo confirma la persona.
- **Código solo para que pase un test:** no hay.
- **Fuera de alcance:** nada. `src/App.tsx` es un segundo archivo de código, pero lo piden el plan y el README.

## Sugerencia
Agregar el test de un solo gol en `null` y decidir qué hacer con `NombreEquipo`. Lo demás es opcional.

---

## Después de la revisión (no es del revisor)

Las líneas citadas arriba son de la versión revisada; con estos cambios, algunas se corrieron.

**Corregido**
- **`NombreEquipo` en el mismo archivo (media):** ahora está en `src/components/NombreEquipo.tsx`, con su test al lado. La persona aceptó el archivo extra: ante un conflicto, gana el estándar del módulo. El comportamiento no cambió.
- **Falta un solo gol, sin test:** se agregó un segundo test de CA-3 (local con 2 goles, visitante en `null`). Pasó sin tocar el código, que ya resolvía el caso.

Comprobado después de los cambios: `npm test` (8 de 8), `npm run e2e` (2 de 2) y `npx tsc --noEmit` sin errores.

**Queda como está**
- Textos sin constante: "(Ganó)", "vs", "Fecha", "Empate" y "Por jugarse".
- Medidas del estilo de la tarjeta, en línea y sin constante.
- El test de CA-4 no comprueba "Fecha 1".
- `plan.md` no menciona los colores de la etiqueta ni el archivo `NombreEquipo.tsx`.
- Los demás casos borde sin test: empate 0 a 0, visitante que no está en `equipos.json`, orden del JSON, subtítulo "Partidos", local primero y estilos.
