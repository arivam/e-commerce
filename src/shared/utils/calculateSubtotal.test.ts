import { describe, expect, it } from 'vitest'
import { calculateSubtotal } from './calculateSubtotal'
import type { CartItem } from '../types'

describe('calculateSubtotal', () => {
  it('returns 0 for an empty cart', () => {
    expect(calculateSubtotal([])).toBe(0)
  })

  it('calculates subtotal for a single item', () => {
    const items: CartItem[] = [
      { product: { id: '1', name: 'Headphones', price: 99.99, image: '', description: '' }, quantity: 2 },
    ]

    expect(calculateSubtotal(items)).toBeCloseTo(199.98)
  })

  it('calculates subtotal for multiple items', () => {
    const items: CartItem[] = [
      { product: { id: '1', name: 'Headphones', price: 99.99, image: '', description: '' }, quantity: 1 },
      { product: { id: '2', name: 'Keyboard', price: 129.99, image: '', description: '' }, quantity: 2 },
      { product: { id: '3', name: 'Webcam', price: 79.99, image: '', description: '' }, quantity: 1 },
    ]

    expect(calculateSubtotal(items)).toBeCloseTo(439.96)
  })
})
