import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[linear-gradient(135deg,_#faf9f6_0%,_#fff8f2_45%,_#f7d6dc_100%)] p-4 text-[#111111]">
      <div className="max-w-md text-center rounded-[2.5rem] border border-white/70 bg-white/70 p-8 shadow-[0_30px_80px_rgba(17,17,17,0.10)] backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#d4af37]/50 bg-[#fffaf4] text-[#d4af37]">
          <Sparkles size={28} />
        </div>

        <div className="mt-6 text-[0.65rem] font-semibold uppercase tracking-[0.4em] text-[#b76e79]">
          Dazzling Beauty Salon
        </div>

        <h1 className="mt-2 font-display text-5xl font-bold text-[#111111]">404</h1>

        <h2 className="mt-2 font-display text-xl text-[#111111]">Page Not Found</h2>

        <p className="mt-4 text-sm text-[#1a1a1a]/70 leading-relaxed">
          The requested luxury ritual page could not be located. It may have been moved or renamed.
        </p>

        <div className="mt-8 flex flex-col gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#b8913f] via-[#c5a059] to-[#9a7530] py-3.5 text-xs font-extrabold uppercase tracking-[0.25em] text-white transition hover:shadow-md cursor-pointer"
          >
            <span>Return to Homepage</span>
            <ArrowRight size={14} />
          </Link>

          <Link
            href="/booking"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#c5a059]/40 bg-white py-3.5 text-xs font-semibold uppercase tracking-[0.25em] text-[#2c1f0e] transition hover:border-[#b8913f]"
          >
            <span>Book Appointment</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
