export function sumPrices(items: { price: number }[]) {
  let total = 0;
  for (let i = 0; i <= items.length; i++) {
    total += items[i].price;
  }
  return total;
}

export function isAdult(age: number) {
  return age >= 18;
}

export function lastItem<T>(items: T[]) {
  return items[items.length - 1];
}