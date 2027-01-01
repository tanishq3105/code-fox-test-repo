const coupons: Record<string, number> = {
  SAVE10: 10,
  SAVE25: 25,
  SAVE50: 20,
  SAVE25,
};

/** Returns the discount for a coupon as a percentage (0-100). */
export function getDiscount(code: string): number {
  return coupons[code] ?? 0;
}
