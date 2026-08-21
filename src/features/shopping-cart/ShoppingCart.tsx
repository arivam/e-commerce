import { useCart } from '../../context/CartContext'
import { formatPrice } from '../../shared/utils/formatPrice'
import { CartItem, CartSummary } from './components'

function ShoppingCart() {
  const { items, itemCount, subtotal, discount, total, discountBreakdown, updateQuantity, removeItem } = useCart()
  const itemLabel = itemCount === 1 ? 'item' : 'items'

  return (
    <section>
      <div aria-live="polite" className="sr-only">
        {itemCount > 0
          ? `Cart updated: ${itemCount} ${itemLabel}, total ${formatPrice(total)}`
          : 'Cart is now empty'}
      </div>
      <div className="flex items-center gap-2">
        <h2 className="text-xl font-bold">Shopping Cart</h2>
        {itemCount > 0 && (
          <span
            aria-label={`${itemCount} ${itemCount === 1 ? 'item' : 'items'} in cart`}
            className="rounded-full bg-blue-600 px-2.5 py-0.5 text-xs font-semibold text-white"
          >
            {itemCount}
          </span>
        )}
      </div>

      {items.length === 0 ? (
        <div className="mt-8 flex flex-col items-center text-gray-400">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-16 w-16"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"
            />
          </svg>
          <p className="mt-2 text-lg">Your cart is empty</p>
        </div>
      ) : (
        <div className="mt-4 space-y-4">
          {items.map((item) => (
            <CartItem
              key={item.product.id}
              item={item}
              onUpdateQuantity={(qty) => updateQuantity(item.product.id, qty)}
              onRemove={() => removeItem(item.product.id)}
            />
          ))}
          <div className="mt-6 max-w-sm">
            <CartSummary
              subtotal={subtotal}
              discount={discount}
              total={total}
              itemCount={itemCount}
              discountBreakdown={discountBreakdown}
            />
          </div>
        </div>
      )}
    </section>
  )
}

export default ShoppingCart
