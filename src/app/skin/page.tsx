"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowRight, ShieldCheck, Check, ChevronLeft } from "lucide-react";
import Link from "next/link";
import RealisticGirlModel from "@/components/realistic-girl-model";
import UnifiedSkinStudio from "@/components/unified-skin-studio";
import AmbientAudio from "@/components/ambient-audio";
import { SERVICES, formatPrice } from "@/lib/pricing";

export default function SkinPage() {
  const skinServices = SERVICES.filter((s) => s.id === "hydra-facial" || s.id === "luxury-facial");

  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,_#faf8f5_0%,_#f7f3ed_45%,_#f5dede_100%)] text-[#1c1b1a] pb-28 md:pb-0 overflow-x-hidden w-full max-w-full">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 border-b border-[#e6dccf]/60 bg-[#faf8f5]/90 backdrop-blur-2xl transition-all duration-300 w-full">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8 min-w-0">
          <Link href="/" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#1c1b1a] hover:text-[#c5a059] transition">
            <ChevronLeft size={16} className="text-[#c5a059]" />
            <span>Return to Main Salon</span>
          </Link>

          <div className="flex items-center gap-3">
            <AmbientAudio />
            <Link
              href="/booking"
              className="rounded-full border border-[#b8913f] bg-gradient-to-r from-[#b8913f] via-[#c5a059] to-[#9a7530] px-5 py-2.5 text-[0.68rem] font-extrabold uppercase tracking-[0.25em] text-white hover:shadow-md transition shadow-sm whitespace-nowrap"
            >
              Book Consultation
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16 space-y-16">
        {/* REALISTIC GIRL MODEL & SKIN DIAGNOSTIC STUDIO */}
        <section id="studio">
          <RealisticGirlModel />
        </section>

        {/* CLINICAL SKIN TREATMENTS GRID */}
        <section className="space-y-10">
          <div className="text-center max-w-2xl mx-auto luxury-text-contain">
            <div className="badge-label text-[#b8913f] tracking-[0.3em]">Prescribed Treatments</div>
            <h2 className="mt-3 font-display section-headline text-[#2c1f0e] text-balance">
              Clinical Grade Facials & Cellular Radiance
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4a3520]/80 leading-relaxed text-pretty">
              Medical-grade vortex probes, hyaluronic acid elixirs, and sterile UV sanitization.
            </p>
          </div>

          <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3 min-w-0 max-w-full">
            {skinServices.map((service) => (
              <div
                key={service.id}
                className="rounded-[2.25rem] border border-[#e6dccf] bg-white p-7 shadow-xs flex flex-col justify-between text-center luxury-text-contain min-w-0 max-w-full"
              >
                <div className="space-y-4">
                  <div className="inline-flex items-center justify-center rounded-full border border-[#c5a059]/40 bg-[#faf5ee] px-4 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-[#b8913f]">
                    From {formatPrice(service.packages[0]?.price ?? 0)}
                  </div>
                  <h3 className="font-display text-xl font-medium text-[#2c1f0e] text-balance">
                    {service.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4a3520]/75 leading-relaxed line-clamp-3 text-pretty">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#e6dccf] space-y-3">
                  <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4a3520]/70 flex items-center justify-center gap-1.5">
                    <ShieldCheck size={14} className="text-[#b8913f]" />
                    <span>Duration: {service.duration}</span>
                  </div>
                  <Link
                    href={`/booking?service=${service.id}`}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#b8913f] bg-gradient-to-r from-[#b8913f] via-[#c5a059] to-[#9a7530] py-3 text-xs font-semibold uppercase tracking-[0.22em] text-white hover:shadow-md transition shadow-xs"
                  >
                    <span>Book Experience</span>
                    <ArrowRight size={14} className="text-white" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
