"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Check, ArrowRight, ShieldCheck, Play, RefreshCw, Zap } from "lucide-react";
import { useRouter } from "next/navigation";
import GirlAvatar3D from "@/components/girl-avatar-3d";
import { SERVICES, formatPrice, Service } from "@/lib/pricing";

type GameMode = "diagnostic" | "simulator";

interface SkinConcern {
  id: string;
  zone: "hydration" | "radiance" | "collagen" | "smoothing";
  label: string;
  symptom: string;
  prescribedServiceId: string;
  icon: string;
}

const SKIN_CONCERNS: SkinConcern[] = [
  {
    id: "c1",
    zone: "hydration",
    label: "Dehydrated Cheeks & Moisture Loss",
    symptom: "Flakiness, dullness & tight skin barrier",
    prescribedServiceId: "hydra-facial",
    icon: "💧",
  },
  {
    id: "c2",
    zone: "radiance",
    label: "Uneven Tone & T-Zone Dullness",
    symptom: "Clogged pores & lack of clinical glow",
    prescribedServiceId: "luxury-facial",
    icon: "💎",
  },
  {
    id: "c3",
    zone: "collagen",
    label: "Eye Contour & Fine Lines",
    symptom: "Loss of elasticity & dark circles",
    prescribedServiceId: "bridal",
    icon: "🌸",
  },
  {
    id: "c4",
    zone: "smoothing",
    label: "Frizzy Hair & Heat Stress",
    symptom: "Rough cuticle texture & split ends",
    prescribedServiceId: "hair-smoothing",
    icon: "💆‍♀️",
  },
];

