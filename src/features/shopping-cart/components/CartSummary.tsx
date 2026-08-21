import { formatPrice } from '../../../shared/utils/formatPrice'
import { BUSINESS_RULES } from '../../../shared/constants/businessRules'

interface DiscountEntry {
  name: string
  amount: number
}

interface CartSummaryProps {
  subtotal: number
  discount: number
  total: number
  itemCount: number
  discountBreakdown?: DiscountEntry[]
}

function CartSummary({ subtotal, discount, total, itemCount, discountBreakdown = [] }: CartSummaryProps) {
  const remaining = BUSINESS_RULES.discount.order.minSubtotal - subtotal
  const showPromo = subtotal < BUSINESS_RULES.discount.order.minSubtotal
  const showDiscount = discount > 0

  return (
    <section className="rounded-lg bg-gray-100 p-4">
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span data-testid="cart-subtotal">{formatPrice(subtotal)}</span>
        </div>

        {showDiscount && discountBreakdown.map((entry) => (
          <div key={entry.name} className="flex justify-between text-green-600">
            <span>{entry.name}</span>
            <span>-{formatPrice(entry.amount)}</span>
          </div>
        ))}

        {showDiscount && (
          <div className="flex justify-between font-medium text-green-600">
            <span>Discount</span>
            <span>-{formatPrice(discount)}</span>
          </div>
        )}

        <div className="flex justify-between border-t border-gray-300 pt-2 text-base font-bold">
          <span>Total</span>
          <span data-testid="cart-total">{formatPrice(total)}</span>
        </div>
      </div>

      {showPromo && (
        <p className="mt-3 text-center text-sm text-amber-600">
          Add {formatPrice(remaining)} more for {BUSINESS_RULES.discount.order.percent}% off!
        </p>
      )}

      <button
        type="button"
        className="mt-4 w-full rounded-md bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700"
      >
        Checkout ({itemCount})
      </button>
    </section>
  )
}

export default CartSummary
