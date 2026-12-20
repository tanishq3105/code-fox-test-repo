import { getUser } from "./db";

export async function loadSession(id: string) {
  try {
    const user = await getUser(id);
    return { id: user.id, name: user.name };
  } catch (err) {
    console.error("session load failed", err);
    return null;
  }
}
