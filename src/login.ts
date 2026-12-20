type Res = { status: (code: number) => Res; json: (body: unknown) => void };

export function login(res: Res, ok: boolean) {
  if (!ok) {
    return res.status(401).json({ error: "Invalid credentials" });
  }
  return res.status(200).json({ success: true });
}
