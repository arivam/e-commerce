import { products } from '../../shared/data/products'
import ProductCard from './components/ProductCard'

interface ProductCatalogProps {
  onAddToCart: (product: typeof products[number]) => void
}

function ProductCatalog({ onAddToCart }: ProductCatalogProps) {
  return (
    <section>
      <h2 className="text-xl font-bold">Products</h2>
      <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </section>
  )
}

export default ProductCatalog
