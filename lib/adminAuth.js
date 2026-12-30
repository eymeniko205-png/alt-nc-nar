import crypto from 'crypto';
import { cookies } from 'next/headers';

export const ADMIN_COOKIE_NAME = 'ac_admin_session';
const SESSION_TTL_MS = 12 * 60 * 60 * 1000; // 12 saat

const DEFAULT_ADMIN_PASSWORD = 'altıncınar20262027';

function getAdminPassword() {
  return (process.env.ADMIN_PASSWORD || DEFAULT_ADMIN_PASSWORD).trim();
}

function getSessionSecret() {
  const envSecret = (process.env.ADMIN_SESSION_SECRET || '').trim();
  if (envSecret) return envSecret;
  return crypto
    .createHash('sha256')
    .update(`altincinar-admin-v8::${getAdminPassword()}`)
    .digest('hex');
}

function hashValue(val) {
  return crypto.createHash('sha256').update(String(val), 'utf8').digest();
}

export function verifyAdminPassword(candidate) {
  if (typeof candidate !== 'string' || candidate.length === 0) return false;
  const a = hashValue(candidate.trim());
  const b = hashValue(getAdminPassword());
  return crypto.timingSafeEqual(a, b);
}

function signPayload(payloadB64) {
  return crypto
    .createHmac('sha256', getSessionSecret())
    .update(payloadB64)
    .digest('base64url');
}

export function createSessionToken() {
  const now = Date.now();
  const payload = {
    role: 'admin',
    iat: now,
    exp: now + SESSION_TTL_MS,
    nonce: crypto.randomBytes(12).toString('hex')
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = signPayload(payloadB64);
  return `${payloadB64}.${sig}`;
}

export function verifySessionToken(token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payloadB64, sig] = parts;
  if (!payloadB64 || !sig) return null;

  const expected = signPayload(payloadB64);
  const sigBuf = Buffer.from(sig, 'utf8');
  const expBuf = Buffer.from(expected, 'utf8');
  if (sigBuf.length !== expBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return null;

  try {
    const payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
    if (!payload || payload.role !== 'admin') return null;
    if (typeof payload.exp !== 'number' || payload.exp < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

export function isAdminAuthenticated() {
  const store = cookies();
  const token = store.get(ADMIN_COOKIE_NAME)?.value;
  return Boolean(verifySessionToken(token));
}

export function getCookieOptions() {
  return {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production' && !process.env.ALLOW_INSECURE_COOKIE,
    path: '/',
    maxAge: Math.floor(SESSION_TTL_MS / 1000)
  };
}
