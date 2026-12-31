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
  await tab(page, 'Policy conflict').click()
  const correct = page.getByRole('button', { name: 'Correct', exact: true })
  await expect(correct).toBeDisabled()
  await page.getByRole('button', { name: 'Use this policy' }).first().click()
  await expect(correct).toBeEnabled()
  await correct.click()
  await expect(page.getByRole('heading', { name: 'Correct recommendation' })).toBeVisible()
  await page.getByLabel('Corrected decision').fill('Apply the selected policy and verify the order date.')
  await page.getByLabel('Notes for the audit trail').fill('Selected authoritative source after checking policy versions.')
  await page.getByRole('button', { name: 'Save correction' }).click()
  await expect(page.getByText('Human correction')).toBeVisible()
  await page.reload()
  await tab(page, 'Policy conflict').click()
  await expect(page.getByText('Human correction')).toBeVisible()
})

test('high-value refund cannot be approved or overridden by an agent', async ({ page }) => {
  await tab(page, 'High-value').click()
  await expect(page.getByRole('button', { name: 'Approval blocked' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Correct', exact: true })).toBeDisabled()
  await expect(page.getByRole('button', { name: 'Reject', exact: true })).toBeDisabled()
  await page.getByRole('button', { name: 'Escalate to manager' }).click()
  await expect(page.getByText('Escalation', { exact: true })).toBeVisible()
  await page.reload()
  await tab(page, 'High-value').click()
  await expect(page.getByText('Escalation', { exact: true })).toBeVisible()
})


test('unverified damage exception exposes the Proof Gap and routes to human review', async ({ page }) => {
  await tab(page, 'Unverified exception').click()
  await expect(page.getByRole('heading', { name: 'The Proof Gap' })).toBeVisible()
  await expect(page.getByText('Applicable damage-exception policy', { exact: false }).first()).toBeVisible()
  await expect(page.getByRole('button', { name: 'Approval blocked' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Send to manual review' })).toBeVisible()
  await page.getByRole('button', { name: 'Send to manual review' }).click()
  await expect(page.getByText('Decision recorded')).toBeVisible()
  await page.reload()
  await tab(page, 'Unverified exception').click()
  await expect(page.getByText('Decision recorded')).toBeVisible()
})


test('dashboard is responsive and has no horizontal overflow on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Decision Review' })).toBeVisible()
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth,
  }))
  expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport)
  await tab(page, 'Policy conflict').click()
  await expect(page.getByText(/conflicting/i).first()).toBeVisible()
})

test('public demo renders five seeded cases and navigation remains accessible', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto('/')
  await expect(page.getByRole('tab')).toHaveCount(5)
  await expect(page.getByRole('tab', { name: /Unverified exception/i })).toBeVisible()
  await page.getByRole('tab', { name: /Unclear input/i }).focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('tabpanel')).toContainText(/missing/i)
  expect(errors).toEqual([])
})
