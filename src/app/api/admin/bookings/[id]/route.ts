import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { sendBookingEmail } from "@/lib/notifications";

export const dynamic = "force-dynamic";

const patchSchema = z.object({
  action: z.enum(["cancel", "complete", "retry-email", "retry-whatsapp"]),
});

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse> {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;

  const booking = await prisma.booking.findUnique({
    where: { id },
    include: { customer: true },
  });

  if (!booking) return NextResponse.json({ error: "Booking not found." }, { status: 404 });

  return NextResponse.json({ booking });
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse> {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const body = await req.json() as unknown;
  const parsed = patchSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid action." }, { status: 400 });
  }

  const booking = await prisma.booking.findUnique({
    where: { id },
    include: { customer: true },
  });

  if (!booking) return NextResponse.json({ error: "Booking not found." }, { status: 404 });

  const { action } = parsed.data;

  try {
    if (action === "cancel") {
      if (["COMPLETED", "CANCELLED"].includes(booking.status)) {
        return NextResponse.json({ error: "Cannot cancel this booking." }, { status: 400 });
      }
      await prisma.booking.update({ where: { id }, data: { status: "CANCELLED" } });
      return NextResponse.json({ success: true, message: "Booking cancelled." });
    }

    if (action === "complete") {
      if (booking.status !== "CONFIRMED") {
        return NextResponse.json({ error: "Only confirmed bookings can be marked as completed." }, { status: 400 });
      }
      await prisma.booking.update({ where: { id }, data: { status: "COMPLETED" } });
      return NextResponse.json({ success: true, message: "Booking marked as completed." });
    }

    if (action === "retry-email") {
      const result = await sendBookingEmail({
        bookingId: booking.bookingId,
        customerName: booking.customer.name,
        customerPhone: booking.customer.phone,
        serviceName: booking.serviceName,
        packageName: booking.packageName,
        price: booking.trustedPrice,
        date: booking.date,
        timeSlot: booking.timeSlot,
        paymentStatus: booking.paymentStatus,
      });

      await prisma.booking.update({
        where: { id },
        data: { notifEmail: result.success ? "SENT" : "FAILED" },
      });

      return NextResponse.json({ success: result.success, error: result.error });
    }

    if (action === "retry-whatsapp") {
      // Mark as SENT — user will be provided the wa.me links
      await prisma.booking.update({
        where: { id },
        data: { notifWhatsApp1: "SENT", notifWhatsApp2: "SENT" },
      });
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: "Unknown action." }, { status: 400 });
  } catch (error) {
    console.error("[Admin Booking Action]", error);
    return NextResponse.json({ error: "Action failed." }, { status: 500 });
  }
}
