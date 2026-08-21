import { describe, expect, it } from 'vitest'
import { OrderDiscountStrategy } from './OrderDiscountStrategy'
import type { CartItem } from '../types'

const makeItem = (name: string, price: number, quantity: number): CartItem => ({
  product: { id: '1', name, price, image: '', description: '' },
  quantity,
})

describe('OrderDiscountStrategy', () => {
  const strategy = new OrderDiscountStrategy()

  it('has the correct name', () => {
    expect(strategy.name).toBe('Order Discount')
  })

  it('is not applicable when subtotal is less than $100', () => {
    const items = [makeItem('A', 50, 1)]

    expect(strategy.isApplicable(items, 50)).toBe(false)
  })

  it('is applicable when subtotal is $100 or more', () => {
    const items = [makeItem('A', 100, 1)]

    expect(strategy.isApplicable(items, 100)).toBe(true)
  })

  it('calculates 15% of the subtotal', () => {
    const items = [makeItem('A', 200, 1)]

    expect(strategy.calculate(items, 200)).toBe(30)
  })
})
