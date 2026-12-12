import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { Partido } from '../types'
import { TarjetaPartido } from './TarjetaPartido'

const EQUIPOS = [
  { id: 'camba-cua', nombre: 'Camba Cuá FC' },
  { id: 'river', nombre: 'River Plate' },
  { id: 'mandiyu', nombre: 'Deportivo Mandiyú' },
  { id: 'boca', nombre: 'Boca Juniors' },
]

const GANA_LOCAL: Partido = {
  id: 1, fecha: 1, local: 'camba-cua', visitante: 'river', golesLocal: 2, golesVisitante: 1,
}

function mostrarTarjeta(partido: Partido, nombre: string) {
  render(<TarjetaPartido partido={partido} equipos={EQUIPOS} />)
  return screen.getByRole('article', { name: nombre })
}

describe('TarjetaPartido', () => {
  it('CA-1a: destaca al local cuando gana', () => {
    const tarjeta = mostrarTarjeta(GANA_LOCAL, 'Camba Cuá FC vs River Plate')

    expect(within(tarjeta).getByText('Fecha 1')).toBeInTheDocument()
    expect(within(tarjeta).getByText('2 - 1')).toBeInTheDocument()
    expect(within(tarjeta).getByRole('strong')).toHaveTextContent(/^Camba Cuá FC \(Ganó\)$/)
    expect(within(tarjeta).getByText('River Plate')).toBeInTheDocument()
    expect(tarjeta).not.toHaveTextContent('River Plate (Ganó)')
  })

  it('CA-1b: destaca al visitante cuando gana', () => {
    const tarjeta = mostrarTarjeta(
      { id: 5, fecha: 2, local: 'river', visitante: 'mandiyu', golesLocal: 0, golesVisitante: 1 },
      'River Plate vs Deportivo Mandiyú',
    )

    expect(within(tarjeta).getByText('0 - 1')).toBeInTheDocument()
    expect(within(tarjeta).getByRole('strong')).toHaveTextContent(/^Deportivo Mandiyú \(Ganó\)$/)
    expect(within(tarjeta).getByText('River Plate')).toBeInTheDocument()
    expect(tarjeta).not.toHaveTextContent('River Plate (Ganó)')
  })

  it('CA-2: en un empate no destaca a nadie', () => {
    const tarjeta = mostrarTarjeta(
      { id: 2, fecha: 1, local: 'mandiyu', visitante: 'boca', golesLocal: 1, golesVisitante: 1 },
      'Deportivo Mandiyú vs Boca Juniors',
    )

    expect(within(tarjeta).getByText('1 - 1')).toBeInTheDocument()
    expect(within(tarjeta).getByText('Empate')).toBeInTheDocument()
    expect(within(tarjeta).queryByRole('strong')).not.toBeInTheDocument()
    expect(tarjeta).not.toHaveTextContent('Ganó')
  })

  it('CA-3: un partido sin jugar dice que falta jugarse', () => {
    const tarjeta = mostrarTarjeta(
      { id: 9, fecha: 3, local: 'camba-cua', visitante: 'mandiyu', golesLocal: null, golesVisitante: null },
      'Camba Cuá FC vs Deportivo Mandiyú',
    )

    expect(within(tarjeta).getByText('vs')).toBeInTheDocument()
    expect(within(tarjeta).getByText('Por jugarse')).toBeInTheDocument()
    expect(tarjeta).not.toHaveTextContent(' - ')
    expect(tarjeta).not.toHaveTextContent('Ganó')
  })

  it('CA-3: con un solo gol cargado cuenta como sin jugar', () => {
    const tarjeta = mostrarTarjeta({ ...GANA_LOCAL, golesVisitante: null }, 'Camba Cuá FC vs River Plate')

    expect(within(tarjeta).getByText('vs')).toBeInTheDocument()
    expect(within(tarjeta).getByText('Por jugarse')).toBeInTheDocument()
    expect(tarjeta).not.toHaveTextContent(' - ')
    expect(tarjeta).not.toHaveTextContent('Ganó')
  })

  it('CA-4: muestra el id si el equipo no existe', () => {
    const tarjeta = mostrarTarjeta({ ...GANA_LOCAL, local: 'desconocido' }, 'desconocido vs River Plate')

    expect(within(tarjeta).getByRole('strong')).toHaveTextContent(/^desconocido \(Ganó\)$/)
    expect(within(tarjeta).getByText('2 - 1')).toBeInTheDocument()
    expect(within(tarjeta).getByText('River Plate')).toBeInTheDocument()
  })
})
