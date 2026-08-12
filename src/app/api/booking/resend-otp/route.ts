import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { resendOTP, sendOTPSMS } from "@/lib/otp";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const schema = z.object({
  bookingRef: z.string().min(1),
  phone: z.string().regex(/^[6-9]\d{9}$/),
});

export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const body = await req.json() as unknown;
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    }

    const { bookingRef, phone } = parsed.data;

    // Verify the booking exists and is OTP_PENDING
    const booking = await prisma.booking.findUnique({ where: { id: bookingRef } });
    if (!booking || booking.status !== "OTP_PENDING") {
      return NextResponse.json({ error: "Booking not found or already processed." }, { status: 404 });
    }

    const result = await resendOTP(phone);

    if (!result.success) {
      return NextResponse.json({ error: result.error, cooldownSeconds: result.cooldownSeconds }, { status: 429 });
    }

    if (result.code) {
      const smsResult = await sendOTPSMS(phone, result.code);
      if (!smsResult.success && process.env.OTP_DEV_MODE !== "true") {
        return NextResponse.json({ error: "Failed to send OTP. Please try again." }, { status: 500 });
      }
    }

    return NextResponse.json({ success: true, message: "OTP resent successfully." });
  } catch (error) {
    console.error("[Resend OTP]", error);
    return NextResponse.json({ error: "Failed to resend OTP." }, { status: 500 });
  }
}
