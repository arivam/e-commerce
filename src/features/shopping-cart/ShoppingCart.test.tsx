import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import ShoppingCart from './ShoppingCart'
import type { CartContextValue } from '../../context/types'
import type { Product } from '../../shared/types'

vi.mock('../../context/CartContext', () => ({
  useCart: vi.fn(),
}))

const { useCart } = await import('../../context/CartContext')

const productA: Product = {
  id: '1',
  name: 'Headphones',
  price: 99.99,
  image: '/a.png',
  description: 'A product',
}

const productB: Product = {
  id: '2',
  name: 'Keyboard',
  price: 149.99,
  image: '/b.png',
  description: 'B product',
}

const productC: Product = {
  id: '3',
  name: 'Webcam',
  price: 79.99,
  image: '/c.png',
  description: 'C product',
}

function stubCart(overrides: Partial<CartContextValue> = {}): CartContextValue {
  return {
    items: [],
    itemCount: 0,
    subtotal: 0,
    discount: 0,
    total: 0,
    discountBreakdown: [],
    addItem: vi.fn(),
    removeItem: vi.fn(),
    updateQuantity: vi.fn(),
    clearCart: vi.fn(),
    ...overrides,
  }
}

describe('ShoppingCart', () => {
  it('shows empty state when cart is empty', () => {
    vi.mocked(useCart).mockReturnValue(stubCart())

    render(<ShoppingCart />)

    expect(screen.getByRole('heading', { name: 'Shopping Cart' })).toBeVisible()
    expect(screen.getByText('Your cart is empty')).toBeVisible()
  })

  it('hides badge when cart is empty', () => {
    vi.mocked(useCart).mockReturnValue(stubCart())

    render(<ShoppingCart />)

    expect(screen.queryByText('0')).not.toBeInTheDocument()
  })

  it('renders a CartItem for each product in the cart', () => {
    vi.mocked(useCart).mockReturnValue(stubCart({
      items: [
        { product: productA, quantity: 1 },
        { product: productB, quantity: 2 },
        { product: productC, quantity: 1 },
      ],
      itemCount: 4,
    }))

    render(<ShoppingCart />)

    const articles = screen.getAllByRole('article')
    expect(articles).toHaveLength(3)
    expect(screen.getByText('Headphones')).toBeInTheDocument()
    expect(screen.getByText('Keyboard')).toBeInTheDocument()
    expect(screen.getByText('Webcam')).toBeInTheDocument()
  })

  it('passes correct props to CartSummary', () => {
    vi.mocked(useCart).mockReturnValue(stubCart({
      items: [{ product: productA, quantity: 2 }],
      itemCount: 2,
      subtotal: 199.98,
      discount: 20,
      total: 179.98,
      discountBreakdown: [{ name: 'Bulk Discount', amount: 20 }],
    }))

    render(<ShoppingCart />)

    expect(screen.getByText('Subtotal')).toBeInTheDocument()
    expect(screen.getByTestId('cart-subtotal')).toHaveTextContent('$199.98')
    expect(screen.getByText('Total')).toBeInTheDocument()
    expect(screen.getByTestId('cart-total')).toHaveTextContent('$179.98')
    expect(screen.getByText('Bulk Discount')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /checkout/i })).toBeInTheDocument()
  })

  it('calls updateQuantity with correct id and quantity', async () => {
    const user = userEvent.setup()
    const updateQuantity = vi.fn()

    vi.mocked(useCart).mockReturnValue(stubCart({
      items: [{ product: productA, quantity: 2 }],
      itemCount: 2,
      updateQuantity,
    }))

    render(<ShoppingCart />)

    await user.click(screen.getByRole('button', { name: /increase quantity/i }))

    expect(updateQuantity).toHaveBeenCalledWith('1', 3)
  })

  it('calls removeItem with correct id', async () => {
    const user = userEvent.setup()
    const removeItem = vi.fn()

    vi.mocked(useCart).mockReturnValue(stubCart({
      items: [{ product: productA, quantity: 1 }],
      itemCount: 1,
      removeItem,
    }))

    render(<ShoppingCart />)

    await user.click(screen.getByRole('button', { name: /remove/i }))

    expect(removeItem).toHaveBeenCalledWith('1')
  })
})
