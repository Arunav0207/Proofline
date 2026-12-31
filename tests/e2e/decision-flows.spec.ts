import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => {
    localStorage.removeItem('proofline:review-state:v1')
    localStorage.removeItem('proofline:theme')
  })
  await page.reload()
})

const tab = (page: import('@playwright/test').Page, name: string) =>
  page.getByRole('tab', { name: new RegExp(name, 'i') })

test('clear case can be approved and approval survives reload', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Decision Review' })).toBeVisible()
  await page.getByRole('button', { name: 'Approve recommendation' }).click()
  await expect(page.getByText('Human approval')).toBeVisible()
  await expect(page.getByText('Human approval')).toBeVisible()
  await page.reload()
  await expect(page.getByText('Human approval')).toBeVisible()
})

test('unclear input blocks approval and supports manual fallback', async ({ page }) => {
  await tab(page, 'Unclear input').click()
  await expect(page.getByRole('button', { name: 'Approval blocked' })).toBeVisible()
  await page.getByRole('button', { name: 'Send to manual review' }).click()
  await expect(page.getByText('Sent to manual review')).toBeVisible()
  await page.reload()
  await tab(page, 'Unclear input').click()
  await expect(page.getByText('Sent to manual review')).toBeVisible()
})

test('policy conflict requires a source choice before correction', async ({ page }) => {
  await tab(page, 'Policy conflict').click()¶»§q«^