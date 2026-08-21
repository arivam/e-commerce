import { describe, expect, it } from 'vitest'
import { DiscountCalculator } from './DiscountCalculator'
import { BulkDiscountStrategy } from './BulkDiscountStrategy'
import { OrderDiscountStrategy } from './OrderDiscountStrategy'
import type { CartItem } from '../types'

const makeItem = (name: string, price: number, quantity: number): CartItem => ({
  product: { id: '1', name, price, image: '', description: '' },
  quantity,
})

describe('DiscountCalculator', () => {
  it('returns 0 for an empty cart', () => {
    const calculator = new DiscountCalculator([])

    expect(calculator.calculate()).toBe(0)
  })

  it('applies only bulk discount when order discount does not apply', () => {
    const items = [makeItem('A', 10, 5)]
    const calculator = new DiscountCalculator(items, [
      new BulkDiscountStrategy(),
      new OrderDiscountStrategy(),
    ])

    expect(calculator.calculate()).toBe(5)
  })

  it('applies only order discount when bulk discount does not apply', () => {
    const items = [makeItem('A', 150, 1)]
    const calculator = new DiscountCalculator(items, [
      new BulkDiscountStrategy(),
      new OrderDiscountStrategy(),
    ])

    expect(calculator.calculate()).toBe(22.5)
  })

  it('applies both strategies sequentially when both apply', () => {
    const items = [makeItem('A', 25, 5)]
    const calculator = new DiscountCalculator(items, [
      new BulkDiscountStrategy(),
      new OrderDiscountStrategy(),
    ])

    const total = calculator.calculate()

    expect(total).toBeGreaterThan(0)
    expect(total).toBeCloseTo(29.38, 2)
  })

  it('getBreakdown returns details for each applied discount', () => {
    const items = [makeItem('A', 25, 5)]
    const calculator = new DiscountCalculator(items, [
      new BulkDiscountStrategy(),
      new OrderDiscountStrategy(),
    ])

    calculator.calculate()
    const breakdown = calculator.getBreakdown()

    expect(breakdown).toHaveLength(2)
    expect(breakdown[0].name).toBe('Bulk Discount')
    expect(breakdown[1].name).toBe('Order Discount')
  })
})
