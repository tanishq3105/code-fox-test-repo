import { getPrice } from "./price";

export function cartTotal(ids: string[]) {
  return ids.reduce((sum, id) => sum + getPrice(id), 0);
}
