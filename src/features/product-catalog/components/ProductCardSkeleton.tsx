import Skeleton from '../../../shared/components/Skeleton'

function ProductCardSkeleton() {
  return (
    <article className="rounded-lg border border-gray-200 p-4 shadow-sm">
      <Skeleton variant="rectangular" height={160} />
      <div className="mt-2 space-y-2">
        <Skeleton variant="text" width="60%" />
        <Skeleton variant="text" />
        <Skeleton variant="text" width="40%" />
      </div>
      <Skeleton variant="rectangular" height={40} />
    </article>
  )
}

export default ProductCardSkeleton
