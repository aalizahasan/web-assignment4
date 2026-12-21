import { cookies } from 'next/headers';
import { createHmac, timingSafeEqual } from 'node:crypto';
/** No demo login exists; a real identity provider must issue signed cookies. */
export async function getSession() {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) return null;
  const token = (await cookies()).get('session')?.value;
  if (!token) return null;
  const dot = token.lastIndexOf('.');
  if (dot < 1) return null;
  const payload = token.slice(0,dot), sig = token.slice(dot+1);
  if (!/^[a-f0-9]{64}$/.test(sig)) return null;
  const expected = createHmac('sha256',secret).update(payload).digest();
  if (!timingSafeEqual(Buffer.from(sig,'hex'),expected)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload,'base64url').toString('utf8'));
    if (typeof data.userId !== 'string' || !['admin','user'].includes(data.role) ||
        !Number.isSafeInteger(data.exp) || data.exp <= Date.now()/1000) return null;
    return data;
  } catch { return null; }
}
