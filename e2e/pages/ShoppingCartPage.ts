import type { Locator, Page } from '@playwright/test'

export class ShoppingCartPage {
  readonly page: Page
  readonly heading: Locator
  readonly emptyMessage: Locator
  readonly checkoutButton: Locator

  constructor(page: Page) {
    this.page = page
    this.heading = page.getByRole('heading', { name: 'Shopping Cart' })
    this.emptyMessage = page.getByText('Your cart is empty')
    this.checkoutButton = page.getByRole('button', { name: /Checkout/ })
  }

  getItem(productName: string): Locator {
    return this.page
      .getByRole('article')
      .filter({ has: this.page.getByRole('heading', { name: productName, level: 3 }) })
      .filter({ has: this.page.getByRole('button', { name: 'Remove' }) })
  }

  async getQuantity(productName: string): Promise<number> {
    const item = this.getItem(productName)
    const text = await item.locator('[data-testid="cart-quantity"]').textContent()
    return Number(text)
  }

  async increaseQuantity(productName: string) {
    const item = this.getItem(productName)
    await item.getByRole('button', { name: 'Increase quantity' }).click()
  }

  async decreaseQuantity(productName: string) {
    const item = this.getItem(productName)
    await item.getByRole('button', { name: 'Decrease quantity' }).click()
  }

  async removeItem(productName: string) {
    const item = this.getItem(productName)
    await item.getByRole('button', { name: 'Remove' }).click()
  }

  async getSubtotal(): Promise<string | null> {
    return this.page.locator('[data-testid="cart-subtotal"]').textContent()
  }

  async getTotal(): Promise<string | null> {
    return this.page.locator('[data-testid="cart-total"]').textContent()
  }
}
