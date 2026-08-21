import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import CartSummary from './CartSummary'

const BULK_DISCOUNT = 'Bulk Discount'

describe('CartSummary', () => {
  it('renders the subtotal', () => {
    render(<CartSummary subtotal={150} discount={0} total={150} itemCount={3} />)

    expect(screen.getByText('Subtotal')).toBeInTheDocument()
    expect(screen.getAllByText('$150.00')[0]).toBeInTheDocument()
  })

  it('renders the discount when greater than 0', () => {
    render(<CartSummary subtotal={150} discount={22.5} total={127.5} itemCount={3} />)

    expect(screen.getByText('Discount')).toBeInTheDocument()
    expect(screen.getByText('-$22.50')).toBeInTheDocument()
  })

  it('does not render discount when it is 0', () => {
    render(<CartSummary subtotal={50} discount={0} total={50} itemCount={1} />)

    expect(screen.queryByText('Discount')).not.toBeInTheDocument()
  })

  it('renders the total', () => {
    render(<CartSummary subtotal={150} discount={22.5} total={127.5} itemCount={3} />)

    expect(screen.getByText('Total')).toBeInTheDocument()
    expect(screen.getByText('$127.50')).toBeInTheDocument()
  })

  it('shows promo message when subtotal is less than 100', () => {
    render(<CartSummary subtotal={80} discount={0} total={80} itemCount={2} />)

    expect(screen.getByText(/add \$20\.00 more for 15% off/i)).toBeInTheDocument()
  })

  it('does not show promo message when subtotal is 100 or more', () => {
    render(<CartSummary subtotal={100} discount={15} total={85} itemCount={3} />)

    expect(screen.queryByText(/more for 15% off/i)).not.toBeInTheDocument()
  })

  it('renders a checkout button', () => {
    render(<CartSummary subtotal={50} discount={0} total={50} itemCount={1} />)

    expect(screen.getByRole('button', { name: /checkout/i })).toBeInTheDocument()
  })

  it('renders discount breakdown entries', () => {
    const breakdown = [
      { name: BULK_DISCOUNT, amount: 12.5 },
      { name: 'Order Discount', amount: 16.875 },
    ]

    render(
      <CartSummary
        subtotal={125}
        discount={29.375}
        total={95.625}
        itemCount={5}
        discountBreakdown={breakdown}
      />
    )

    expect(screen.getByText(BULK_DISCOUNT)).toBeInTheDocument()
    expect(screen.getByText('-$12.50')).toBeInTheDocument()
    expect(screen.getByText('Order Discount')).toBeInTheDocument()
    expect(screen.getByText('-$16.88')).toBeInTheDocument()
  })

  it('renders total discount when breakdown is present', () => {
    const breakdown = [{ name: BULK_DISCOUNT, amount: 50 }]

    render(
      <CartSummary
        subtotal={500}
        discount={50}
        total={450}
        itemCount={5}
        discountBreakdown={breakdown}
      />
    )

    expect(screen.getByText('Discount')).toBeInTheDocument()
    expect(screen.getAllByText('-$50.00')).toHaveLength(2)
  })
})
