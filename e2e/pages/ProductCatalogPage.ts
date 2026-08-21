import type { Locator, Page } from '@playwright/test'

export class ProductCatalogPage {
  readonly page: Page
  readonly heading: Locator
  readonly productCards: Locator

  constructor(page: Page) {
    this.page = page
    this.heading = page.getByRole('heading', { name: 'Products' })
    this.productCards = page.getByRole('article')
  }

  async goto() {
    await this.page.goto('/')
  }

  getProduct(name: string): Locator {
    return this.page.getByRole('article').filter({ hasText: name })
  }

  async addToCart(productName: string) {
    const card = this.getProduct(productName)
    await card.getByRole('button', { name: 'Add to Cart' }).click()
  }
}