export default function UnifiedSkinStudio() {
  const router = useRouter();
  const [gameMode, setGameMode] = useState<GameMode>("diagnostic");
  const [activeConcern, setActiveConcern] = useState<SkinConcern>(SKIN_CONCERNS[0]);
  const [transformationState, setTransformationState] = useState<"before" | "applying" | "after">("before");
  const [selectedPackageTier, setSelectedPackageTier] = useState<"start" | "premium" | "exclusive">("premium");

  const prescribedService: Service =
    SERVICES.find((s) => s.id === activeConcern.prescribedServiceId) || SERVICES[0];

  const selectedPkg =
    prescribedService.packages.find((p) => p.id === selectedPackageTier) || prescribedService.packages[1];

  const handleApplyTreatment = () => {
    setTransformationState("applying");
    setTimeout(() => {
      setTransformationState("after");
    }, 1400);
  };

  const handleReset = () => {
    setTransformationState("before");
  };

  const handleBookNow = () => {
    router.push(`/booking?service=${prescribedService.id}&package=${selectedPkg.id}`);
  };

  return (
    <div className="rounded-[2.5rem] border border-[#e6dccf]/80 bg-gradient-to-b from-[#fdfbf7] to-[#faf8f5] p-7 sm:p-10 shadow-[0_35px_90px_-20px_rgba(28,27,26,0.07)] backdrop-blur-2xl luxury-text-contain min-w-0 max-w-full text-center">
      {/* Header Mode Switcher Tabs */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-[#e6dccf] pb-6 mb-8">
        <div className="text-center sm:text-left">
          <div className="badge-label text-[#c5a059] tracking-[0.3em]">All-In-One 3D Studio</div>
          <h2 className="font-display text-xl sm:text-2xl text-[#1c1b1a] font-medium text-balance mt-1">
            3D Girl Model Skin Diagnostics & Transformation Studio
          </h2>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-[#e6dccf] bg-white p-1 shadow-2xs">
          <button
            type="button"
            onClick={() => {
              setGameMode("diagnostic");
              handleReset();
            }}
            className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] transition-all ${
              gameMode === "diagnostic"
                ? "bg-[#b8913f] text-white shadow-xs"
                : "text-[#2c1f0e] hover:text-[#b8913f]"
            }`}
          >
            Game 1: Skin Needs
          </button>
          <button
            type="button"
            onClick={() => setGameMode("simulator")}
            className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] transition-all ${
              gameMode === "simulator"
                ? "bg-[#b8913f] text-white shadow-xs"
                : "text-[#2c1f0e] hover:text-[#b8913f]"
            }`}
          >
            Game 2: 3D Simulator
          </button>
        </div>
      </div>

      {/* Main Grid: 3D Girl Avatar Model on Left, Interactive Game Controls on Right */}
      <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        {/* 3D Girl Avatar Model Viewport */}
        <div className="space-y-4">
          <GirlAvatar3D
            transformationState={transformationState}
            activeZone={activeConcern.zone}
          />

          <div className="flex items-center justify-center gap-3 pt-1">
            {transformationState === "after" ? (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 rounded-full border border-[#e6dccf] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#2c1f0e] hover:bg-[#faf5ee]"
              >
                <RefreshCw size={14} />
                <span>Reset to Before</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleApplyTreatment}
                disabled={transformationState === "applying"}
                className="inline-flex items-center gap-2 rounded-full border border-[#b8913f] bg-gradient-to-r from-[#b8913f] via-[#c5a059] to-[#9a7530] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-white shadow-md hover:shadow-lg active:scale-95 disabled:opacity-50"
              >
                <Zap size={15} className="text-white" />
                <span>Apply Treatment to 3D Model</span>
              </button>
            )}
          </div>
        </div>

        {/* Interactive Controls & Game Details */}
        <div className="space-y-6 text-center sm:text-left min-w-0 max-w-full">
          {gameMode === "diagnostic" ? (
            <div className="space-y-5">
              <div>
                <span className="text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-[#b8913f] block mb-1">
                  Select Skin Zone / Concern
                </span>
                <p className="text-xs sm:text-sm text-[#4a3520]/80">
                  Click on any concern below to inspect that active zone on the 3D Girl Model and view the required treatment!
                </p>
              </div>

              <div className="grid gap-3 grid-cols-1 sm:grid-cols-2">
                {SKIN_CONCERNS.map((item) => {
                  const isSelected = activeConcern.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveConcern(item);
                        handleReset();
                      }}
                      className={`rounded-[1.5rem] border p-4 text-left transition-all duration-350 active:scale-[0.97] ${
                        isSelected
                          ? "border-[#b8913f] bg-gradient-to-br from-[#fdfbf7] to-[#fff8ef] shadow-[0_8px_28px_-8px_rgba(184,145,63,0.22)]"
                          : "border-[#e6dccf] bg-white hover:border-[#b8913f]/50 hover:shadow-[0_6px_20px_-6px_rgba(184,145,63,0.12)] hover:bg-[#fdfbf7]"
                      }`}
                    >
                      <div className="flex items-center gap-2 font-display text-sm font-semibold text-[#2c1f0e]">
                        <span className="text-base">{item.icon}</span>
                        <span className="truncate">{item.label}</span>
                        {isSelected && (
                          <span className="ml-auto shrink-0 w-2 h-2 rounded-full bg-[#b8913f] gold-pulse" />
                        )}
                      </div>
                      <div className="mt-1 text-[0.68rem] text-[#4a3520]/75 leading-relaxed text-pretty pl-7">
                        {item.symptom}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Prescribed Clinical Solution Blueprint */}
              <div className="rounded-[1.8rem] border border-[#c5a059]/40 bg-gradient-to-br from-white to-[#fffdf7] p-5 shadow-[0_8px_28px_-8px_rgba(184,145,63,0.12)] space-y-3 text-left">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.25em] text-[#b8913f]">
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles size={14} />
                    Prescribed Treatment
                  </span>
                  <span className="text-[#4a3520]/70">Duration: {prescribedService.duration}</span>
                </div>

                <h3 className="font-display text-lg sm:text-xl font-medium text-[#2c1f0e]">
                  {prescribedService.name}
                </h3>

                <p className="text-xs sm:text-sm text-[#4a3520]/80 leading-relaxed text-pretty">
                  {prescribedService.description}
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <div>
                <span className="text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-[#b8913f] block mb-1">
                  Game 2: 3D Transformation Simulator
                </span>
                <p className="text-xs sm:text-sm text-[#4a3520]/80">
                  Select your package tier and apply the treatment onto the 3D Girl Model to reveal the 5-Star Glass Glow result!
                </p>
              </div>

              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#2c1f0e] block mb-3">
                  Select Experience Tier
                </span>
                <div className="grid gap-3 grid-cols-1 sm:grid-cols-3">
                  {prescribedService.packages.map((pkg) => {
                    const isSelected = selectedPackageTier === pkg.id;
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => setSelectedPackageTier(pkg.id)}
                        className={`rounded-[1.4rem] border p-3.5 text-center transition-all ${
                          isSelected
                            ? "border-[#b8913f] bg-[#fdfbf7] shadow-xs"
                            : "border-[#e6dccf] bg-white hover:border-[#b8913f]/60"
                        }`}
                      >
                        <span className="text-[0.62rem] font-semibold uppercase tracking-[0.25em] text-[#b8913f] block">
                          {pkg.name}
                        </span>
                        <span className="mt-1 font-display text-base sm:text-lg font-bold text-[#2c1f0e] block">
                          {formatPrice(pkg.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleApplyTreatment}
                  disabled={transformationState === "applying"}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#b8913f] bg-gradient-to-r from-[#b8913f] via-[#c5a059] to-[#9a7530] py-4 text-xs font-semibold uppercase tracking-[0.25em] text-white shadow-md hover:shadow-lg disabled:opacity-50"
                >
                  <Zap size={16} className="text-white" />
                  <span>Reveal 3D Transformation Result</span>
                </button>
              </div>
            </div>
          )}

          {/* Pricing & Irresistible Booking Action Card */}
          <AnimatePresence mode="wait">
            {transformationState === "after" ? (
              <motion.div
                key="after-reveal"
                initial={{ opacity: 0, y: 18, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.97 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-[2rem] border border-[#c5a059]/50 bg-gradient-to-br from-[#fffdf0] via-[#fdf8e8] to-[#fdfbf7] p-6 shadow-[0_25px_70px_-15px_rgba(184,145,63,0.20)] text-center relative overflow-hidden"
              >
                {/* Glow radiance pulse bg */}
                <div className="absolute inset-0 rounded-[2rem] bg-gradient-radial from-[#c5a059]/8 via-transparent to-transparent pointer-events-none" />

                <div className="relative">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#c5a059]/40 bg-[#fdfbf7]/90 px-4 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-[#b8913f] mb-3">
                    <span className="w-2 h-2 rounded-full bg-[#b8913f] gold-pulse" />
                    Treatment Result Revealed
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-semibold text-[#2c1f0e] text-balance">
                    👑 Porcelain Glass Glow Transformation
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#4a3520]/80 leading-relaxed max-w-md mx-auto text-pretty">
                    After <strong>{prescribedService.name}</strong> ({selectedPkg.name} package), your skin achieves a luminous, clinical-grade glass-glow finish. Hair becomes mirror-shine silken. Eyes glow with fresh vitality.
                  </p>

                  <div className="mt-4 flex flex-wrap justify-center gap-2.5">
                    {["✨ Hydration +380%", "💎 Glow Boost", "🌸 Collagen Lift", "💆 Silken Finish"].slice(0, activeConcern.zone === "smoothing" ? 4 : 3).map((tag) => (
                      <span key={tag} className="inline-flex items-center rounded-full border border-[#c5a059]/40 bg-white px-3.5 py-1.5 text-[0.65rem] font-semibold text-[#2c1f0e]">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <div className="text-center sm:text-left">
                      <div className="text-[0.6rem] font-semibold uppercase tracking-[0.28em] text-[#4a3520]/65">Your Investment</div>
                      <div className="font-display text-2xl font-bold text-[#2c1f0e] mt-0.5">{formatPrice(selectedPkg.price)}</div>
                      <div className="text-[0.65rem] text-[#4a3520]/70">{prescribedService.name} — {selectedPkg.name}</div>
                    </div>

                    <button
                      type="button"
                      onClick={handleBookNow}
                      className="btn-luxury inline-flex items-center justify-center gap-2.5 rounded-full border border-[#b8913f] bg-gradient-to-r from-[#b8913f] via-[#c5a059] to-[#9a7530] px-8 py-4 text-xs font-semibold uppercase tracking-[0.25em] text-white shadow-[0_15px_40px_-8px_rgba(184,145,63,0.35)] hover:shadow-[0_20px_50px_-8px_rgba(184,145,63,0.50)] transition-all duration-400 active:scale-[0.97] whitespace-nowrap"
                    >
                      <span>Reserve My Slot Now</span>
                      <ArrowRight size={15} className="text-white shrink-0" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="before-action"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-[1.8rem] border border-[#e6dccf] bg-[#fdfbf7] p-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left shadow-xs"
              >
                <div className="min-w-0">
                  <span className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-[#4a3520]/65 block">
                    Verified Appointment Rate
                  </span>
                  <div className="font-display text-base sm:text-lg text-[#2c1f0e] font-bold truncate mt-0.5">
                    {prescribedService.name} — {selectedPkg.name} ({formatPrice(selectedPkg.price)})
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleBookNow}
                  className="btn-luxury inline-flex items-center justify-center gap-2.5 rounded-full border border-[#b8913f] bg-gradient-to-r from-[#b8913f] via-[#c5a059] to-[#9a7530] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.25em] text-white shadow-md hover:shadow-lg transition-all duration-300 shrink-0 whitespace-nowrap active:scale-95"
                >
                  <span>Reserve Verified Slot</span>
                  <ArrowRight size={15} className="text-white shrink-0" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
