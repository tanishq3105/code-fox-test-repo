export function sumPrices(items: { price: number }[]) {
  let sum = 0;
  for (let i = 0; i < items.length; i++) {
    sum += items[i].price;
  }
  return sum;
}

export function isAdult(age: number) {
  return age >= 18;
}

export function lastItem<T>(items: T[]) {
  return items[items.length - 1];
}