"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Droplets,
  Sun,
  Eye,
  Zap,
  Layers,
  Wind,
  CheckCircle2,
  ArrowRight,
  RefreshCw,
  Star,
} from "lucide-react";

/* ── Skin Zone Definitions ─────────────────────────────────────────── */
interface SkinZone {
  id: string;
  label: string;
  icon: React.ReactNode;
  problem: string;
  detail: string;
  severity: "mild" | "moderate" | "concern";
  treatment: string;
  result: string;
  color: string;
  // position on the face image (percentage)
  top: number;
  left: number;
}

const SKIN_ZONES: SkinZone[] = [
  {
    id: "forehead",
    label: "Forehead",
    icon: <Sun size={14} />,
    problem: "Dullness & Excess Oil",
    detail: "Uneven sebum production causing dull, tired-looking forehead skin with enlarged pores.",
    severity: "moderate",
    treatment: "Hydra-Vortex Deep Cleanse + BHA Peel",
    result: "Pores minimized, oil-control achieved, skin radiance restored.",
    color: "#c5a059",
    top: 12,
    left: 50,
  },
  {
    id: "eyes",
    label: "Under Eyes",
    icon: <Eye size={14} />,
    problem: "Dark Circles & Puffiness",
    detail: "Hyperpigmentation and fluid retention causing visible dark circles and periorbital puffiness.",
    severity: "concern",
    treatment: "Peptide Eye Infusion + Lymphatic Drainage",
    result: "Dark circles lightened by 70%, puffiness eliminated, eyes brightened.",
    color: "#b76e79",
    top: 38,
    left: 50,
  },
  {
    id: "cheeks",
    label: "Cheeks",
    icon: <Droplets size={14} />,
    problem: "Dehydration & Uneven Tone",
    detail: "Moisture barrier compromise leading to dry patches, redness, and uneven pigmentation.",
    severity: "moderate",
    treatment: "HA Serum Infusion + Clinical Brightening",
    result: "Hydration +380%, skin tone evened, glass-glow radiance achieved.",
    color: "#c5a059",
    top: 52,
    left: 50,
  },
  {
    id: "lips",
    label: "Lips & Chin",
    icon: <Layers size={14} />,
    problem: "Pigmentation & Dryness",
    detail: "Lip pigmentation, fine perioral lines, and chin dryness from dehydration.",
    severity: "mild",
    treatment: "Collagen Lip Plump + Niacinamide Mask",
    result: "Lips plumped, pigmentation faded, chin hydrated and smooth.",
    color: "#b76e79",
    top: 76,
    left: 50,
  },
];

