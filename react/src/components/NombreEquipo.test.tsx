import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { NombreEquipo } from './NombreEquipo'

describe('NombreEquipo', () => {
  it('CA-1: destaca el nombre del ganador', () => {
    render(<NombreEquipo nombre="Camba Cuá FC" esGanador />)

    expect(screen.getByRole('strong')).toHaveTextContent(/^Camba Cuá FC \(Ganó\)$/)
  })
})
