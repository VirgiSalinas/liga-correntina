# Plan: Resultados y partidos

**Módulo:** node
**Spec:** `spec.md`

## Archivo de código

- `src/app.ts` (lo indica el README; separar en `partidos.routes.ts` obligaría a tocar dos archivos)

## Enfoque

- Una función valida el body y devuelve el mensaje del primer error.
- Otra completa el partido pendiente o agrega uno nuevo en `fixture`.
- Otra filtra los partidos de un equipo y los ordena por fecha.
- Los handlers solo validan, llaman y responden.

## Estándares que aplican

- Handler ≤ 12 líneas, función ≤ 20, archivo ≤ 150. Sin `any`.
- Errores en español que nombran el campo. Status 200, 201, 400 y 404.
- Un solo E2E: por eso hay una sola historia.

## Riesgos y casos borde

- `fixture` se comparte entre tests: se restaura antes de cada uno.
- Al completar, reemplazar el objeto y no mutar el JSON importado.
- `0` goles es válido: no confundirlo con un campo faltante.
