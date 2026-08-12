import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import crypto from "crypto";

const SESSION_COOKIE = "dbs_admin_session";
const SESSION_EXPIRY = 8 * 60 * 60 * 1000; // 8 hours

export const AUTHORIZED_ADMIN_EMAIL = "deol12309@gmail.com";
export const AUTHORIZED_ADMIN_PHONE = "9710060068";

export interface AdminSession {
  username: string;
  email: string;
  phone: string;
  expiresAt: number;
}

function computeSignature(payload: string): string {
  const secret = process.env.SESSION_SECRET ?? "dbs-admin-secret-production-key-2026";
  return crypto.createHmac("sha256", secret).update(payload).digest("hex").substring(0, 32);
}

export async function verifyAdminCredentials(
  usernameInput: string,
  passwordInput: string
): Promise<boolean> {
  const normalized = usernameInput.trim().toLowerCase();
  const allowedUsernames = [
    AUTHORIZED_ADMIN_EMAIL.toLowerCase(),
    AUTHORIZED_ADMIN_PHONE,
    "admin",
    (process.env.ADMIN_USERNAME ?? "admin").toLowerCase(),
  ];

  if (!allowedUsernames.includes(normalized)) {
    return false;
  }

  const configuredHash = process.env.ADMIN_PASSWORD_HASH;
  const configuredPassword = process.env.ADMIN_PASSWORD ?? "admin123";

  if (configuredHash) {
    return bcrypt.compare(passwordInput, configuredHash);
  }

  return passwordInput === configuredPassword;
}

export async function createAdminSession(usernameInput: string): Promise<void> {
  const session: AdminSession = {
    username: usernameInput,
    email: AUTHORIZED_ADMIN_EMAIL,
    phone: AUTHORIZED_ADMIN_PHONE,
    expiresAt: Date.now() + SESSION_EXPIRY,
  };

  const payload = Buffer.from(JSON.stringify(session)).toString("base64");
  const signature = computeSignature(payload);
  const token = `${payload}.${signature}`;

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: SESSION_EXPIRY / 1000,
    path: "/",
  });
}

export async function getAdminSession(): Promise<AdminSession | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE)?.value;
    if (!token) return null;

    const [payload, signature] = token.split(".");
    if (!payload || !signature) return null;

    const expectedSig = computeSignature(payload);
    if (signature !== expectedSig) return null;

    const session = JSON.parse(Buffer.from(payload, "base64").toString()) as AdminSession;
    if (Date.now() > session.expiresAt) return null;

    // Enforce single authorized admin check server-side
    if (
      session.email !== AUTHORIZED_ADMIN_EMAIL &&
      session.phone !== AUTHORIZED_ADMIN_PHONE &&
      session.username !== "admin" &&
      session.username.toLowerCase() !== AUTHORIZED_ADMIN_EMAIL.toLowerCase()
    ) {
      return null;
    }

    return session;
  } catch {
    return null;
  }
}

export async function destroyAdminSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

export async function requireAdmin(): Promise<AdminSession> {
  const session = await getAdminSession();
  if (!session) {
    throw new Error("UNAUTHORIZED");
  }
  return session;
}

