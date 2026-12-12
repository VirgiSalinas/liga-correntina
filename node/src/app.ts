import express from 'express'
import equipos from './data/equipos.json' with { type: 'json' }
import partidos from './data/partidos.json' with { type: 'json' }

type Resultado = {
  fecha: number
  local: string
  visitante: string
  golesLocal: number
  golesVisitante: number
}

type Partido = Omit<Resultado, 'golesLocal' | 'golesVisitante'> & {
  id: number
  golesLocal: number | null
  golesVisitante: number | null
}

const FECHA_MINIMA = 1
const GOLES_MINIMOS = 0

export const app = express()
app.use(express.json())

// Partidos en memoria: se reinician al reiniciar el servidor.
export const fixture: Partido[] = [...partidos]

function hayEquipo(id: unknown): boolean {
  return equipos.some((equipo) => equipo.id === id)
}

function esEnteroDesde(valor: unknown, minimo: number): boolean {
  return Number.isInteger(valor) && Number(valor) >= minimo
}

function buscarErrorDeDatos(datos: Partial<Record<keyof Resultado, unknown>>): string | undefined {
  const { fecha, local, visitante, golesLocal, golesVisitante } = datos
  if (!esEnteroDesde(fecha, FECHA_MINIMA)) return `fecha: tiene que ser un entero desde ${FECHA_MINIMA}`
  if (!hayEquipo(local)) return 'local: el equipo no existe'
  if (!hayEquipo(visitante)) return 'visitante: el equipo no existe'
  if (local === visitante) return 'visitante: tiene que ser distinto de local'
  if (!esEnteroDesde(golesLocal, GOLES_MINIMOS)) return `golesLocal: tiene que ser un entero desde ${GOLES_MINIMOS}`
  if (!esEnteroDesde(golesVisitante, GOLES_MINIMOS)) return `golesVisitante: tiene que ser un entero desde ${GOLES_MINIMOS}`
  return undefined
}

function buscarIndice({ fecha, local, visitante }: Resultado): number {
  return fixture.findIndex((p) => p.fecha === fecha && p.local === local && p.visitante === visitante)
}

function tieneResultado(resultado: Resultado): boolean {
  const partido = fixture[buscarIndice(resultado)]
  return partido !== undefined && partido.golesLocal !== null
}

function guardarResultado({ fecha, local, visitante, golesLocal, golesVisitante }: Resultado): Partido {
  const indice = buscarIndice({ fecha, local, visitante, golesLocal, golesVisitante })
  const id = fixture[indice]?.id ?? Math.max(0, ...fixture.map((p) => p.id)) + 1
  const partido = { id, fecha, local, visitante, golesLocal, golesVisitante }
  if (indice === -1) fixture.push(partido)
  else fixture[indice] = partido
  return partido
}

function listarPartidosDe(equipo: string): Partido[] {
  return fixture
    .filter((p) => p.local === equipo || p.visitante === equipo)
    .sort((a, b) => a.fecha - b.fecha)
}

app.get('/equipos', (_req, res) => {
  res.json(equipos)
})

app.get('/equipos/:id/partidos', (req, res) => {
  const { id } = req.params
  if (!hayEquipo(id)) return void res.status(404).json({ error: `id: no existe el equipo "${id}"` })
  res.json(listarPartidosDe(id))
})

app.post('/partidos', (req, res) => {
  const datos = req.body ?? {}
  const error = buscarErrorDeDatos(datos)
  if (error) return void res.status(400).json({ error })
  if (tieneResultado(datos)) {
    return void res.status(400).json({ error: 'golesLocal y golesVisitante: el partido ya tiene resultado' })
  }
  res.status(201).json(guardarResultado(datos))
})
