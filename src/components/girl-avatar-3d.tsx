"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, CheckCircle2, ShieldCheck, Zap } from "lucide-react";

interface GirlAvatar3DProps {
  transformationState: "before" | "applying" | "after";
  activeZone?: string;
}

const ZONE_PIN_POSITIONS: Record<string, { top: number; left: number; label: string; icon: string }> = {
  hydration: { top: 52, left: 50, label: "Dehydrated Cheeks", icon: "💧" },
  radiance: { top: 22, left: 50, label: "T-Zone & Forehead", icon: "💎" },
  collagen: { top: 38, left: 50, label: "Periorbital Contour", icon: "🌸" },
  smoothing: { top: 12, left: 75, label: "Silken Hair Cuticle", icon: "💆‍♀️" },
};

export default function GirlAvatar3D({ transformationState, activeZone }: GirlAvatar3DProps) {
  const isAfter = transformationState === "after";
  const isApplying = transformationState === "applying";

  const activePin = activeZone ? ZONE_PIN_POSITIONS[activeZone] : ZONE_PIN_POSITIONS.hydration;

  return (
    <div className="relative w-full max-w-[120px] sm:max-w-[135px] mx-auto select-none">
      {/* Outer Luxury Frame — Frameless Container */}
      <div className="relative rounded-2xl overflow-hidden shadow-md">

        {/* Photorealistic Model Image Container */}
        <div className="relative w-full aspect-[4/5] overflow-hidden rounded-2xl">
          {/* BEFORE Model Image */}
          <motion.img
            key="before-img"
            src="/girl-before.png"
            alt="Client Model - Before Treatment"
            className="absolute inset-0 w-full h-full object-cover object-center"
            animate={{ opacity: isAfter ? 0 : 1, scale: isAfter ? 1.02 : 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            draggable={false}
          />

          {/* AFTER Model Image */}
          <motion.img
            key="after-img"
            src="/girl-after.png"
            alt="Client Model - Porcelain Glass Glow After Treatment"
            className="absolute inset-0 w-full h-full object-cover object-center"
            animate={{ opacity: isAfter ? 1 : 0, scale: isAfter ? 1 : 1.02 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            draggable={false}
          />

          {/* Shimmer Sweep Animation Overlay while Applying */}
          <AnimatePresence>
            {isApplying && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#fdfbf7]/75 backdrop-blur-sm p-4 text-center"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
                  className="flex h-14 w-14 items-center justify-center rounded-full border border-[#c5a059]/60 bg-white shadow-md text-[#c5a059]"
                >
                  <Sparkles size={28} />
                </motion.div>

                <p className="mt-3 font-display text-sm font-semibold text-[#1c1b1a]">
                  Infusing Medical-Grade Serums…
                </p>
                <p className="text-[0.68rem] text-[#c5a059] font-medium tracking-wide mt-1">
                  Vortex Probes & Hyaluronic Hydration Active
                </p>

                {/* Light Sweep Effect */}
                <motion.div
                  className="absolute inset-0 pointer-events-none"
                  initial={{ x: "-100%" }}
                  animate={{ x: "200%" }}
                  transition={{ duration: 1.5, ease: "easeInOut", repeat: Infinity }}
                  style={{
                    background:
                      "linear-gradient(105deg, transparent 30%, rgba(197,160,89,0.25) 50%, transparent 70%)",
                  }}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* After Glow Aura Overlay */}
          <AnimatePresence>
            {isAfter && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
                className="absolute inset-0 pointer-events-none z-10"
                style={{
                  background:
                    "radial-gradient(ellipse at 50% 30%, rgba(255,248,220,0.28) 0%, transparent 70%)",
                }}
              />
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Tag Banner */}
        <div className="border-t border-[#e6dccf] bg-[#faf8f5] px-4 py-2.5 flex items-center justify-between text-[0.65rem] font-semibold text-[#1c1b1a]">
          <span className="inline-flex items-center gap-1 text-[#c5a059]">
            <Sparkles size={13} />
            Photorealistic Model
          </span>
          <span className="text-[#363532]/70 font-medium">
            {isAfter ? "100% Glass Glow" : "Ready for Assessment"}
          </span>
        </div>
      </div>
    </div>
  );
}
