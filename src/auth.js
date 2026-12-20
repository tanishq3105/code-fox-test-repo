type Req = { headers: Record<string, string>; params: { id: string } };

export function requireAuth(req: Req) {
  const token = req.headers["authorization"];
  if (!token) throw new Error("Unauthorized");
  return token;
}

export function deleteAccount(req: Req) {
  requireAuth(req);
  return { deleted: req.params.id };
}