import { describe, expect, it } from 'vitest'
import { BulkDiscountStrategy } from './BulkDiscountStrategy'
import type { CartItem } from '../types'

const makeItem = (name: string, price: number, quantity: number): CartItem => ({
  product: { id: '1', name, price, image: '', description: '' },
  quantity,
})

describe('BulkDiscountStrategy', () => {
  const strategy = new BulkDiscountStrategy()

  it('has the correct name', () => {
    expect(strategy.name).toBe('Bulk Discount')
  })

  it('is not applicable when no item has 5+ units', () => {
    const items = [
      makeItem('A', 100, 3),
      makeItem('B', 50, 4),
    ]

    expect(strategy.isApplicable(items, 350)).toBe(false)
  })

  it('is applicable when an item has 5+ units', () => {
    const items = [
      makeItem('A', 100, 3),
      makeItem('B', 50, 5),
    ]

    expect(strategy.isApplicable(items, 350)).toBe(true)
  })

  it('calculates 10% of qualifying items subtotal', () => {
    const items = [makeItem('A', 100, 5)]

    expect(strategy.calculate(items, 500)).toBe(50)
  })

  it('only discounts qualifying items when there are multiple', () => {
    const items = [
      makeItem('A', 100, 3),
      makeItem('B', 200, 5),
      makeItem('C', 50, 10),
    ]

    expect(strategy.calculate(items, 850)).toBe(150)
  })
})
