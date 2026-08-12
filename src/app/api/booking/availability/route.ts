import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { BUSINESS_HOURS } from "@/lib/pricing";

export const dynamic = "force-dynamic";

const schema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});

export async function GET(req: NextRequest): Promise<NextResponse> {
  try {
    const { searchParams } = new URL(req.url);
    const date = searchParams.get("date");

    const parsed = schema.safeParse({ date });
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid date format." }, { status: 400 });
    }

    const selectedDate = new Date(parsed.data.date + "T00:00:00");
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Check if it's a working day
    const dayOfWeek = selectedDate.getDay();
    if (!BUSINESS_HOURS.workingDays.includes(dayOfWeek)) {
      return NextResponse.json({ available: [], closed: true, reason: "Closed on Sundays" });
    }

    // Get all booked slots for this date
    const bookedSlots = await prisma.booking.findMany({
      where: {
        date: parsed.data.date,
        status: { in: ["OTP_PENDING", "VERIFIED", "CONFIRMED"] },
      },
      select: { timeSlot: true },
    });

    // Get blocked slots
    const blockedSlots = await prisma.blockedSlot.findMany({
      where: {
        date: parsed.data.date,
      },
      select: { timeSlot: true },
    });

    const bookedSet = new Set([
      ...bookedSlots.map((b: { timeSlot: string }) => b.timeSlot),
      ...blockedSlots.map((b: { timeSlot: string }) => b.timeSlot),
    ]);

    const isFullyBlocked = blockedSlots.some((b: { timeSlot: string }) => b.timeSlot === "all");

    if (isFullyBlocked) {
      return NextResponse.json({ available: [], closed: true, reason: "Fully booked" });
    }

    // For today, filter out past time slots
    const isToday = selectedDate.getTime() === today.getTime();
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();

    const available = BUSINESS_HOURS.timeSlots.filter((slot) => {
      if (bookedSet.has(slot)) return false;

      if (isToday) {
        const [hour, minute] = slot.split(":").map(Number);
        // Need at least 30 minutes advance
        const slotMinutes = (hour ?? 0) * 60 + (minute ?? 0);
        const nowMinutes = currentHour * 60 + currentMinute + 30;
        if (slotMinutes <= nowMinutes) return false;
      }

      return true;
    });

    return NextResponse.json({ available, closed: false });
  } catch (error) {
    console.error("[Availability]", error);
    return NextResponse.json({ error: "Failed to fetch availability." }, { status: 500 });
  }
}
