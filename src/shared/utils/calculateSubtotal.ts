import type { CartItem } from '../types'
import { roundToCents } from '../constants/businessRules'

export function calculateSubtotal(items: CartItem[]): number {
  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  return roundToCents(total)
}
