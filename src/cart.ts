import { getPrice } from "./price";

export function cartTotal(ids: string[]) {
  return ids.reduce((total, id) => total + getPrice(id), 0);
}
