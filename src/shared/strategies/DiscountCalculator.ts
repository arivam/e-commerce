import type { DiscountStrategy } from './DiscountStrategy'
import type { CartItem } from '../types'
import { roundToCents } from '../constants/businessRules'

interface DiscountEntry {
  name: string
  amount: number
}

export class DiscountCalculator {
  private items: CartItem[]
  private strategies: DiscountStrategy[]
  private breakdown: DiscountEntry[] = []

  constructor(items: CartItem[], strategies: DiscountStrategy[] = []) {
    this.items = items
    this.strategies = strategies
  }

  calculate(): number {
    this.breakdown = []

    const subtotal = this.items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    )

    if (subtotal === 0) return 0

    let remaining = subtotal

    for (const strategy of this.strategies) {
      if (strategy.isApplicable(this.items, remaining)) {
        const amount = strategy.calculate(this.items, remaining)
        this.breakdown.push({ name: strategy.name, amount })
        remaining -= amount
      }
    }

    return roundToCents(subtotal - remaining)
  }

  getBreakdown(): DiscountEntry[] {
    return this.breakdown
  }
}
