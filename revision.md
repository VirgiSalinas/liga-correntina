# Revisión de las tareas: node y react

Resumen de las dos revisiones hechas con el agente `revisor`, que compara cada tarea con su spec y con los estándares. El revisor lee el código, pero no corre los tests.

| Módulo | Tarea | Veredicto |
|---|---|---|
| node | Resultados y partidos | Cumple la spec, sin hallazgos bloqueantes |
| react | Tarjeta de partido | Cumple la spec, sin hallazgos graves |

## node: resultados y partidos

Permite cargar el resultado de un partido y consultar los partidos de un equipo.

**Veredicto:** cumple la historia y todos los criterios. Tuvo un desvío menor del estándar y tres observaciones.

**Corregido**
- `existeEquipo` pasó a llamarse `hayEquipo`, porque el estándar pide el prefijo `es`, `tiene` o `hay` en los booleanos.

**Pendiente**
- `fixture` se exporta solo para los tests. Ya era así antes de la tarea.
- Los datos que llegan en `req.body` no tienen control de tipos, aunque se validan antes de usarlos.
- Hay mensajes de error con textos repetidos, sin constante.
- Faltan tests de casos borde. Los más importantes son los dos supuestos de la spec: se informa solo el primer error y se ignoran los campos de más.

[Revisión completa de node](node/specs/resultados-y-partidos/revision.md)

## react: tarjeta de partido

Muestra cada partido en una tarjeta y destaca quién ganó.

**Veredicto:** cumple la historia y todos los criterios. Tuvo un hallazgo medio y cuatro bajos.

**Corregido**
- `NombreEquipo` pasó a su propio archivo, con su test, porque el estándar pide un componente por archivo.
- Se agregó el test de un partido con un solo gol cargado, que se muestra como sin jugar.

**Pendiente**
- Hay textos y medidas de estilo sin constante.
- El test de CA-4 no comprueba la fecha.
- El plan no menciona los colores de la etiqueta "Por jugarse" ni el archivo nuevo.
- Faltan tests de otros casos borde, como el empate 0 a 0 o un visitante que no está en `equipos.json`.

[Revisión completa de react](react/specs/tarjeta-partido/revision.md)

## Comentarios para la clase

- **Revisar la spec antes del código ahorra trabajo.** En React,solo se probaba que gana el local . Antes de aprobarla agregué el caso del visitante (CA-1b). Si no, un código que siempre marcara al local podía pasar los tests.
- **Un test en verde puede no probar nada.** En Node, Express ya responde 404 si la ruta no existe. Por eso el test de CA-4 también revisa el mensaje de error, no solo el status.
- **El revisor ve cosas que los tests no.** Con todo en verde, el revisor encontró que una funcion no seguía los estandares de nombre (`existeEquipo`, ahora `hayEquipo`).
- **Los estándares pueden chocar.** "Un componente por archivo" contra "un archivo de código por tarea". Lo resolví con la regla de `general.md`: gana el estándar del módulo.
- **Cómo usé la IA:** con un chat implementé la tarea, con el otro preguntaba para poder entender el flujo y revisar las specs. Las mejoras salieron de ese segundo chat; las decisiones y los commits los hice yo.