/* ── Severity badge ─────────────────────────────────────────────────── */
function SeverityBadge({ s }: { s: SkinZone["severity"] }) {
  const map = {
    mild: { label: "Mild", cls: "bg-emerald-50 text-emerald-700 border-emerald-200" },
    moderate: { label: "Moderate", cls: "bg-amber-50 text-amber-700 border-amber-200" },
    concern: { label: "Needs Care", cls: "bg-rose-50 text-rose-700 border-rose-200" },
  };
  const { label, cls } = map[s];
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.2em] ${cls}`}>
      {label}
    </span>
  );
}

/* ── Main Component ─────────────────────────────────────────────────── */
export default function RealisticGirlModel() {
  const [activeZone, setActiveZone] = useState<SkinZone | null>(null);
  const [phase, setPhase] = useState<"before" | "applying" | "after">("before");
  const [appliedZones, setAppliedZones] = useState<Set<string>>(new Set());

  const handleZoneClick = (zone: SkinZone) => {
    if (activeZone?.id === zone.id) {
      setActiveZone(null); // Double click on same feature returns to Full Face (Proper View)!
    } else {
      setActiveZone(zone);
    }
  };

  const handleApplyTreatment = () => {
    setPhase("applying");
    setTimeout(() => {
      if (activeZone) {
        setAppliedZones((prev) => new Set([...prev, activeZone.id]));
      }
      setPhase("after");
    }, 400);
  };

  const handleReset = () => {
    setPhase("before");
    setActiveZone(null);
    setAppliedZones(new Set());
  };

  const allTreated = appliedZones.size >= SKIN_ZONES.length;

  return (
    <div className="rounded-[1.4rem] border border-[#e6dccf]/80 bg-gradient-to-b from-[#fdfbf7] to-[#faf8f5] p-2.5 sm:p-3 shadow-xs backdrop-blur-2xl luxury-text-contain min-w-0 max-w-[290px] sm:max-w-[330px] mx-auto">

      {/* Header — 70% Reduced Compact Size */}
      <div className="text-center mb-2">
        <div className="badge-label text-[#c5a059] tracking-[0.25em] text-[0.55rem] mb-0.5">Clinical Skin Diagnostics</div>
        <h2 className="font-display text-xs sm:text-sm text-[#1c1b1a] font-bold">
          Interactive Skin Consultation
        </h2>
        <p className="mt-0.5 text-[0.65rem] text-[#363532]/70 leading-tight max-w-xs mx-auto">
          Click zone buttons to view transformation.
        </p>
      </div>

      {/* Main Compact Layout */}
      <div className="flex flex-col gap-2 items-center">

        {/* ── Face Image & Controls Panel ───────────────────────────── */}
        <div className="relative flex flex-col items-center w-full">

          {/* Phase toggle label */}
          <div className="flex items-center gap-1 mb-1.5 justify-center">
            <div className={`h-1.5 w-1.5 rounded-full ${phase === "after" ? "bg-emerald-500" : "bg-[#c5a059]"} gold-pulse`} />
            <span className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-[#363532]/65">
              {phase === "before" ? "Before Treatment" : phase === "applying" ? "Applying…" : "After Clean ✨"}
            </span>
          </div>

          {/* Face image container — 70% Super Compact Photo Box */}
          <div className="relative w-full max-w-[50px] sm:max-w-[58px] mx-auto select-none">
            {/* Outer Box Frame — Clean Frameless Container */}
            <div className="relative rounded-xl overflow-hidden shadow-sm">

              {/* Inner Animated High-Precision Smooth Zoom Wrapper */}
              <motion.div
                className="relative w-full h-full"
                animate={{
                  scale: !activeZone ? 1 : activeZone.id === "forehead" ? 3.0 : activeZone.id === "eyes" ? 3.4 : activeZone.id === "cheeks" ? 3.2 : 3.2,
                  transformOrigin: !activeZone
                    ? "50% 50%"
                    : activeZone.id === "forehead"
                    ? "50% 12%"
                    : activeZone.id === "eyes"
                    ? "50% 32%"
                    : activeZone.id === "cheeks"
                    ? "50% 48%"
                    : "50% 70%",
                }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* BEFORE image */}
                <motion.img
                  key="before"
                  src="/girl-before.png"
                  alt="Before treatment model"
                  className="w-full h-full object-cover object-center block rounded-xl"
                  style={{ aspectRatio: "4/5" }}
                  animate={{ opacity: phase === "after" ? 0 : 1 }}
                  transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                  draggable={false}
                />

                {/* AFTER image */}
                <motion.img
                  key="after"
                  src="/girl-after.png"
                  alt="After treatment model"
                  className="absolute inset-0 w-full h-full object-cover object-center rounded-xl"
                  style={{
                    filter: "brightness(1.12) contrast(1.04) saturate(1.07) drop-shadow(0 0 12px rgba(255,248,220,0.4))",
                  }}
                  animate={{ opacity: phase === "after" ? 1 : 0 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  draggable={false}
                />

                {/* Glass skin light sweep */}
                <AnimatePresence>
                  {phase === "after" && (
                    <motion.div
                      initial={{ opacity: 0, x: "-100%" }}
                      animate={{ opacity: [0, 1, 0], x: "200%" }}
                      transition={{ duration: 1.2, ease: "easeInOut" }}
                      className="absolute inset-0 pointer-events-none z-20"
                      style={{
                        background: "linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.7) 50%, transparent 65%)",
                      }}
                    />
                  )}
                </AnimatePresence>

                {/* Applying treatment shimmer */}
                <AnimatePresence>
                  {phase === "applying" && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 flex flex-col items-center justify-center bg-[#fdfbf7]/70 backdrop-blur-sm z-30"
                    >
                      <motion.div animate={{ rotate: 360 }} transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}>
                        <Sparkles size={24} className="text-[#c5a059]" />
                      </motion.div>
                      <p className="mt-1 text-[0.62rem] font-semibold text-[#1c1b1a] text-center">
                        Applying…
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
          </div>

          {/* Selector Buttons BELOW Model Box — FULL FACE IS FIRST BUTTON */}
          <div className="mt-3 flex flex-wrap gap-1.5 justify-center max-w-xs mx-auto">
            {/* FIRST BUTTON: Proper Full-Face View */}
            <button
              type="button"
              onClick={() => setActiveZone(null)}
              className={`flex items-center gap-1 rounded-full border px-2.5 py-1 text-[0.62rem] font-extrabold uppercase tracking-[0.16em] transition-all duration-200 active:scale-95 cursor-pointer ${
                !activeZone
                  ? "border-[#b8913f] bg-[#b8913f] text-white shadow-xs scale-102"
                  : "border-[#e6dccf] bg-white text-[#2c1f0e] hover:border-[#b8913f]"
              }`}
            >
              <span>👩</span>
              <span>Full Face (Proper)</span>
            </button>

            {/* Specific Face Feature Zoom Buttons */}
            {SKIN_ZONES.map((zone) => {
              const isActive = activeZone?.id === zone.id;
              const isTreated = appliedZones.has(zone.id);
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => handleZoneClick(zone)}
                  className={`flex items-center gap-1 rounded-full border px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.16em] transition-all duration-200 active:scale-95 cursor-pointer ${
                    isActive
                      ? "border-[#b8913f] bg-[#b8913f] text-white shadow-xs scale-102"
                      : isTreated
                      ? "border-emerald-500 bg-emerald-50 text-emerald-800"
                      : "border-[#e6dccf] bg-white text-[#2c1f0e] hover:border-[#b8913f]"
                  }`}
                >
                  <span>{zone.icon}</span>
                  <span>{zone.label}</span>
                  {isTreated && <CheckCircle2 size={10} className="text-emerald-600 ml-0.5" />}
                </button>
              );
            })}
          </div>

          {/* Apply Treatment Action Button BELOW Model Box */}
          <div className="mt-3 w-full flex flex-col items-center gap-2">
            <button
              type="button"
              disabled={phase === "applying"}
              onClick={() => {
                handleApplyTreatment();
              }}
              className="w-full max-w-xs flex items-center justify-center gap-2 rounded-full border border-[#b8913f] bg-gradient-to-r from-[#b8913f] via-[#c5a059] to-[#9a7530] px-5 py-2.5 text-[0.68rem] font-extrabold uppercase tracking-[0.22em] text-white shadow-sm hover:scale-102 transition-all duration-200 active:scale-95 cursor-pointer disabled:opacity-50"
            >
              {phase === "applying" ? (
                <>
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
                    <Sparkles size={14} className="text-[#c5a059]" />
                  </motion.div>
                  <span>Applying Protocol…</span>
                </>
              ) : (
                <>
                  <Sparkles size={14} className="text-[#c5a059] animate-pulse" />
                  <span>Apply Treatment Now</span>
                  <ArrowRight size={13} className="text-[#c5a059]" />
                </>
              )}
            </button>

            {/* Before / After View Toggle Pills */}
            <div className="flex justify-center gap-2 pt-0.5">
              <button
                type="button"
                onClick={() => setPhase("before")}
                className={`flex items-center gap-1 rounded-full border px-3 py-1 text-[0.6rem] font-bold uppercase tracking-[0.18em] transition-all cursor-pointer ${
                  phase !== "after"
                    ? "border-[#c5a059] bg-[#c5a059] text-white shadow-2xs"
                    : "border-[#e6dccf] bg-white text-[#363532]/70 hover:border-[#c5a059]/60"
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${phase !== "after" ? "bg-white" : "bg-[#c5a059]"}`} />
                <span>Before Face</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setPhase("after");
                }}
                className={`flex items-center gap-1 rounded-full border px-3 py-1 text-[0.6rem] font-bold uppercase tracking-[0.18em] transition-all cursor-pointer ${
                  phase === "after"
                    ? "border-emerald-600 bg-emerald-600 text-white shadow-2xs"
                    : "border-[#e6dccf] bg-white text-[#363532]/70 hover:border-emerald-500"
                }`}
              >
                <Sparkles size={11} className={phase === "after" ? "text-white animate-spin" : "text-emerald-600"} />
                <span>After Clean Face ✨</span>
              </button>
            </div>
          </div>
        </div>

        {/* ── Info Panel — Displays BOTH BEFORE & AFTER Results Together ── */}
        <div className="w-full min-w-0">
          {(() => {
            const currentZone = activeZone || SKIN_ZONES[1]; // Default to Under Eyes
            return (
              <motion.div
                key={`diag-${currentZone.id}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="rounded-[1.4rem] border border-[#e6dccf] bg-white p-3.5 sm:p-4 shadow-2xs space-y-2.5"
              >
                {/* Zone header */}
                <div className="flex items-center justify-between gap-2 border-b border-[#e6dccf]/60 pb-2">
                  <div>
                    <div className="text-[0.55rem] font-semibold uppercase tracking-[0.25em] text-[#c5a059]">
                      Active Zone Highlight
                    </div>
                    <h3 className="font-display text-sm font-bold text-[#1c1b1a]">
                      {currentZone.label} Diagnostic
                    </h3>
                  </div>
                  <SeverityBadge s={currentZone.severity} />
                </div>

                {/* BOTH BEFORE & AFTER RESULTS CONTAINER */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {/* BEFORE RESULT / CONCERN */}
                  <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-2.5 space-y-1">
                    <div className="flex items-center gap-1 text-rose-700">
                      <Zap size={11} className="shrink-0" />
                      <span className="text-[0.58rem] font-extrabold uppercase tracking-[0.18em]">BEFORE Problem</span>
                    </div>
                    <p className="text-[0.72rem] font-bold text-[#1c1b1a]">{currentZone.problem}</p>
                    <p className="text-[0.68rem] text-[#363532]/75 leading-relaxed">{currentZone.detail}</p>
                  </div>

                  {/* AFTER RESULT / CLINICAL TRANSFORMATION */}
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-2.5 space-y-1">
                    <div className="flex items-center gap-1 text-emerald-700">
                      <CheckCircle2 size={11} className="shrink-0" />
                      <span className="text-[0.58rem] font-extrabold uppercase tracking-[0.18em]">AFTER Result ✨</span>
                    </div>
                    <p className="text-[0.72rem] font-bold text-emerald-950">{currentZone.result}</p>
                    <p className="text-[0.68rem] text-emerald-900/80 leading-relaxed font-medium">Glass-glow smooth texture restored.</p>
                  </div>
                </div>

                {/* Prescribed treatment info */}

                {/* Apply button inside panel as well */}
                <button
                  type="button"
                  disabled={phase === "applying"}
                  onClick={() => {
                    setActiveZone(currentZone);
                    handleApplyTreatment();
                  }}
                  className="btn-luxury w-full flex items-center justify-center gap-2.5 rounded-full border border-[#c5a059]/60 bg-gradient-to-r from-[#1c1b1a] to-[#363532] py-3.5 text-[0.72rem] font-extrabold uppercase tracking-[0.25em] text-[#faf8f5] shadow-md hover:bg-[#363532] transition-all duration-300 disabled:opacity-60 cursor-pointer"
                >
                  {phase === "applying" ? (
                    <>
                      <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
                        <Sparkles size={15} className="text-[#c5a059]" />
                      </motion.div>
                      Applying Treatment…
                    </>
                  ) : (
                    <>
                      <Wind size={15} className="text-[#c5a059] shrink-0" />
                      Apply Treatment to {currentZone.label}
                      <ArrowRight size={14} className="text-[#c5a059]" />
                    </>
                  )}
                </button>
              </motion.div>
            );
          })()}

          {/* After treatment result card */}
          <AnimatePresence>
            {phase === "after" && activeZone && (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-[2rem] border border-[#c5a059]/45 bg-gradient-to-br from-[#fffdf0] via-[#fdf8e6] to-[#fdfbf7] p-6 shadow-[0_20px_60px_-15px_rgba(197,160,89,0.22)] space-y-4 relative overflow-hidden"
              >
                {/* Glow bg */}
                <div className="absolute inset-0 pointer-events-none rounded-[inherit]"
                  style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(197,160,89,0.08) 0%, transparent 65%)" }}
                />

                <div className="relative">
                  {/* Header */}
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-2 h-2 rounded-full bg-[#c5a059] gold-pulse" />
                    <span className="text-[0.6rem] font-bold uppercase tracking-[0.28em] text-[#c5a059]">
                      Treatment Result
                    </span>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#1c1b1a] text-balance">
                    👑 {activeZone.label} — Transformation Complete
                  </h3>

                  {/* Result description */}
                  <div className="mt-3 rounded-[1.3rem] border border-emerald-200 bg-emerald-50/70 p-4 space-y-1.5">
                    <div className="flex items-center gap-2 text-emerald-700">
                      <CheckCircle2 size={14} className="shrink-0" />
                      <span className="text-[0.68rem] font-bold uppercase tracking-[0.2em]">Visible Result</span>
                    </div>
                    <p className="text-sm font-medium text-[#1c1b1a]">{activeZone.result}</p>
                  </div>

                  {/* Benefit tags */}
                  <div className="mt-3 flex flex-wrap gap-2">
                    {["✨ Glass Glow", "💎 Hydrated", "🌸 Even Tone", "⭐ Radiant"].map((tag) => (
                      <span key={tag} className="inline-flex items-center rounded-full border border-[#c5a059]/35 bg-white px-3 py-1 text-[0.62rem] font-semibold text-[#1c1b1a]">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Star rating */}
                  <div className="mt-3 flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={13} className="fill-[#c5a059] text-[#c5a059]" />
                    ))}
                    <span className="ml-1.5 text-[0.65rem] text-[#363532]/65 font-medium">Clinical Grade Result</span>
                  </div>

                  {/* Try another zone / Reset */}
                  <div className="mt-4 flex flex-col sm:flex-row gap-2.5">
                    {!allTreated ? (
                      <button
                        type="button"
                        onClick={() => { setPhase("before"); setActiveZone(null); }}
                        className="flex-1 flex items-center justify-center gap-2 rounded-full border border-[#e6dccf] bg-white py-3 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-[#1c1b1a] hover:border-[#c5a059]/50 transition-all shadow-xs"
                      >
                        <Zap size={13} className="text-[#c5a059]" />
                        Try Another Zone
                      </button>
                    ) : null}
                    <button
                      type="button"
                      onClick={handleReset}
                      className="flex items-center justify-center gap-2 rounded-full border border-[#e6dccf] bg-white px-4 py-3 text-[0.7rem] font-semibold text-[#363532]/65 hover:border-[#c5a059]/40 transition-all shadow-xs whitespace-nowrap"
                    >
                      <RefreshCw size={13} />
                      Reset
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Treated zones tracker */}
          {appliedZones.size > 0 && phase === "before" && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-[1.8rem] border border-emerald-200 bg-emerald-50/50 p-4 space-y-2.5"
            >
              <div className="text-[0.62rem] font-bold uppercase tracking-[0.24em] text-emerald-700 flex items-center gap-1.5">
                <CheckCircle2 size={12} />
                Treatments Applied ({appliedZones.size} / {SKIN_ZONES.length})
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[...appliedZones].map((id) => {
                  const z = SKIN_ZONES.find((z) => z.id === id)!;
                  return (
                    <span key={id} className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-white px-2.5 py-1 text-[0.62rem] font-semibold text-emerald-700">
                      <CheckCircle2 size={11} />
                      {z.label}
                    </span>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* All zones treated CTA */}
          {allTreated && phase === "before" && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-[2rem] border border-[#c5a059]/40 bg-gradient-to-br from-[#fffdf0] to-[#fdfbf7] p-5 text-center space-y-3"
            >
              <div className="text-3xl">👑</div>
              <h3 className="font-display text-base font-bold text-[#1c1b1a]">
                Full Facial Transformation Ready!
              </h3>
              <p className="text-xs text-[#363532]/65 leading-relaxed">
                All zones treated. View the final after result.
              </p>
              <button
                type="button"
                onClick={() => { setPhase("after"); setActiveZone(SKIN_ZONES[0]); }}
                className="btn-luxury inline-flex items-center gap-2 rounded-full border border-[#c5a059] bg-gradient-to-r from-[#1c1b1a] to-[#2d2b28] px-6 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-[#faf8f5] shadow-md hover:shadow-[0_16px_40px_rgba(197,160,89,0.25)] transition-all"
              >
                <Sparkles size={14} className="text-[#c5a059]" />
                View Full Transformation
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
