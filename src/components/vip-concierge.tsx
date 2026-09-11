"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageCircle,
  PhoneCall,
  Sparkles,
  X,
  Clock,
  MapPin,
  ShieldCheck,
  ChevronRight,
  Crown,
} from "lucide-react";
import Link from "next/link";

export default function VIPConcierge() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Luxury VIP Badge */}
      <div className="fixed bottom-20 right-5 z-40 md:bottom-8 md:right-8">
        <motion.button
          type="button"
          onClick={() => setIsOpen(true)}
          whileHover={{ scale: 1.06, y: -2 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: "spring", stiffness: 340, damping: 22 }}
          className="group relative flex items-center gap-2.5 rounded-full border border-[#b8913f] bg-gradient-to-r from-[#b8913f] via-[#c5a059] to-[#9a7530] px-5 py-3 text-white shadow-[0_12px_36px_rgba(184,145,63,0.40)] backdrop-blur-sm"
        >
          {/* Live ping dot */}
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-70" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-white" />
          </span>
          <Crown size={15} className="text-white shrink-0" />
          <span className="text-[0.66rem] font-bold uppercase tracking-[0.28em] whitespace-nowrap">
            VIP Concierge
          </span>
        </motion.button>
      </div>

      {/* VIP Concierge Glass Drawer */}
      <AnimatePresence>
        {isOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-end bg-[#2c1f0e]/40 backdrop-blur-md p-4 sm:p-6"
            onClick={(e) => e.target === e.currentTarget && setIsOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, x: 80, scale: 0.97 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 80, scale: 0.97 }}
              transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[400px] rounded-[2.5rem] border border-[#c5a059]/35 bg-gradient-to-b from-[#fdfbf7] via-[#faf8f5] to-[#f7f3ed] p-7 sm:p-8 shadow-[0_30px_90px_rgba(74,53,32,0.18)] backdrop-blur-2xl luxury-text-contain min-w-0"
            >
              {/* Decorative top line */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#b8913f] to-transparent mt-4" />

              {/* Header */}
              <div className="flex items-center justify-between border-b border-[#e6dccf] pb-5 mb-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#b8913f] bg-gradient-to-br from-[#b8913f] to-[#d4a853] text-white shadow-sm">
                    <Crown size={17} />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#2c1f0e] leading-tight">
                      VIP Salon Concierge
                    </h3>
                    <p className="text-[0.6rem] uppercase tracking-[0.24em] text-[#b8913f] font-semibold mt-0.5">
                      Private Assistance
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e6dccf] bg-white text-[#2c1f0e] hover:bg-[#b8913f] hover:text-white hover:border-[#b8913f] transition-all duration-250 shadow-xs"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Greeting */}
              <p className="text-xs text-[#4a3520]/80 leading-relaxed mb-5 text-pretty">
                How may we assist you today? Our team is available Monday–Saturday, 10 AM to 8 PM.
              </p>

              {/* Actions */}
              <div className="space-y-3">
                <a
                  href="https://wa.me/919710060068?text=Hello%20Dazzling%20Beauty%20Salon,%20I%20would%20like%20to%20inquire%20about%20VIP%20appointment%20slots."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-[1.5rem] border border-[#e6dccf] bg-white p-4 transition-all duration-300 hover:border-[#b8913f] hover:bg-[#fdfbf7] hover:shadow-[0_8px_24px_-6px_rgba(184,145,63,0.15)] hover:-translate-y-0.5 shadow-2xs"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700">
                      <MessageCircle size={18} />
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-[0.8rem] text-[#2c1f0e] truncate">WhatsApp Concierge</div>
                      <div className="text-[0.68rem] text-[#4a3520]/65 mt-0.5">+91 9710060068 · Fast Response</div>
                    </div>
                  </div>
                  <ChevronRight size={16} className="text-[#b8913f] shrink-0 group-hover:translate-x-1 transition-transform duration-300" />
                </a>

                <a
                  href="tel:+919710060068"
                  className="group flex items-center justify-between rounded-[1.5rem] border border-[#e6dccf] bg-white p-4 transition-all duration-300 hover:border-[#b8913f] hover:bg-[#fdfbf7] hover:shadow-[0_8px_24px_-6px_rgba(184,145,63,0.15)] hover:-translate-y-0.5 shadow-2xs"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#faf5ee] border border-[#c5a059]/30 text-[#b8913f]">
                      <PhoneCall size={17} />
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-[0.8rem] text-[#2c1f0e] truncate">Direct Salon Call</div>
                      <div className="text-[0.68rem] text-[#4a3520]/65 mt-0.5">+91 81988 31247 · Direct Line</div>
                    </div>
                  </div>
                  <ChevronRight size={16} className="text-[#b8913f] shrink-0 group-hover:translate-x-1 transition-transform duration-300" />
                </a>

                <Link
                  href="/booking"
                  onClick={() => setIsOpen(false)}
                  className="btn-luxury flex items-center justify-between rounded-[1.5rem] border border-[#b8913f] bg-gradient-to-r from-[#b8913f] via-[#c5a059] to-[#9a7530] p-4 text-white shadow-[0_10px_30px_-8px_rgba(184,145,63,0.35)] hover:shadow-[0_14px_38px_-8px_rgba(184,145,63,0.50)] transition-all duration-300 hover:-translate-y-0.5"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/20 text-white border border-white/30">
                      <Clock size={17} />
                    </div>
                    <div className="min-w-0">
                      <div className="font-bold text-[0.8rem] text-white truncate">Reserve Your Slot</div>
                      <div className="text-[0.68rem] text-white/90 mt-0.5 font-medium">Instant OTP Verification</div>
                    </div>
                  </div>
                  <ChevronRight size={16} className="text-white shrink-0" />
                </Link>
              </div>

              {/* Footer */}
              <div className="mt-6 pt-4 border-t border-[#e6dccf] flex items-center justify-between text-[0.68rem] text-[#363532]/65">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <MapPin size={13} className="text-[#c5a059]" />
                  Samana Rural, Punjab
                </span>
                <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                  <ShieldCheck size={13} />
                  Open Today
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
