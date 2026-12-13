import { expect } from '@playwright/test'
import { createBdd } from 'playwright-bdd'

const { Given, When, Then } = createBdd()

Given('the checkout page is open', async ({ page }) => {
  await page.goto('/shop-demo.html')
})

Given('the customer adds {int} {string} to the cart', async ({ page }, quantity: number, name: string) => {
  const addButton = page.locator('#shop .card').filter({ hasText: name }).getByRole('button', { name: 'Add to cart' })
  for (let count = 0; count < quantity; count += 1) {
    await addButton.click()
  }
})

When('the customer attempts to add {int} {string} items', async ({ page }, quantity: number, name: string) => {
  const addButton = page.locator('#shop .card').filter({ hasText: name }).getByRole('button', { name: 'Add to cart' })
  for (let count = 0; count < quantity; count += 1) {
    await addButton.click()
  }
})

When('the customer enters valid contact details', async ({ page }) => {
  await page.getByPlaceholder('Full name').fill('Alice Okafor')
  await page.getByPlaceholder('Mobile number (for delivery updates)').fill('07700900123')
})

When('the customer submits the order', async ({ page }) => {
  await page.getByRole('button', { name: 'Pay now' }).click()
})

When('the customer applies promo code {string}', async ({ page }, code: string) => {
  await page.getByPlaceholder('Promo code').fill(code)
  await page.getByRole('button', { name: 'Apply' }).click()
})

When('the customer removes the hamper and adds {int} {string} items', async ({ page }, quantity: number, name: string) => {
  await page.getByRole('button', { name: 'Remove' }).click()
  const addButton = page.locator('#shop .card').filter({ hasText: name }).getByRole('button', { name: 'Add to cart' })
  for (let count = 0; count < quantity; count += 1) {
    await addButton.click()
  }
})

Then('the checkout total is {string}', async ({ page }, total: string) => {
  await expect(page.locator('#summary tr:last-child td:last-child')).toHaveText(total)
})

Then('the discount is {string}', async ({ page }, discount: string) => {
  await expect(page.locator('#summary tr').filter({ hasText: 'Discount' })).toContainText(discount)
})

Then('the confirmation thanks {string}', async ({ page }, name: string) => {
  await expect(page.locator('#confirm')).toContainText(`Thank you, ${name}!`)
})

Then('the confirmation shows order number {string} and status {string}', async ({ page }, number: string, status: string) => {
  await expect(page.locator('#confirm')).toContainText(`Order #${number} · status: ${status}`)
})

Then('the confirmation total is {string}', async ({ page }, total: string) => {
  await expect(page.locator('#confirm')).toContainText(`Total: ${total}`)
})

Then('the cart quantity is {string}', async ({ page }, quantity: string) => {
  await expect(page.locator('#cart input')).toHaveValue(quantity)
})

Then('the stock warning says {string}', async ({ page }, warning: string) => {
  await expect(page.locator('#toast')).toHaveText(warning)
})

Then('the minimum-order error is shown', async ({ page }) => {
  await expect(page.locator('#error')).toHaveText('The minimum order is £50.')
})

Then('no order confirmation is shown', async ({ page }) => {
  await expect(page.locator('#confirm')).toBeEmpty()
})
