import { getProducts, type Product } from "./catalog";

export function getCheapest(all: Product[], limit: number): Product[] {
  return getProducts(all)
    .sort((a, b) => a.price - b.price)
    .slice(0, limit);
}
//test