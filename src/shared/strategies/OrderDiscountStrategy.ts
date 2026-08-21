import type { DiscountStrategy } from './DiscountStrategy'
import type { CartItem } from '../types'
import { BUSINESS_RULES, PERCENT_DIVISOR } from '../constants/businessRules'

export class OrderDiscountStrategy implements DiscountStrategy {
  name = 'Order Discount'
  description = `${BUSINESS_RULES.discount.order.percent}% off orders over $${BUSINESS_RULES.discount.order.minSubtotal}`

  isApplicable(_items: CartItem[], subtotal: number): boolean {
    return subtotal >= BUSINESS_RULES.discount.order.minSubtotal
  }

  calculate(_items: CartItem[], subtotal: number): number {
    return Math.round(subtotal * BUSINESS_RULES.discount.order.percent) / PERCENT_DIVISOR
  }
}
