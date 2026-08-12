import { cookies } from "next/headers";
import bcrypt from "bcryptjs";

const SESSION_COOKIE = "dbs_admin_session";
const SESSION_EXPIRY = 8 * 60 * 60 * 1000; // 8 hours

interface AdminSession {
  username: string;
  expiresAt: number;
}

// ──────────────────────────────────────────────────────────────────────────────
// Verify admin credentials
// ──────────────────────────────────────────────────────────────────────────────
export async function verifyAdminCredentials(
  username: string,
  password: string
): Promise<boolean> {
  const configuredUsername = process.env.ADMIN_USERNAME ?? "admin";
  const configuredHash = process.env.ADMIN_PASSWORD_HASH ?? "";

  if (username !== configuredUsername) return false;
  if (!configuredHash) return false;

  return bcrypt.compare(password, configuredHash);
}

// ──────────────────────────────────────────────────────────────────────────────
// Create admin session
// ──────────────────────────────────────────────────────────────────────────────
export async function createAdminSession(username: string): Promise<void> {
  const session: AdminSession = {
    username,
    expiresAt: Date.now() + SESSION_EXPIRY,
  };

  // Simple base64 encoding with secret — in production use iron-session or JWT
  const secret = process.env.SESSION_SECRET ?? "dev-secret-replace-me";
  const payload = Buffer.from(JSON.stringify(session)).toString("base64");
  const signature = Buffer.from(`${payload}.${secret}`).toString("base64").substring(0, 16);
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

// ──────────────────────────────────────────────────────────────────────────────
// Verify admin session from cookie
// ──────────────────────────────────────────────────────────────────────────────
export async function getAdminSession(): Promise<AdminSession | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE)?.value;
    if (!token) return null;

    const [payload] = token.split(".");
    const session = JSON.parse(Buffer.from(payload, "base64").toString()) as AdminSession;

    if (Date.now() > session.expiresAt) return null;
    return session;
  } catch {
    return null;
  }
}

// ──────────────────────────────────────────────────────────────────────────────
// Destroy admin session
// ──────────────────────────────────────────────────────────────────────────────
export async function destroyAdminSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

// ──────────────────────────────────────────────────────────────────────────────
// Require admin — throws redirect if not authenticated
// ──────────────────────────────────────────────────────────────────────────────
export async function requireAdmin(): Promise<AdminSession> {
  const session = await getAdminSession();
  if (!session) {
    throw new Error("UNAUTHORIZED");
  }
  return session;
}
