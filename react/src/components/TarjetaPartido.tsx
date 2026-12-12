import type { Equipo, Partido } from '../types'
import { NombreEquipo } from './NombreEquipo'

const AMARILLO = '#fde047'
const TEXTO_OSCURO = '#1f2937'

const ESTILO_ETIQUETA = {
  display: 'inline-block',
  background: AMARILLO,
  color: TEXTO_OSCURO,
  borderRadius: '0.25rem',
  padding: '0.125rem 0.5rem',
}

type Resultado = 'local' | 'visitante' | 'empate' | 'sin-jugar'

function buscarNombre(id: string, equipos: Equipo[]): string {
  return equipos.find((equipo) => equipo.id === id)?.nombre ?? id
}

function calcularResultado({ golesLocal, golesVisitante }: Partido): Resultado {
  if (golesLocal === null || golesVisitante === null) return 'sin-jugar'
  if (golesLocal === golesVisitante) return 'empate'
  return golesLocal > golesVisitante ? 'local' : 'visitante'
}

export function TarjetaPartido({ partido, equipos }: { partido: Partido; equipos: Equipo[] }) {
  const local = buscarNombre(partido.local, equipos)
  const visitante = buscarNombre(partido.visitante, equipos)
  const resultado = calcularResultado(partido)
  const marcador = resultado === 'sin-jugar' ? 'vs' : `${partido.golesLocal} - ${partido.golesVisitante}`

  return (
    <article
      aria-label={`${local} vs ${visitante}`}
      style={{ border: '1px solid', borderRadius: '0.5rem', padding: '0.75rem', marginBottom: '0.75rem' }}
    >
      <div>{`Fecha ${partido.fecha}`}</div>
      <div>
        <NombreEquipo nombre={local} esGanador={resultado === 'local'} /> <span>{marcador}</span>{' '}
        <NombreEquipo nombre={visitante} esGanador={resultado === 'visitante'} />
      </div>
      {resultado === 'empate' && <div style={{ fontWeight: 'bold' }}>Empate</div>}
      {resultado === 'sin-jugar' && <div style={ESTILO_ETIQUETA}>Por jugarse</div>}
    </article>
  )
}
