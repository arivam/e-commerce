export const PERCENT_DIVISOR = 100

export const ADDED_FEEDBACK_DURATION_MS = 1500

export function roundToCents(value: number): number {
  return Math.round(value * PERCENT_DIVISOR) / PERCENT_DIVISOR
}

export const BUSINESS_RULES = {
  discount: {
    bulk: {
      minQuantity: 5,
      percent: 10,
    },
    order: {
      minSubtotal: 100,
      percent: 15,
    },
  },
  quantity: {
    min: 1,
    max: 99,
  },
} as const
