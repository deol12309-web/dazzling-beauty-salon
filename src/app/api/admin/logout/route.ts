import { NextResponse } from "next/server";
import { destroyAdminSession } from "@/lib/auth";

export async function POST(): Promise<NextResponse> {
  await destroyAdminSession();
  return NextResponse.json({ success: true });
}
