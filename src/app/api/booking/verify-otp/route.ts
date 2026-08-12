import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { verifyOTP } from "@/lib/otp";
import { sendBookingEmail, getWhatsAppLinks } from "@/lib/notifications";

export const dynamic = "force-dynamic";

const schema = z.object({
  bookingRef: z.string().min(1),
  phone: z.string().regex(/^[6-9]\d{9}$/),
  otp: z.string().length(6).regex(/^\d{6}$/),
});

export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const body = await req.json() as unknown;
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request data." }, { status: 400 });
    }

    const { bookingRef, phone, otp } = parsed.data;

    // Find the booking
    const booking = await prisma.booking.findUnique({
      where: { id: bookingRef },
      include: { customer: true },
    });

    if (!booking) {
      return NextResponse.json({ error: "Booking not found." }, { status: 404 });
    }

    if (booking.status !== "OTP_PENDING") {
      return NextResponse.json({ error: "This booking has already been processed." }, { status: 409 });
    }

    // Verify the OTP server-side
    const verification = await verifyOTP(phone, otp);

    if (!verification.success) {
      return NextResponse.json({ error: verification.error }, { status: 400 });
    }

    // OTP verified — check for race-condition double booking before confirming
    const doubleBooked = await prisma.booking.findFirst({
      where: {
        date: booking.date,
        timeSlot: booking.timeSlot,
        status: { in: ["VERIFIED", "CONFIRMED"] },
        id: { not: bookingRef },
      },
    });

    if (doubleBooked) {
      return NextResponse.json(
        { error: "This slot was just booked by another customer. Please choose another time slot." },
        { status: 409 }
      );
    }

    // Confirm booking
    const confirmed = await prisma.booking.update({
      where: { id: bookingRef },
      data: {
        status: "CONFIRMED",
        otpVerified: true,
      },
    });

    // Send email notification (async — do not fail booking on notification failure)
    const emailResult = await sendBookingEmail({
      bookingId: confirmed.bookingId,
      customerName: booking.customer.name,
      customerPhone: booking.customer.phone,
      serviceName: confirmed.serviceName,
      packageName: confirmed.packageName,
      price: confirmed.trustedPrice,
      date: confirmed.date,
      timeSlot: confirmed.timeSlot,
      paymentStatus: confirmed.paymentStatus,
    });

    // Update notification statuses
    await prisma.booking.update({
      where: { id: bookingRef },
      data: {
        notifEmail: emailResult.success ? "SENT" : "FAILED",
        // WhatsApp: user-initiated via wa.me, mark as SENT conceptually
        notifWhatsApp1: "SENT",
        notifWhatsApp2: "SENT",
      },
    });

    const whatsappLinks = getWhatsAppLinks({
      bookingId: confirmed.bookingId,
      customerName: booking.customer.name,
      customerPhone: booking.customer.phone,
      serviceName: confirmed.serviceName,
      packageName: confirmed.packageName,
      price: confirmed.trustedPrice,
      date: confirmed.date,
      timeSlot: confirmed.timeSlot,
      paymentStatus: confirmed.paymentStatus,
    });

    return NextResponse.json({
      success: true,
      booking: {
        id: confirmed.id,
        bookingId: confirmed.bookingId,
        customerName: booking.customer.name,
        customerPhone: booking.customer.phone,
        serviceName: confirmed.serviceName,
        packageName: confirmed.packageName,
        price: confirmed.trustedPrice,
        date: confirmed.date,
        timeSlot: confirmed.timeSlot,
        status: confirmed.status,
        paymentStatus: confirmed.paymentStatus,
        otpVerified: confirmed.otpVerified,
      },
      notifications: {
        emailSent: emailResult.success,
        whatsappLinks, // For wa.me redirect
      },
    });
  } catch (error) {
    console.error("[OTP Verify]", error);
    return NextResponse.json({ error: "Verification failed. Please try again." }, { status: 500 });
  }
}
