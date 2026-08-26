import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import bcrypt from 'bcryptjs';
import { prisma } from './prisma';
import type { Role } from '@prisma/client';

const SESSION_COOKIE = 'asil_admin_session';
const maxAgeMs = 1000 * 60 * 60 * 8;
export async function hashPassword(password: string) { return bcrypt.hash(password, 12); }
export async function verifyPassword(password: string, hash: string) { return bcrypt.compare(password, hash); }
export async function getSession() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const session = await prisma.session.findUnique({ where: { token }, include: { user: true } });
  if (!session || session.expiresAt < new Date()) return null;
  return session;
}
export async function requireAdmin(roles: Role[] = ['ADMIN', 'EDITOR', 'MANAGER']) {
  const session = await getSession();
  if (!session || !roles.includes(session.user.role)) redirect('/admin/login');
  return session;
}
export async function createSession(userId: string) {
  const token = crypto.randomUUID() + crypto.randomUUID();
  await prisma.session.create({ data: { userId, token, expiresAt: new Date(Date.now() + maxAgeMs) } });
  (await cookies()).set(SESSION_COOKIE, token, { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', maxAge: maxAgeMs / 1000, path: '/' });
}
export async function destroySession() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (token) await prisma.session.deleteMany({ where: { token } });
  store.delete(SESSION_COOKIE);
}
