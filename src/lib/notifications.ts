import nodemailer from "nodemailer";

interface BookingNotification {
  bookingId: string;
  customerName: string;
  customerPhone: string;
  serviceName: string;
  packageName: string;
  price: number;
  date: string;
  timeSlot: string;
  paymentStatus: string;
}

function formatPrice(price: number): string {
  return `₹${price.toLocaleString("en-IN")}`;
}

// ──────────────────────────────────────────────────────────────────────────────
// Gmail Email Notification
// ──────────────────────────────────────────────────────────────────────────────
export async function sendBookingEmail(booking: BookingNotification): Promise<{ success: boolean; error?: string }> {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  const to = process.env.GMAIL_NOTIFY_TO ?? "deol12309@gmail.com";

  if (!user || !pass) {
    console.error("[Email] Gmail credentials not configured");
    return { success: false, error: "Email service not configured" };
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });

  const html = `
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>New Booking — Dazzling Beauty Salon</title>
</head>
<body style="margin:0;padding:0;background:#faf9f6;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#faf9f6;padding:40px 20px;">
<tr><td align="center">
<table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 8px 32px rgba(17,17,17,0.10);">
  <tr>
    <td style="background:linear-gradient(135deg,#111111 0%,#2a1a1a 100%);padding:32px 40px;text-align:center;">
      <p style="margin:0;font-size:10px;letter-spacing:4px;text-transform:uppercase;color:#d4af37;font-weight:600;">Dazzling Beauty Salon</p>
      <h1 style="margin:12px 0 0;font-size:24px;color:#ffffff;font-weight:700;">NEW BOOKING CONFIRMED</h1>
      <p style="margin:8px 0 0;font-size:12px;color:rgba(255,255,255,0.6);">OTP Verified · Booking Saved</p>
    </td>
  </tr>
  <tr>
    <td style="padding:32px 40px;">
      <table width="100%" cellpadding="0" cellspacing="0">
        ${row("Booking ID", booking.bookingId, true)}
        ${row("Customer", booking.customerName)}
        ${row("Phone", booking.customerPhone)}
        ${row("Service", booking.serviceName)}
        ${row("Package", booking.packageName)}
        ${row("Price", formatPrice(booking.price), true)}
        ${row("Date", booking.date)}
        ${row("Time", booking.timeSlot)}
        ${row("OTP Verification", "✅ Successful")}
        ${row("Booking Status", "Confirmed")}
        ${row("Payment Status", booking.paymentStatus)}
      </table>
    </td>
  </tr>
  <tr>
    <td style="background:#faf9f6;padding:20px 40px;text-align:center;border-top:1px solid #f0e8e0;">
      <p style="margin:0;font-size:11px;color:#999;letter-spacing:1px;">© Dazzling Beauty Salon · Samana Rural, Samana, Punjab 147101, India</p>
    </td>
  </tr>
</table>
</td></tr>
</table>
</body>
</html>`;

  function row(label: string, value: string, highlight = false): string {
    return `<tr>
      <td style="padding:10px 0;border-bottom:1px solid #f5f0ea;">
        <span style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#999;font-weight:600;">${label}</span><br>
        <span style="font-size:15px;color:${highlight ? "#b76e79" : "#111111"};font-weight:${highlight ? "700" : "400"};margin-top:4px;display:inline-block;">${value}</span>
      </td>
    </tr>`;
  }

  try {
    await transporter.sendMail({
      from: `"Dazzling Beauty Salon" <${user}>`,
      to,
      subject: `New Booking Confirmed — ${booking.bookingId} | ${booking.customerName}`,
      html,
    });
    return { success: true };
  } catch (error) {
    console.error("[Email] Send failed:", error);
    return { success: false, error: String(error) };
  }
}

// ──────────────────────────────────────────────────────────────────────────────
// WhatsApp notification message builder
// ──────────────────────────────────────────────────────────────────────────────
export function buildWhatsAppMessage(booking: BookingNotification): string {
  return encodeURIComponent(
    `*DAZZLING BEAUTY SALON*\n*NEW BOOKING CONFIRMED* ✅\n\n` +
    `Customer: ${booking.customerName}\n` +
    `Phone: ${booking.customerPhone}\n` +
    `Service: ${booking.serviceName}\n` +
    `Package: ${booking.packageName}\n` +
    `Price: ${formatPrice(booking.price)}\n` +
    `Date: ${booking.date}\n` +
    `Time: ${booking.timeSlot}\n` +
    `Booking ID: ${booking.bookingId}\n` +
    `OTP Verification: Successful\n` +
    `Booking Status: Confirmed\n` +
    `Payment Status: ${booking.paymentStatus}`
  );
}

export function getWhatsAppLinks(booking: BookingNotification): { url1: string; url2: string } {
  const msg = buildWhatsAppMessage(booking);
  const n1 = process.env.WHATSAPP_NUMBER_1 ?? "918198831247";
  const n2 = process.env.WHATSAPP_NUMBER_2 ?? "919710060068";
  return {
    url1: `https://wa.me/${n1}?text=${msg}`,
    url2: `https://wa.me/${n2}?text=${msg}`,
  };
}
