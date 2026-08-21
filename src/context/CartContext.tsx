import { createContext, useContext, useReducer, useRef, useEffect, useMemo } from 'react'
import type { ReactNode } from 'react'
import type { CartContextValue } from './types'
import { cartReducer, loadCart } from './cartReducer'
import { DiscountCalculator } from '../shared/strategies/DiscountCalculator'
import { BulkDiscountStrategy } from '../shared/strategies/BulkDiscountStrategy'
import { OrderDiscountStrategy } from '../shared/strategies/OrderDiscountStrategy'
import { roundToCents } from '../shared/constants/businessRules'

const STORAGE_KEY = 'cart'

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const isInitialMount = useRef(true)
  const [state, dispatch] = useReducer(cartReducer, undefined, loadCart)

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false
      return
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  const itemCount = state.items.reduce((sum, i) => sum + i.quantity, 0)
  const subtotal = roundToCents(
    state.items.reduce((sum, i) => sum + i.product.price * i.quantity, 0)
  )

  const strategies = useMemo(() => [
    new BulkDiscountStrategy(),
    new OrderDiscountStrategy(),
  ], [])

  const calculator = useMemo(
    () => new DiscountCalculator(state.items, strategies),
    [state.items, strategies]
  )

  const discount = calculator.calculate()
  const total = roundToCents(subtotal - discount)
  const discountBreakdown = calculator.getBreakdown()

  const value: CartContextValue = {
    items: state.items,
    itemCount,
    subtotal,
    discount,
    total,
    discountBreakdown,
    addItem: (product) => dispatch({ type: 'ADD_ITEM', product }),
    removeItem: (productId) => dispatch({ type: 'REMOVE_ITEM', productId }),
    updateQuantity: (productId, quantity) =>
      dispatch({ type: 'UPDATE_QUANTITY', productId, quantity }),
    clearCart: () => dispatch({ type: 'CLEAR_CART' }),
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
