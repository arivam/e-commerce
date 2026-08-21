import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import ProductCatalog from './ProductCatalog'

const ADD_TO_CART = 'Add to Cart'
const PRODUCT_ONE = 'Product One'

vi.mock('../../shared/data/products', () => ({
  products: [
    { id: '1', name: 'Product One', price: 10, image: '/img1.png', description: 'First product' },
    { id: '2', name: 'Product Two', price: 20, image: '/img2.png', description: 'Second product' },
  ],
}))

describe('ProductCatalog', () => {
  it('renders a heading "Products"', () => {
    render(<ProductCatalog onAddToCart={vi.fn()} />)

    expect(screen.getByRole('heading', { level: 2, name: 'Products' })).toBeInTheDocument()
  })

  it('renders a ProductCard for each product', () => {
    render(<ProductCatalog onAddToCart={vi.fn()} />)

    expect(screen.getByRole('heading', { name: PRODUCT_ONE })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Product Two' })).toBeInTheDocument()
  })

  it('passes onAddToCart to each ProductCard', async () => {
    const user = (await import('@testing-library/user-event')).default.setup()
    const onAddToCart = vi.fn()

    render(<ProductCatalog onAddToCart={onAddToCart} />)

    const buttons = screen.getAllByRole('button', { name: ADD_TO_CART })
    await user.click(buttons[0])

    expect(onAddToCart).toHaveBeenCalledTimes(1)
    expect(onAddToCart).toHaveBeenCalledWith(
      expect.objectContaining({ id: '1', name: PRODUCT_ONE })
    )
  })
})
