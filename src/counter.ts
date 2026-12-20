const store = new Map<string, number>();

async function load(key: string) {
  return store.get(key) ?? 0;
}

async function save(key: string, value: number) {
  store.set(key, value);
}

export async function increment(key: string) {
  const current = await load(key);
  await save(key, current + 1);
  return current + 1;
}
