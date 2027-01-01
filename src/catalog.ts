export interface Product {
  id: string;
  price: number;
  createdAt: number;
}

let cache: Product[] | null = null;

export function getProducts(all: Product[]): Product[] {
  cache ??= [...all].sort((a, b) => b.createdAt - a.createdAt);
  return cache;
}

export function getLatestProduct(all: Product[]): Product | undefined {
  return getProducts(all)[0];
}