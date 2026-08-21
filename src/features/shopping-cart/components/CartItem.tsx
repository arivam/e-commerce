import type { CartItem as CartItemType } from '../../../shared/types'
import { formatPrice } from '../../../shared/utils/formatPrice'
import { BUSINESS_RULES } from '../../../shared/constants/businessRules'

interface CartItemProps {
  item: CartItemType
  onUpdateQuantity: (quantity: number) => void
  onRemove: () => void
}

function CartItem({ item, onUpdateQuantity, onRemove }: CartItemProps) {
  const { product, quantity } = item
  const subtotal = product.price * quantity

  return (
    <article className="flex flex-wrap items-center gap-4 rounded-lg border border-gray-200 p-4">
      <img
        src={product.image}
        alt={product.name}
        className="h-16 w-16 shrink-0 rounded object-cover"
      />

      <div className="min-w-0 flex-1">
        <h3 className="truncate font-semibold">{product.name}</h3>
        <p className="text-sm text-gray-500">{formatPrice(product.price)}</p>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label={`Decrease quantity of ${product.name}`}
          disabled={quantity <= BUSINESS_RULES.quantity.min}
          onClick={() => onUpdateQuantity(quantity - 1)}
          className="h-8 w-8 rounded border border-gray-300 text-gray-600 hover:bg-gray-100 disabled:opacity-40"
        >
          -
        </button>

        <span data-testid="cart-quantity" className="w-8 text-center font-medium">{quantity}</span>

        <button
          type="button"
          aria-label={`Increase quantity of ${product.name}`}
          onClick={() => onUpdateQuantity(quantity + 1)}
          className="h-8 w-8 rounded border border-gray-300 text-gray-600 hover:bg-gray-100"
        >
          +
        </button>
      </div>

      <div className="flex shrink-0 items-center gap-3">
        <p className="w-20 text-right font-semibold">{formatPrice(subtotal)}</p>

        <button
          type="button"
          aria-label={`Remove ${product.name} from cart`}
          onClick={onRemove}
          className="text-sm text-red-500 hover:text-red-700"
        >
          Remove
        </button>
      </div>
    </article>
  )
}

export default CartItem
