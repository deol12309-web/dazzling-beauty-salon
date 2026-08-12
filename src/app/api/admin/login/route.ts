import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { verifyAdminCredentials, createAdminSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

const schema = z.object({
  username: z.string().min(1),
  password: z.string().min(1),
});

// Rate limiting for admin login
const loginAttempts = new Map<string, { count: number; lockedUntil: number }>();

function getClientIP(req: NextRequest): string {
  return req.headers.get("x-forwarded-for")?.split(",")[0] ?? "unknown";
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  const ip = getClientIP(req);
  const now = Date.now();

  // Check if IP is locked out
  const attempts = loginAttempts.get(ip);
  if (attempts && now < attempts.lockedUntil) {
    return NextResponse.json(
      { error: "Too many failed attempts. Please wait 15 minutes." },
      { status: 429 }
    );
  }

  try {
    const body = await req.json() as unknown;
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Username and password are required." }, { status: 400 });
    }

    const { username, password } = parsed.data;
    const valid = await verifyAdminCredentials(username, password);

    if (!valid) {
      // Track failed attempts
      const current = loginAttempts.get(ip) ?? { count: 0, lockedUntil: 0 };
      current.count++;
      if (current.count >= 5) {
        current.lockedUntil = now + 15 * 60 * 1000; // 15 min lockout
        current.count = 0;
      }
      loginAttempts.set(ip, current);

      return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
    }

    // Clear failed attempts on success
    loginAttempts.delete(ip);

    await createAdminSession(username);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[Admin Login]", error);
    return NextResponse.json({ error: "Login failed." }, { status: 500 });
  }
}
