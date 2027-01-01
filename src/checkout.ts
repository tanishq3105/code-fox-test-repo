import { getDiscount } from "./pricing";

export function calculateTotal(prices: number[], coupon: string): number {
  const subtotal = prices.reduce((sum, price) => sum + price, 0);
  const discount = getDiscount(coupon);

  return subtotal - subtotal * discount *discount;
}
