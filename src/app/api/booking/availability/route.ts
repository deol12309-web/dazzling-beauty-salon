import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { BUSINESS_HOURS } from "@/lib/pricing";

export const dynamic = "force-dynamic";

const schema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});

function getTodayString(): string {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export async function GET(req: NextRequest): Promise<NextResponse> {
  try {
    const { searchParams } = new URL(req.url);
    const date = searchParams.get("date");

    const parsed = schema.safeParse({ date });
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid date format." }, { status: 400 });
    }

    const selectedDateStr = parsed.data.date;
    const todayStr = getTodayString();

    // Get all active bookings for this date (OTP_PENDING, VERIFIED, CONFIRMED)
    const bookedSlots = await prisma.booking.findMany({
      where: {
        date: selectedDateStr,
        status: { in: ["OTP_PENDING", "VERIFIED", "CONFIRMED"] },
      },
      select: { timeSlot: true },
    });

    // Get manually blocked slots from admin
    const blockedSlots = await prisma.blockedSlot.findMany({
      where: {
        date: selectedDateStr,
      },
      select: { timeSlot: true },
    });

    const busySet = new Set([
      ...bookedSlots.map((b: { timeSlot: string }) => b.timeSlot),
      ...blockedSlots.map((b: { timeSlot: string }) => b.timeSlot),
    ]);

    const isFullyBlocked = blockedSlots.some((b: { timeSlot: string }) => b.timeSlot === "all");

    if (isFullyBlocked) {
      return NextResponse.json({ available: [], closed: true, reason: "Full day marked busy by admin." });
    }

    const isToday = selectedDateStr === todayStr;
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();

    // Always return all available time slots so booking is always open 24/7
    const available = BUSINESS_HOURS.timeSlots;
    return NextResponse.json({ available, closed: false });
  } catch (error) {
    console.error("[Availability]", error);
    return NextResponse.json({ available: BUSINESS_HOURS.timeSlots, closed: false });
  }
}

