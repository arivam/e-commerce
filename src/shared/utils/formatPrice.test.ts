import { describe, expect, it } from 'vitest'
import { formatPrice } from './formatPrice'

describe('formatPrice', () => {
  it('formats a decimal price', () => {
    expect(formatPrice(9.99)).toBe('$9.99')
  })

  it('formats an integer price', () => {
    expect(formatPrice(50)).toBe('$50.00')
  })

  it('formats zero', () => {
    expect(formatPrice(0)).toBe('$0.00')
  })

  it('formats large numbers with thousands separator', () => {
    expect(formatPrice(1234567.89)).toBe('$1,234,567.89')
  })

  it('formats prices under $10 with leading zero', () => {
    expect(formatPrice(4.5)).toBe('$4.50')
  })

  it('throws on negative values', () => {
    expect(() => formatPrice(-10)).toThrow('Price cannot be negative')
  })
})
