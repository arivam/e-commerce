import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Skeleton from './Skeleton'

describe('Skeleton', () => {
  it('renders with pulse animation', () => {
    render(<Skeleton />)
    const el = screen.getByRole('status')
    expect(el).toHaveClass('animate-pulse')
  })

  it('renders text variant by default', () => {
    render(<Skeleton />)
    const el = screen.getByRole('status')
    expect(el).toHaveClass('h-4', 'w-full', 'rounded')
  })

  it('renders rectangular variant', () => {
    render(<Skeleton variant="rectangular" />)
    const el = screen.getByRole('status')
    expect(el).toHaveClass('rounded')
    expect(el).not.toHaveClass('rounded-full')
  })

  it('renders circular variant with full border-radius', () => {
    render(<Skeleton variant="circular" />)
    const el = screen.getByRole('status')
    expect(el).toHaveClass('rounded-full')
  })

  it('applies custom width', () => {
    render(<Skeleton width={200} />)
    const el = screen.getByRole('status')
    expect(el).toHaveStyle({ width: '200px' })
  })

  it('applies custom height', () => {
    render(<Skeleton height={40} />)
    const el = screen.getByRole('status')
    expect(el).toHaveStyle({ height: '40px' })
  })
})
