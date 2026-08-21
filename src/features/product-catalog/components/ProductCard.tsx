import { useState } from 'react'
import type { Product } from '../../../shared/types'
import { formatPrice } from '../../../shared/utils/formatPrice'
import { ADDED_FEEDBACK_DURATION_MS } from '../../../shared/constants/businessRules'

type ButtonStatus = 'idle' | 'loading' | 'success' | 'error'

interface ProductCardProps {
  product: Product
  onAddToCart: (product: Product) => void | Promise<void>
}

const STATUS_CONFIG: Record<ButtonStatus, { text: string; className: string }> = {
  idle: { text: 'Add to Cart', className: 'bg-blue-600 hover:bg-blue-700' },
  loading: { text: 'Adding...', className: 'bg-gray-400 cursor-wait' },
  success: { text: 'Added!', className: 'bg-green-500' },
  error: { text: 'Failed – Retry', className: 'bg-red-500 hover:bg-red-600' },
}

function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [status, setStatus] = useState<ButtonStatus>('idle')

  const handleClick = async () => {
    setStatus('loading')
    try {
      await onAddToCart(product)
      setStatus('success')
    } catch {
      setStatus('error')
      return
    }
    setTimeout(() => setStatus('idle'), ADDED_FEEDBACK_DURATION_MS)
  }

  const { text, className } = STATUS_CONFIG[status]

  return (
    <article className="rounded-lg border border-gray-200 p-4 shadow-sm">
      <img
        src={product.image}
        alt={product.name}
        className="h-40 w-full rounded-md object-cover"
      />
      <h3 className="mt-2 text-lg font-semibold">{product.name}</h3>
      <p className="text-sm text-gray-500 line-clamp-2">{product.description}</p>
      <p className="text-gray-600">{formatPrice(product.price)}</p>
      <button
        type="button"
        onClick={handleClick}
        disabled={status === 'loading'}
        className={`mt-3 w-full rounded-md px-4 py-2 text-white transition ${className}`}
      >
        {text}
      </button>
    </article>
  )
}

export default ProductCard
