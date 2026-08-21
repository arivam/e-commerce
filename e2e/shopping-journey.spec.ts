import { test, expect } from '@playwright/test'
import { ProductCatalogPage } from './pages/ProductCatalogPage'
import { ShoppingCartPage } from './pages/ShoppingCartPage'

const CHEAP_PRODUCT = 'USB-C Hub'
const REGULAR_PRODUCT = 'Wireless Headphones'

test.describe('Shopping journey', () => {
  let catalog: ProductCatalogPage
  let cart: ShoppingCartPage

  test.beforeEach(async ({ page }) => {
    catalog = new ProductCatalogPage(page)
    cart = new ShoppingCartPage(page)
    await catalog.goto()
    await page.evaluate(() => localStorage.clear())
    await catalog.goto()
  })

  test('cart is empty initially', async () => {
    await expect(cart.emptyMessage).toBeVisible()
    await expect(cart.checkoutButton).not.toBeVisible()
  })

  test('adding a product shows it in the cart', async () => {
    await catalog.addToCart(REGULAR_PRODUCT)

    const item = cart.getItem(REGULAR_PRODUCT)
    await expect(item).toBeVisible()
    await expect(cart.emptyMessage).not.toBeVisible()
    await expect(cart.checkoutButton).toBeVisible()
  })

  test('adding the same product twice increments quantity', async () => {
    await catalog.addToCart(REGULAR_PRODUCT)
    await catalog.addToCart(REGULAR_PRODUCT)

    expect(await cart.getQuantity(REGULAR_PRODUCT)).toBe(2)
  })

  test('+/- buttons modify quantity correctly', async () => {
    await catalog.addToCart(REGULAR_PRODUCT)
    await cart.increaseQuantity(REGULAR_PRODUCT)
    await cart.increaseQuantity(REGULAR_PRODUCT)

    expect(await cart.getQuantity(REGULAR_PRODUCT)).toBe(3)

    await cart.decreaseQuantity(REGULAR_PRODUCT)

    expect(await cart.getQuantity(REGULAR_PRODUCT)).toBe(2)
  })

  test('remove button removes the item from the cart', async () => {
    await catalog.addToCart(REGULAR_PRODUCT)
    await expect(cart.getItem(REGULAR_PRODUCT)).toBeVisible()

    await cart.removeItem(REGULAR_PRODUCT)

    await expect(cart.getItem(REGULAR_PRODUCT)).not.toBeVisible()
    await expect(cart.emptyMessage).toBeVisible()
  })

  test('bulk discount appears when buying 5+ of the same item', async () => {
    for (let i = 0; i < 5; i++) {
      await catalog.addToCart(CHEAP_PRODUCT)
    }

    expect(await cart.getQuantity(CHEAP_PRODUCT)).toBe(5)

    await expect(cart.page.getByText('Bulk Discount')).toBeVisible()

    const subtotal = Number((await cart.getSubtotal())?.replace(/[$,]/g, ''))
    const total = Number((await cart.getTotal())?.replace(/[$,]/g, ''))
    expect(total).toBeLessThan(subtotal)
  })

  test('cart persists after page refresh', async () => {
    await catalog.addToCart(REGULAR_PRODUCT)
    await catalog.addToCart(CHEAP_PRODUCT)
    expect(await cart.getQuantity(REGULAR_PRODUCT)).toBe(1)
    expect(await cart.getQuantity(CHEAP_PRODUCT)).toBe(1)

    await catalog.page.reload()

    await expect(cart.heading).toBeVisible()
    await expect(cart.getItem(REGULAR_PRODUCT)).toBeVisible()
    await expect(cart.getItem(CHEAP_PRODUCT)).toBeVisible()
    expect(await cart.getQuantity(REGULAR_PRODUCT)).toBe(1)
    expect(await cart.getQuantity(CHEAP_PRODUCT)).toBe(1)
  })
})
