import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Privacy Policy | Dazzling Beauty Salon",
  description: "Privacy policy for Dazzling Beauty Salon, Samana Rural, Punjab.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#fdf9f4] py-16 px-4 text-[#2c1f0e]">
      <div className="mx-auto max-w-3xl rounded-[2.5rem] border border-[#e6dccf] bg-white p-8 md:p-12 shadow-xs space-y-6">
        <Link href="/" className="inline-flex items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.32em] text-[#b8913f] hover:text-[#9a7530] transition-colors">
          <ArrowLeft size={14} />
          Back to Salon
        </Link>

        <div>
          <div className="badge-label text-[#b8913f]">Legal</div>
          <h1 className="mt-3 font-display text-4xl md:text-5xl font-bold text-[#2c1f0e] tracking-tight leading-tight">
            Privacy Policy
          </h1>
          <p className="mt-2 text-xs font-medium tracking-[0.12em] text-[#4a3520]/50 uppercase">Last updated: August 2026</p>
        </div>

        <div className="space-y-5 body-copy text-[#4a3520]/85">
          <p>
            Dazzling Beauty Salon (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;), located in Samana Rural, Samana, Punjab 147101, India, respects your privacy and is committed to protecting your personal information.
          </p>

          <h2 className="font-display text-xl md:text-2xl font-semibold text-[#2c1f0e] pt-3 tracking-tight">1. Information We Collect</h2>
          <p>
            When you book an appointment on our website, we collect your name, 10-digit mobile phone number, appointment preferences, and any optional notes you provide. We do not collect payment card information online.
          </p>

          <h2 className="font-display text-xl md:text-2xl font-semibold text-[#2c1f0e] pt-3 tracking-tight">2. How We Use Your Information</h2>
          <p>
            We use your phone number exclusively to generate and verify your One-Time Password (OTP) to confirm your appointment, and to send booking confirmation notifications via SMS, WhatsApp, and email.
          </p>

          <h2 className="font-display text-xl md:text-2xl font-semibold text-[#2c1f0e] pt-3 tracking-tight">3. Data Security</h2>
          <p>
            OTP codes are hashed using bcrypt before storage and automatically deleted upon verification or expiration. We do not sell or share your phone number with third-party advertisers.
          </p>

          <h2 className="font-display text-xl md:text-2xl font-semibold text-[#2c1f0e] pt-3 tracking-tight">4. Contact Us</h2>
          <p>
            For any privacy inquiries or request to update your booking details, please contact us at <strong className="font-semibold text-[#2c1f0e]">deol12309@gmail.com</strong> or call <strong className="font-semibold text-[#2c1f0e]">+91 9710060068</strong>.
          </p>
        </div>
      </div>
    </div>
  );
}
