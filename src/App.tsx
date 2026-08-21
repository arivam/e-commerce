import { useState } from 'react'
import { CartProvider, useCart } from './context/CartContext'
import ProductCatalog from './features/product-catalog/ProductCatalog'
import ShoppingCart from './features/shopping-cart/ShoppingCart'
import LoginDemo from './features/auth/LoginDemo'

function AppContent() {
  const { itemCount, addItem } = useCart()
  const [showLogin, setShowLogin] = useState(false)

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-6">
          <h1 className="text-2xl font-bold">Simple Product Shop</h1>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setShowLogin(!showLogin)}
              className="text-sm text-gray-600 hover:text-gray-900"
            >
              {showLogin ? 'Hide Login' : 'Demo Login'}
            </button>
            <div className="relative">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-gray-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"
                />
              </svg>
              {itemCount > 0 && (
                <span
                  aria-label={`${itemCount} ${itemCount === 1 ? 'item' : 'items'} in cart`}
                  className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-xs font-semibold text-white"
                >
                  {itemCount}
                </span>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        {showLogin && (
          <div className="mb-8 rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
            <LoginDemo />
          </div>
        )}

        <div className="flex flex-col gap-8 lg:flex-row">
          <div className="flex-1">
            <ProductCatalog onAddToCart={addItem} />
          </div>
          <div className="w-full lg:sticky lg:top-8 lg:h-fit lg:w-96">
            <ShoppingCart />
          </div>
        </div>
      </main>
    </div>
  )
}

function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  )
}

export default App
