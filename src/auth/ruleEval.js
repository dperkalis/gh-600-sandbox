export function evaluateDiscountRule(price, minThreshold) {
  if (typeof price !== 'number' || typeof minThreshold !== 'number') {
    throw new Error('Inputs must be numbers');
  }
  return price >= minThreshold;
}
