import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import CartItem from './CartItem'
import type { CartItem as CartItemType } from '../../../shared/types'

const makeItem = (overrides?: Partial<CartItemType>): CartItemType => ({
  product: {
    id: '1',
    name: 'Wireless Headphones',
    price: 99.99,
    image: '/img.png',
    description: 'A product',
  },
  quantity: 2,
  ...overrides,
})

describe('CartItem', () => {
  it.each([
    ['product name', 'Wireless Headphones'],
    ['unit price', '$99.99'],
    ['current quantity', '2'],
    ['calculated subtotal', '$199.98'],
  ])('renders the %s', (_label, expected) => {
    render(<CartItem item={makeItem()} onUpdateQuantity={vi.fn()} onRemove={vi.fn()} />)

    expect(screen.getByText(expected)).toBeInTheDocument()
  })

  it('calls onUpdateQuantity with incremented value on + click', async () => {
    const user = userEvent.setup()
    const onUpdateQuantity = vi.fn()

    render(<CartItem item={makeItem()} onUpdateQuantity={onUpdateQuantity} onRemove={vi.fn()} />)

    await user.click(screen.getByRole('button', { name: /increase quantity/i }))

    expect(onUpdateQuantity).toHaveBeenCalledWith(3)
  })

  it('calls onUpdateQuantity with decremented value on - click', async () => {
    const user = userEvent.setup()
    const onUpdateQuantity = vi.fn()

    render(<CartItem item={makeItem()} onUpdateQuantity={onUpdateQuantity} onRemove={vi.fn()} />)

    await user.click(screen.getByRole('button', { name: /decrease quantity/i }))

    expect(onUpdateQuantity).toHaveBeenCalledWith(1)
  })

  it('disables the - button when quantity is 1', () => {
    render(<CartItem item={makeItem({ quantity: 1 })} onUpdateQuantity={vi.fn()} onRemove={vi.fn()} />)

    expect(screen.getByRole('button', { name: /decrease quantity/i })).toBeDisabled()
  })

  it('calls onRemove when remove button is clicked', async () => {
    const user = userEvent.setup()
    const onRemove = vi.fn()

    render(<CartItem item={makeItem()} onUpdateQuantity={vi.fn()} onRemove={onRemove} />)

    await user.click(screen.getByRole('button', { name: /remove/i }))

    expect(onRemove).toHaveBeenCalledTimes(1)
  })
})
