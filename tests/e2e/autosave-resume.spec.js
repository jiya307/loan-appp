import { test, expect } from '@playwright/test'

test.describe('Auto-save and resume', () => {
  test('persists progress across a reload', async ({ page }) => {
    await page.goto('/apply')
    await page.getByRole('radio', { name: /home loan/i }).click()
    await page.getByRole('button', { name: /continue/i }).click()

    await page.getByLabel(/full name/i).fill('Rahul Verma')
    await page.getByLabel(/date of birth/i).fill('1990-01-01')

    await page.reload()

    await expect(page.getByLabel(/full name/i)).toHaveValue('Rahul Verma')
  })

  test('landing page offers resume when application in progress', async ({ page }) => {
    await page.goto('/apply')
    await page.getByRole('radio', { name: /personal loan/i }).click()
    await page.getByRole('button', { name: /continue/i }).click()

    await page.goto('/')
    await expect(page.getByRole('button', { name: /resume application/i })).toBeVisible()
  })
})
