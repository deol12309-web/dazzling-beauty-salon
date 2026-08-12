import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { BUSINESS_HOURS } from "@/lib/pricing";

export const dynamic = "force-dynamic";

const postSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  timeSlot: z.string().min(1),
  action: z.enum(["block", "unblock"]),
  reason: z.string().optional(),
});

export async function GET(req: NextRequest): Promise<NextResponse> {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const date = searchParams.get("date");
    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return NextResponse.json({ error: "Invalid date format." }, { status: 400 });
    }

    // Get bookings for date
    const bookings = await prisma.booking.findMany({
      where: {
        date,
        status: { in: ["OTP_PENDING", "VERIFIED", "CONFIRMED", "COMPLETED"] },
      },
      include: { customer: true },
    });

    // Get blocked slots for date
    const blockedSlots = await prisma.blockedSlot.findMany({
      where: { date },
    });

    const bookingMap = new Map(bookings.map((b) => [b.timeSlot, b]));
    const blockedMap = new Map(blockedSlots.map((b) => [b.timeSlot, b]));

    const slotsStatus = BUSINESS_HOURS.timeSlots.map((slot) => {
      const bk = bookingMap.get(slot);
      const blk = blockedMap.get(slot);

      if (bk) {
        return {
          timeSlot: slot,
          status: bk.status === "CONFIRMED" || bk.status === "COMPLETED" ? "BOOKED" : "OTP_PENDING",
          bookingId: bk.bookingId,
          customerName: bk.customer.name,
          customerPhone: bk.customer.phone,
          serviceName: bk.serviceName,
          packageName: bk.packageName,
        };
      }

      if (blk) {
        return {
          timeSlot: slot,
          status: "BUSY",
          reason: blk.reason ?? "Manually set to BUSY by admin",
        };
      }

      return {
        timeSlot: slot,
        status: "AVAILABLE",
      };
    });

    return NextResponse.json({
      date,
      slots: slotsStatus,
      isFullDayBlocked: blockedMap.has("all"),
    });
  } catch (error) {
    console.error("[Admin Availability GET]", error);
    return NextResponse.json({ error: "Failed to fetch admin availability." }, { status: 500 });
  }
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as unknown;
    const parsed = postSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
    }

    const { date, timeSlot, action, reason } = parsed.data;

    if (action === "block") {
      // Upsert block
      await prisma.blockedSlot.upsert({
        where: { date_timeSlot: { date, timeSlot } },
        create: { date, timeSlot, reason: reason ?? "Manually set to BUSY by admin" },
        update: { reason: reason ?? "Manually set to BUSY by admin" },
      });

      return NextResponse.json({
        success: true,
        message: `Slot ${timeSlot} on ${date} marked as BUSY.`,
        date,
        timeSlot,
        status: "BUSY",
      });
    } else {
      // Unblock: delete from BlockedSlot
      await prisma.blockedSlot.deleteMany({
        where: { date, timeSlot },
      });

      return NextResponse.json({
        success: true,
        message: `Slot ${timeSlot} on ${date} is now AVAILABLE.`,
        date,
        timeSlot,
        status: "AVAILABLE",
      });
    }
  } catch (error) {
    console.error("[Admin Availability POST]", error);
    return NextResponse.json({ error: "Failed to update slot availability." }, { status: 500 });
  }
}
