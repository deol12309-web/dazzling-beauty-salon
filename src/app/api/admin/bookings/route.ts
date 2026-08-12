import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest): Promise<NextResponse> {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");
    const search = searchParams.get("search");
    const dateFilter = searchParams.get("date");
    const page = parseInt(searchParams.get("page") ?? "1");
    const limit = 20;

    // Build where clause
    const where: Record<string, unknown> = {};

    if (status && status !== "all") {
      where.status = status.toUpperCase();
    }

    if (dateFilter) {
      where.date = dateFilter;
    }

    if (search) {
      where.OR = [
        { bookingId: { contains: search, mode: "insensitive" } },
        { customer: { name: { contains: search, mode: "insensitive" } } },
        { customer: { phone: { contains: search } } },
      ];
    }

    const [bookings, total] = await Promise.all([
      prisma.booking.findMany({
        where,
        include: { customer: true },
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.booking.count({ where }),
    ]);

    // Stats
    const today = new Date().toISOString().split("T")[0];
    const [todayCount, pendingCount, confirmedCount, completedCount, cancelledCount] = await Promise.all([
      prisma.booking.count({ where: { date: today } }),
      prisma.booking.count({ where: { status: "OTP_PENDING" } }),
      prisma.booking.count({ where: { status: "CONFIRMED" } }),
      prisma.booking.count({ where: { status: "COMPLETED" } }),
      prisma.booking.count({ where: { status: "CANCELLED" } }),
    ]);

    return NextResponse.json({
      bookings,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
      stats: { todayCount, pendingCount, confirmedCount, completedCount, cancelledCount },
    });
  } catch (error) {
    console.error("[Admin Bookings]", error);
    return NextResponse.json({ error: "Failed to fetch bookings." }, { status: 500 });
  }
}
