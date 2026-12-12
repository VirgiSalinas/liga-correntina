# React: tarjeta de resultado

**Pedido:** "Quiero ver cada partido en una tarjeta, y que se note quién ganó."

- Datos: `src/data/partidos.json` y `src/data/equipos.json`.
- Dónde: un componente nuevo `src/components/TarjetaPartido.tsx`, mostrado en `src/App.tsx`.
- Ejemplo a seguir: `src/components/ListaEquipos.tsx` y su test.
- E2E: en `e2e/`.

El pedido está incompleto a propósito: descubrí qué falta decidir.

Probar a mano: `npm run dev`

## Tarjetas de partido

La portada muestra los 12 partidos debajo de los equipos, una tarjeta por partido (`TarjetaPartido`):

- **Con ganador:** su nombre va en negrita y verde oscuro, con "(Ganó)" al lado.
- **Empate:** marcador y "Empate" en negrita.
- **Sin jugar:** "vs" y la etiqueta amarilla "Por jugarse".

Probar: `npm test` (criterios CA-1 a CA-4) y `npm run e2e` (HU-1).
Spec: `specs/tarjeta-partido/spec.md`.
