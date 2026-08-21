interface SkeletonProps {
  variant?: 'text' | 'rectangular' | 'circular'
  width?: number
  height?: number
}

const VARIANT_CLASSES = {
  text: 'h-4 w-full rounded',
  rectangular: 'h-12 w-full rounded',
  circular: 'h-12 w-12 rounded-full',
}

function Skeleton({ variant = 'text', width, height }: SkeletonProps) {
  return (
    <div
      role="status"
      className={`animate-pulse bg-gray-200 ${VARIANT_CLASSES[variant]}`}
      style={{
        width: width ? `${width}px` : undefined,
        height: height ? `${height}px` : undefined,
      }}
    />
  )
}

export default Skeleton
