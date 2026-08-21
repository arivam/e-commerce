import { describe, expect, it } from 'vitest'
import { calculateBulkDiscount } from './calculateBulkDiscount'
import type { CartItem } from '../types'

const makeItem = (name: string, price: number, quantity: number): CartItem => ({
  product: { id: '1', name, price, image: '', description: '' },
  quantity,
})

describe('calculateBulkDiscount', () => {
  it('returns 0 when no item qualifies', () => {
    const items = [makeItem('A', 100, 4)]

    expect(calculateBulkDiscount(items)).toBe(0)
  })

  it('applies 10% discount on a single item with exactly 5 units', () => {
    const items = [makeItem('A', 100, 5)]

    expect(calculateBulkDiscount(items)).toBe(50)
  })

  it('applies 10% discount on a single item with more than 5 units', () => {
    const items = [makeItem('A', 100, 10)]

    expect(calculateBulkDiscount(items)).toBe(100)
  })

  it('only discounts items that qualify, ignoring others', () => {
    const items = [
      makeItem('A', 100, 3),
      makeItem('B', 200, 5),
      makeItem('C', 50, 10),
    ]

    expect(calculateBulkDiscount(items)).toBe(150)
  })
})
