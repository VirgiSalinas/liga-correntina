import type { AddressInfo } from 'node:net'
import type { Server } from 'node:http'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { app } from '../src/app.js'

const RESULTADO = { fecha: 3, local: 'camba-cua', visitante: 'mandiyu', golesLocal: 2, golesVisitante: 0 }

let server: Server
let url: string

beforeAll(async () => {
  await new Promise<void>((listo) => {
    server = app.listen(0, () => listo())
  })
  url = `http://localhost:${(server.address() as AddressInfo).port}`
})

afterAll(() => {
  server.close()
})

describe('E2E: resultados y partidos', () => {
  it('HU-1: carga un resultado y lo ve en los partidos del equipo', async () => {
    const carga = await fetch(`${url}/partidos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(RESULTADO),
    })
    const consulta = await fetch(`${url}/equipos/camba-cua/partidos`)

    expect(carga.status).toBe(201)
    expect(consulta.status).toBe(200)
    expect(await consulta.json()).toContainEqual({ id: 9, ...RESULTADO })
  })
})
