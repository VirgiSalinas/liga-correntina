# Plan: Tarjeta de partido

**Módulo:** react
**Spec:** `spec.md`

## Archivo de código
- `src/components/TarjetaPartido.tsx`
- Además, `src/App.tsx` solo para mostrar las tarjetas (lo pide el README).

## Enfoque
- `TarjetaPartido` recibe `partido` y `equipos` por props y dibuja un `article` con `aria-label`.
- Funciones puras fuera del componente buscan el nombre del equipo y calculan el resultado.
- El verde oscuro es una constante en el mismo archivo.
- `App` recorre `partidos.json` en una lista con `key={partido.id}`.

## Estándares que aplican
- Funciones de hasta 20 líneas, componente de hasta 50, sin textos ni números mágicos.
- Tests por rol, no por clase CSS. Lo que se dice con color también se dice con texto.

## Riesgos y casos borde
- 0 goles es un resultado válido: comparar con `null`, no por valor falso.
- El ganador puede ser el visitante.
