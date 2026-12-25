import { createHmac, timingSafeEqual } from "node:crypto";

export const sessionDays = 7;

const sign = (value: string, secret: string) => createHmac("sha256", secret).update(value).digest("hex");

/** Compares digests, so neither the length nor the content leaks through timing. */
export const same = (a: string, b: string) =>
  timingSafeEqual(Buffer.from(sign(a, "compare")), Buffer.from(sign(b, "compare")));

export function createSession(secret: string, now = Date.now()) {
  const expires = String(now + sessionDays * 86_400_000);
  return `${expires}.${sign(expires, secret)}`;
}

export function validSession(token: string | undefined, secret: string, now = Date.now()) {
  const [expires, signature] = token?.split(".") ?? [];
  return Boolean(expires && signature && same(signature, sign(expires, secret)) && Number(expires) > now);
}
