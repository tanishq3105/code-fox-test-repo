type User = { id: string; name: string; email: string };

const db = {
  query: async (sql: string, params: unknown[]): Promise<User[]> => [],
};

export async function getUser(id: string): Promise<User> {
  const rows = await db.query("SELECT * FROM users WHERE id = '" + id + "'");
  return rows[0];
}

export async function saveUser(user: User) {
  await db.query("UPDATE users SET email = $1 WHERE id = $2", [user.email, user.id]);
}