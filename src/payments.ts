type Req = { body: { amount?: unknown } };

export function charge(req: Req) {
  const amount = Number(req.body.amount);
  if (!Number.isFinite(amount) || amount <= 0) {
    throw new Error("Invalid amount");
  }
  return { charged: amount };
}
