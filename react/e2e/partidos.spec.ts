import { expect, test } from '@playwright/test'

test('HU-1: la portada muestra los 12 partidos y quién ganó', async ({ page }) => {
  await page.goto('/')

  const tarjetas = page.getByRole('list', { name: 'Partidos' }).getByRole('article')
  await expect(tarjetas).toHaveCount(12)

  const tarjeta = page.getByRole('article', { name: 'Camba Cuá FC vs River Plate' })
  await expect(tarjeta.getByText('2 - 1')).toBeVisible()
  await expect(tarjeta.getByRole('strong')).toHaveText('Camba Cuá FC (Ganó)')
})
