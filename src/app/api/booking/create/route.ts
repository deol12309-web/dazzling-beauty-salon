import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getTrustedPrice, getService, getPackage, BUSINESS_HOURS } from "@/lib/pricing";
import { createOTP, sendOTPSMS, generateBookingId } from "@/lib/otp";

export const dynamic = "force-dynamic";

const schema = z.object({
  serviceId: z.string().min(1),
  packageId: z.enum(["start", "premium", "exclusive"]),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  timeSlot: z.string().regex(/^\d{2}:\d{2}$/),
  customerName: z.string().min(2).max(100),
  customerPhone: z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  notes: z.string().max(500).optional(),
});

// Rate limiting: track submissions per phone per minute
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(phone: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(phone);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(phone, { count: 1, resetAt: now + 60_000 });
    return false;
  }
  if (entry.count >= 3) return true;
  entry.count++;
  return false;
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const body = await req.json() as unknown;
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid booking data.", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { serviceId, packageId, date, timeSlot, customerName, customerPhone, notes } = parsed.data;

    // Rate limit
    if (isRateLimited(customerPhone)) {
      return NextResponse.json({ error: "Too many requests. Please wait before trying again." }, { status: 429 });
    }

    // Validate service + package
    const service = getService(serviceId);
    const pkg = getPackage(serviceId, packageId);
    const trustedPrice = getTrustedPrice(serviceId, packageId);

    if (!service || !pkg || trustedPrice === undefined) {
      return NextResponse.json({ error: "Invalid service or package selection." }, { status: 400 });
    }

    // Validate date is not in the past and is a working day
    const selectedDate = new Date(date + "T00:00:00");
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      return NextResponse.json({ error: "Cannot book an appointment in the past." }, { status: 400 });
    }

    const dayOfWeek = selectedDate.getDay();
    if (!BUSINESS_HOURS.workingDays.includes(dayOfWeek)) {
      return NextResponse.json({ error: "We are closed on Sundays. Please select a Monday–Saturday date." }, { status: 400 });
    }

    // Validate time slot
    if (!BUSINESS_HOURS.timeSlots.includes(timeSlot)) {
      return NextResponse.json({ error: "Invalid time slot." }, { status: 400 });
    }

    // Check for existing confirmed booking in this slot
    const conflicting = await prisma.booking.findFirst({
      where: {
        date,
        timeSlot,
        status: { in: ["VERIFIED", "CONFIRMED"] },
      },
    });

    if (conflicting) {
      return NextResponse.json({ error: "This time slot is no longer available. Please select another." }, { status: 409 });
    }

    // Check for blocked slot
    const blocked = await prisma.blockedSlot.findFirst({
      where: {
        date,
        OR: [{ timeSlot }, { timeSlot: "all" }],
      },
    });

    if (blocked) {
      return NextResponse.json({ error: "This date/time is not available. Please choose another." }, { status: 409 });
    }

    // Find or create customer
    let customer = await prisma.customer.findUnique({ where: { phone: customerPhone } });
    if (!customer) {
      customer = await prisma.customer.create({
        data: { name: customerName, phone: customerPhone },
      });
    }

    // Create booking with OTP_PENDING status
    const bookingId = generateBookingId();
    const booking = await prisma.booking.create({
      data: {
        bookingId,
        customerId: customer.id,
        serviceId,
        serviceName: service.name,
        packageId,
        packageName: pkg.name,
        trustedPrice,
        date,
        timeSlot,
        notes: notes ?? "",
        status: "OTP_PENDING",
      },
    });

    // Generate and send OTP
    const otpCode = await createOTP(customerPhone);
    const smsResult = await sendOTPSMS(customerPhone, otpCode);

    if (!smsResult.success && process.env.OTP_DEV_MODE !== "true") {
      // Rollback booking if SMS fails
      await prisma.booking.delete({ where: { id: booking.id } });
      return NextResponse.json({ error: "Failed to send OTP. Please try again." }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      bookingRef: booking.id,
      bookingId: booking.bookingId,
      phone: customerPhone,
      devMode: process.env.OTP_DEV_MODE === "true",
    });
  } catch (error) {
    console.error("[Booking Create]", error);
    return NextResponse.json({ error: "An unexpected error occurred. Please try again." }, { status: 500 });
  }
}
