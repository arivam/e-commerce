import type { DiscountStrategy } from './DiscountStrategy'
import type { CartItem } from '../types'
import { BUSINESS_RULES, PERCENT_DIVISOR } from '../constants/businessRules'

export class BulkDiscountStrategy implements DiscountStrategy {
  name = 'Bulk Discount'
  description = `${BUSINESS_RULES.discount.bulk.percent}% off when you buy ${BUSINESS_RULES.discount.bulk.minQuantity}+ units of the same item`

  isApplicable(items: CartItem[]): boolean {
    return items.some((item) => item.quantity >= BUSINESS_RULES.discount.bulk.minQuantity)
  }

  calculate(items: CartItem[]): number {
    const qualifyingTotal = items
      .filter((item) => item.quantity >= BUSINESS_RULES.discount.bulk.minQuantity)
      .reduce((sum, item) => sum + item.product.price * item.quantity, 0)

    return Math.round(qualifyingTotal * BUSINESS_RULES.discount.bulk.percent) / PERCENT_DIVISOR
  }
}
