import type { CartItem } from '../types'
import { BUSINESS_RULES, PERCENT_DIVISOR } from '../constants/businessRules'

export function calculateBulkDiscount(items: CartItem[]): number {
  const discount = BUSINESS_RULES.discount.bulk

  const total = items
    .filter((item) => item.quantity >= discount.minQuantity)
    .reduce((sum, item) => sum + item.product.price * item.quantity, 0)

  return Math.round(total * discount.percent) / PERCENT_DIVISOR
}
