export function formatPrice(price: number): string {
  if (price < 0) {
    throw new Error('Price cannot be negative')
  }

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price)
}
