import { render, screen, act, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import ProductCard from './ProductCard'

const product = {
  id: 'p1',
  name: 'Wireless Headphones',
  price: 99.99,
  image: '/images/headphones.png',
  description: 'Premium sound quality with active noise cancellation.',
}

describe('ProductCard', () => {
  it('shows the product name', () => {
    render(<ProductCard product={product} onAddToCart={vi.fn()} />)

    expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent(
      'Wireless Headphones'
    )
  })

  it('shows the price formatted as $XX.XX', () => {
    render(<ProductCard product={product} onAddToCart={vi.fn()} />)

    expect(screen.getByText('$99.99')).toBeInTheDocument()
  })

  it('shows the product image', () => {
    render(<ProductCard product={product} onAddToCart={vi.fn()} />)

    expect(screen.getByRole('img', { name: product.name })).toHaveAttribute(
      'src',
      product.image
    )
  })

  it('calls onAddToCart with the product when clicked', async () => {
    const user = userEvent.setup()
    const onAddToCart = vi.fn().mockResolvedValue(undefined)

    render(<ProductCard product={product} onAddToCart={onAddToCart} />)
    await user.click(screen.getByRole('button', { name: /add to cart/i }))

    expect(onAddToCart).toHaveBeenCalledTimes(1)
    expect(onAddToCart).toHaveBeenCalledWith(product)
  })

  it('shows loading then success state', async () => {
    vi.useFakeTimers()
    const onAddToCart = vi.fn().mockResolvedValue(undefined)

    render(<ProductCard product={product} onAddToCart={onAddToCart} />)
    fireEvent.click(screen.getByRole('button', { name: /add to cart/i }))

    expect(screen.getByRole('button', { name: 'Adding...' })).toBeDisabled()

    await act(async () => {
      await vi.advanceTimersByTimeAsync(0)
    })

    expect(screen.getByRole('button', { name: 'Added!' })).toBeEnabled()

    act(() => vi.advanceTimersByTime(1500))

    expect(screen.getByRole('button', { name: /add to cart/i })).toBeInTheDocument()

    vi.useRealTimers()
  })

  it('shows error state when onAddToCart fails', async () => {
    vi.useFakeTimers()
    const onAddToCart = vi.fn().mockRejectedValue(new Error('Network error'))

    render(<ProductCard product={product} onAddToCart={onAddToCart} />)
    fireEvent.click(screen.getByRole('button', { name: /add to cart/i }))

    await act(async () => {
      await vi.advanceTimersByTimeAsync(0)
    })

    expect(screen.getByRole('button', { name: /failed|retry/i })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /add to cart/i })).not.toBeInTheDocument()

    vi.useRealTimers()
  })

  it('allows retry after error', async () => {
    vi.useFakeTimers()
    const onAddToCart = vi
      .fn()
      .mockRejectedValueOnce(new Error('fail'))
      .mockResolvedValueOnce(undefined)

    render(<ProductCard product={product} onAddToCart={onAddToCart} />)
    fireEvent.click(screen.getByRole('button', { name: /add to cart/i }))

    await act(async () => {
      await vi.advanceTimersByTimeAsync(0)
    })

    fireEvent.click(screen.getByRole('button', { name: /failed|retry/i }))

    await act(async () => {
      await vi.advanceTimersByTimeAsync(0)
    })

    expect(screen.getByRole('button', { name: 'Added!' })).toBeInTheDocument()

    vi.useRealTimers()
  })
})
