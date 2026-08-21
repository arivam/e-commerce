import { renderHook, act } from '@testing-library/react'
import { describe, expect, it, beforeEach } from 'vitest'
import { CartProvider, useCart } from './CartContext'
import type { Product } from '../shared/types'

const productA: Product = {
  id: '1',
  name: 'Headphones',
  price: 99.99,
  image: '/a.png',
  description: 'A product',
}

const productB: Product = {
  id: '2',
  name: 'Keyboard',
  price: 149.99,
  image: '/b.png',
  description: 'B product',
}

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <CartProvider>{children}</CartProvider>
)

describe('CartContext', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('starts with an empty cart', () => {
    const { result } = renderHook(() => useCart(), { wrapper })

    expect(result.current.items).toEqual([])
    expect(result.current.itemCount).toBe(0)
    expect(result.current.subtotal).toBe(0)
    expect(result.current.discount).toBe(0)
    expect(result.current.total).toBe(0)
  })

  it('addItem adds a new product with quantity 1', () => {
    const { result } = renderHook(() => useCart(), { wrapper })

    act(() => result.current.addItem(productA))

    expect(result.current.items).toHaveLength(1)
    expect(result.current.items[0].product.id).toBe('1')
    expect(result.current.items[0].quantity).toBe(1)
  })

  it('addItem increments quantity if product already exists', () => {
    const { result } = renderHook(() => useCart(), { wrapper })

    act(() => result.current.addItem(productA))
    act(() => result.current.addItem(productA))

    expect(result.current.items).toHaveLength(1)
    expect(result.current.items[0].quantity).toBe(2)
  })

  it('updateQuantity changes the quantity of an item', () => {
    const { result } = renderHook(() => useCart(), { wrapper })

    act(() => result.current.addItem(productA))
    act(() => result.current.updateQuantity('1', 5))

    expect(result.current.items[0].quantity).toBe(5)
  })

  it('updateQuantity with 0 removes the item', () => {
    const { result } = renderHook(() => useCart(), { wrapper })

    act(() => result.current.addItem(productA))
    act(() => result.current.updateQuantity('1', 0))

    expect(result.current.items).toHaveLength(0)
  })

  it('removeItem removes an item from the cart', () => {
    const { result } = renderHook(() => useCart(), { wrapper })

    act(() => result.current.addItem(productA))
    act(() => result.current.addItem(productB))
    act(() => result.current.removeItem('1'))

    expect(result.current.items).toHaveLength(1)
    expect(result.current.items[0].product.id).toBe('2')
  })

  it('clearCart empties the cart', () => {
    const { result } = renderHook(() => useCart(), { wrapper })

    act(() => result.current.addItem(productA))
    act(() => result.current.addItem(productB))
    act(() => result.current.clearCart())

    expect(result.current.items).toEqual([])
    expect(result.current.itemCount).toBe(0)
    expect(result.current.subtotal).toBe(0)
  })

  it('itemCount sums all quantities', () => {
    const { result } = renderHook(() => useCart(), { wrapper })

    act(() => result.current.addItem(productA))
    act(() => result.current.addItem(productA))
    act(() => result.current.addItem(productB))

    expect(result.current.itemCount).toBe(3)
  })

  it('subtotal calculates correctly', () => {
    const { result } = renderHook(() => useCart(), { wrapper })

    act(() => result.current.addItem(productA))
    act(() => result.current.addItem(productA))
    act(() => result.current.addItem(productB))

    expect(result.current.subtotal).toBeCloseTo(349.97)
  })

  it('calculates discount and total', () => {
    const { result } = renderHook(() => useCart(), { wrapper })

    act(() => result.current.addItem(productA))
    act(() => result.current.addItem(productA))
    act(() => result.current.addItem(productA))
    act(() => result.current.addItem(productA))
    act(() => result.current.addItem(productA))

    expect(result.current.subtotal).toBeCloseTo(499.95)
    expect(result.current.discount).toBeCloseTo(117.49)
    expect(result.current.total).toBeCloseTo(382.46)
  })

  it('provides discountBreakdown details', () => {
    const { result } = renderHook(() => useCart(), { wrapper })

    act(() => result.current.addItem(productA))
    act(() => result.current.addItem(productA))
    act(() => result.current.addItem(productA))
    act(() => result.current.addItem(productA))
    act(() => result.current.addItem(productA))

    expect(result.current.discountBreakdown).toHaveLength(2)
    expect(result.current.discountBreakdown[0].name).toBe('Bulk Discount')
    expect(result.current.discountBreakdown[1].name).toBe('Order Discount')
  })
})
