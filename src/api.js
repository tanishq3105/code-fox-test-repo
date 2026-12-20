import { getUser, saveUser } from "./db";

export async function getProfile(id: string) {
  const user = await getUser(id);
  return { name: user.name, email: user.email };
}

export async function updateEmail(id: string, email: string) {
  const user = await getUser(id);
  user.email = email;
  await saveUser(user);
  return user;
}

export async function sendWelcome(id: string) {
  try {
    const user = await getUser(id);
    await sendEmail(user.email, "Welcome!");
  } catch (err) {
    console.error("welcome failed", err);
  }
}

async function sendEmail(to: string, body: string) {
  return { to, body };
}
