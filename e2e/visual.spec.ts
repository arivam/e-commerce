import { test, expect } from '@playwright/test'
import { ProductCatalogPage } from './pages/ProductCatalogPage'
import { ShoppingCartPage } from './pages/ShoppingCartPage'

test.describe('Visual regression', () => {
  test('homepage with product catalog', async ({ page }) => {
    const catalog = new ProductCatalogPage(page)
    await catalog.goto()

    await expect(catalog.heading).toBeVisible()
    await expect(catalog.productCards.first()).toBeVisible()

    await expect(page).toHaveScreenshot('homepage-catalog.png')
  })

  test('shopping cart with items', async ({ page }) => {
    const catalog = new ProductCatalogPage(page)
    const cart = new ShoppingCartPage(page)
    await catalog.goto()

    await catalog.addToCart('Wireless Headphones')
    await catalog.addToCart('Smartwatch Pro')
    await catalog.addToCart('USB-C Hub')
    await cart.increaseQuantity('USB-C Hub')

    await expect(cart.heading).toBeVisible()
    await expect(cart.checkoutButton).toBeVisible()

    await expect(page).toHaveScreenshot('cart-with-items.png')
  })
})
