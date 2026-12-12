import request from 'supertest'
import { beforeEach, describe, expect, it } from 'vitest'
import { app, fixture } from '../src/app.js'
import partidosIniciales from '../src/data/partidos.json' with { type: 'json' }

const PENDIENTE = { fecha: 3, local: 'camba-cua', visitante: 'mandiyu', golesLocal: 2, golesVisitante: 0 }
const NUEVO = { fecha: 4, local: 'river', visitante: 'boca', golesLocal: 1, golesVisitante: 3 }
const YA_JUGADO = { fecha: 1, local: 'camba-cua', visitante: 'river', golesLocal: 5, golesVisitante: 5 }

// El fixture se comparte entre tests: cada uno arranca con los datos iniciales.
beforeEach(() => {
  fixture.splice(0, fixture.length, ...structuredClone(partidosIniciales))
})

describe('POST /partidos', () => {
  it('CA-1a: completa un partido pendiente y conserva su id', async () => {
    const res = await request(app).post('/partidos').send(PENDIENTE)

    expect(res.status).toBe(201)
    expect(res.body).toEqual({ id: 9, ...PENDIENTE })
    expect(fixture).toHaveLength(12)
    expect(fixture).toContainEqual({ id: 9, ...PENDIENTE })
  })

  it('CA-1b: crea un partido nuevo con el id siguiente', async () => {
    const res = await request(app).post('/partidos').send(NUEVO)

    expect(res.status).toBe(201)
    expect(res.body).toEqual({ id: 13, ...NUEVO })
    expect(fixture).toHaveLength(13)
    expect(fixture).toContainEqual({ id: 13, ...NUEVO })
  })

  it.each([
    { caso: 'falta la fecha', campo: 'fecha', cambio: { fecha: undefined } },
    { caso: 'la fecha es 0', campo: 'fecha', cambio: { fecha: 0 } },
    { caso: 'el local no existe', campo: 'local', cambio: { local: 'no-existe' } },
    { caso: 'el visitante no existe', campo: 'visitante', cambio: { visitante: 'no-existe' } },
    { caso: 'local y visitante son el mismo', campo: 'visitante', cambio: { visitante: 'river' } },
    { caso: 'los goles son negativos', campo: 'golesLocal', cambio: { golesLocal: -1 } },
    { caso: 'los goles no son enteros', campo: 'golesVisitante', cambio: { golesVisitante: 1.5 } },
  ])('CA-2a: rechaza datos inválidos ($caso)', async ({ campo, cambio }) => {
    const res = await request(app).post('/partidos').send({ ...NUEVO, ...cambio })

    expect(res.status).toBe(400)
    expect(res.body.error).toContain(campo)
    expect(fixture).toEqual(partidosIniciales)
  })

  it('CA-2b: rechaza un partido que ya tiene resultado, sin pisarlo', async () => {
    const res = await request(app).post('/partidos').send(YA_JUGADO)

    expect(res.status).toBe(400)
    expect(res.body.error).toContain('golesLocal')
    expect(fixture).toEqual(partidosIniciales)
  })
})

describe('GET /equipos/{id}/partidos', () => {
  it('CA-3: devuelve los partidos del equipo por fecha, incluidos los pendientes', async () => {
    fixture.reverse()

    const res = await request(app).get('/equipos/camba-cua/partidos')

    expect(res.status).toBe(200)
    expect(res.body).toEqual([partidosIniciales[0], partidosIniciales[5], partidosIniciales[8]])
  })

  it('CA-4: responde 404 y nombra el id si el equipo no existe', async () => {
    const res = await request(app).get('/equipos/no-existe/partidos')

    expect(res.status).toBe(404)
    expect(res.body.error).toMatch(/\bid\b.*no-existe/)
  })
})
