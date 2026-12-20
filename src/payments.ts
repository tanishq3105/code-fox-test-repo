type Req = { body: { amount?: unknown } };

export function charge(req: Req) {
  const amount = Number(req.body.amount);
  return { charged: amount };
}
