import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Terms of Service | Dazzling Beauty Salon",
  description: "Terms of service for booking and appointments at Dazzling Beauty Salon.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#faf9f6] py-16 px-4 text-[#111111]">
      <div className="mx-auto max-w-3xl rounded-[2.5rem] border border-[#e7d8c7] bg-white p-8 md:p-12 shadow-sm space-y-6">
        <Link href="/" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#b76e79]">
          <ArrowLeft size={14} />
          Back to Salon
        </Link>

        <div>
          <div className="text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-[#b76e79]">Legal</div>
          <h1 className="mt-2 font-display text-4xl font-bold text-[#111111]">Terms of Service</h1>
          <p className="mt-2 text-xs text-[#999]">Last updated: August 2026</p>
        </div>

        <div className="space-y-4 text-sm leading-relaxed text-[#1a1a1a]/80">
          <p>
            Welcome to Dazzling Beauty Salon. By making a reservation on our website, you agree to these Terms of Service.
          </p>

          <h2 className="font-display text-xl text-[#111111] pt-4">1. Appointment Booking & OTP Verification</h2>
          <p>
            An appointment is strictly confirmed only after successful OTP verification. Holding a time slot before OTP verification does not guarantee your reservation.
          </p>

          <h2 className="font-display text-xl text-[#111111] pt-4">2. Pricing & Packages</h2>
          <p>
            All prices listed on our website (Start, Premium, Exclusive tiers) are fixed, verified server-side, and authoritative. Prices are payable at the salon at the time of your service.
          </p>

          <h2 className="font-display text-xl text-[#111111] pt-4">3. Cancellations & Punctuality</h2>
          <p>
            Please arrive 5–10 minutes prior to your appointment time. If you need to cancel or reschedule, please inform our concierge via phone (+91 9710060068) or WhatsApp at least 2 hours in advance.
          </p>

          <h2 className="font-display text-xl text-[#111111] pt-4">4. Salon Location</h2>
          <p>
            Dazzling Beauty Salon, Samana Rural, Samana, Punjab 147101, India.
          </p>
        </div>
      </div>
    </div>
  );
}
