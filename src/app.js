export function calculateDiscount(price, percent) {
  if (typeof price !== 'number' || price < 0) {
    throw new Error('Price must be a non-negative number');
  }
  if (typeof percent !== 'number' || percent < 0 || percent > 100) {
    throw new Error('Percent must be between 0 and 100');
  }
  return Number((price * (1 - percent / 100)).toFixed(2));
}
