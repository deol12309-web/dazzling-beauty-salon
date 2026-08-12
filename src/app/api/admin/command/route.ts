import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const commandSchema = z.object({
  command: z.string().min(1),
});

function parseDateFromCommand(text: string): string | null {
  // Check ISO format YYYY-MM-DD
  const isoMatch = text.match(/(\d{4}-\d{2}-\d{2})/);
  if (isoMatch?.[1]) return isoMatch[1];

  // Check today / tomorrow
  const lower = text.toLowerCase();
  const now = new Date();
  if (lower.includes("today")) {
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  // Check e.g. "14 August 2026" or "14 Aug 2026" or "14 August"
  const dateMatch = text.match(/(\d{1,2})\s+(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s*(\d{4})?/i);
  if (dateMatch) {
    const day = String(parseInt(dateMatch[1] ?? "1", 10)).padStart(2, "0");
    const monthMap: Record<string, string> = {
      jan: "01", feb: "02", mar: "03", apr: "04", may: "05", jun: "06",
      jul: "07", aug: "08", sep: "09", oct: "10", nov: "11", dec: "12",
    };
    const monthKey = (dateMatch[2] ?? "Jan").substring(0, 3).toLowerCase();
    const month = monthMap[monthKey] ?? "01";
    const year = dateMatch[3] ?? String(now.getFullYear());
    return `${year}-${month}-${day}`;
  }

  return null;
}

function parseTimeFromCommand(text: string): string | null {
  // Check format e.g. "11:00 AM", "11:00", "11am", "11 pm"
  const timeMatch = text.match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/i);
  if (!timeMatch) return null;

  let hour = parseInt(timeMatch[1] ?? "10", 10);
  const minute = timeMatch[2] ?? "00";
  const ampm = timeMatch[3]?.toLowerCase();

  if (ampm === "pm" && hour < 12) hour += 12;
  if (ampm === "am" && hour === 12) hour = 0;

  const formattedHour = String(hour).padStart(2, "0");
  return `${formattedHour}:${minute}`;
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as unknown;
    const parsed = commandSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid command input." }, { status: 400 });
    }

    const commandText = parsed.data.command.trim();
    const lower = commandText.toLowerCase();

    // 1. Command: "Mark [Date] at [Time] busy" or "Block [Date] [Time]"
    if (lower.includes("busy") || lower.includes("block")) {
      const date = parseDateFromCommand(commandText);
      const timeSlot = parseTimeFromCommand(commandText.replace(/mark|block|busy/gi, ""));

      if (!date || !timeSlot) {
        return NextResponse.json({
          error: "Could not parse date or time slot. Example format: 'Mark 14 August 2026 at 11:00 AM busy'",
        }, { status: 400 });
      }

      await prisma.blockedSlot.upsert({
        where: { date_timeSlot: { date, timeSlot } },
        create: { date, timeSlot, reason: `Manually set to BUSY via admin command: "${commandText}"` },
        update: { reason: `Manually set to BUSY via admin command: "${commandText}"` },
      });

      return NextResponse.json({
        success: true,
        message: `Command executed: Slot ${timeSlot} on ${date} marked as BUSY.`,
        date,
        timeSlot,
        status: "BUSY",
      });
    }

    // 2. Command: "Make [Date] at [Time] available" or "Unblock [Date] [Time]"
    if (lower.includes("available") || lower.includes("unblock")) {
      const date = parseDateFromCommand(commandText);
      const timeSlot = parseTimeFromCommand(commandText.replace(/make|unblock|available/gi, ""));

      if (!date || !timeSlot) {
        return NextResponse.json({
          error: "Could not parse date or time slot. Example format: 'Make 14 August 2026 at 11:00 AM available'",
        }, { status: 400 });
      }

      await prisma.blockedSlot.deleteMany({
        where: { date, timeSlot },
      });

      return NextResponse.json({
        success: true,
        message: `Command executed: Slot ${timeSlot} on ${date} is now AVAILABLE.`,
        date,
        timeSlot,
        status: "AVAILABLE",
      });
    }

    // 3. Command: "Show busy slots"
    if (lower.includes("show busy") || lower.includes("list busy") || lower.includes("view busy")) {
      const busySlots = await prisma.blockedSlot.findMany({
        orderBy: { date: "asc" },
        take: 50,
      });

      return NextResponse.json({
        success: true,
        message: `Found ${busySlots.length} busy slot(s).`,
        data: busySlots,
      });
    }

    // 4. Command: "Show today's bookings" or "Show bookings for [Date]"
    if (lower.includes("show") || lower.includes("list") || lower.includes("view")) {
      const date = parseDateFromCommand(commandText);
      const whereClause: Record<string, unknown> = {};
      if (date) {
        whereClause.date = date;
      }

      const bookings = await prisma.booking.findMany({
        where: whereClause,
        include: { customer: true },
        orderBy: { createdAt: "desc" },
        take: 30,
      });

      return NextResponse.json({
        success: true,
        message: date ? `Found ${bookings.length} booking(s) for ${date}.` : `Found ${bookings.length} recent booking(s).`,
        data: bookings,
      });
    }

    return NextResponse.json({
      error: "Command not recognized. Supported examples:\n- 'Mark 14 August 2026 at 11:00 AM busy'\n- 'Make 14 August 2026 at 11:00 AM available'\n- 'Show today's bookings'\n- 'Show busy slots'",
    }, { status: 400 });
  } catch (error) {
    console.error("[Admin Command]", error);
    return NextResponse.json({ error: "Failed to execute admin command." }, { status: 500 });
  }
}
