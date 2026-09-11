"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Play,
  Crown,
  ArrowRight,
  ShieldCheck,
  Volume2,
  VolumeX,
} from "lucide-react";

interface LoadingScreenProps {
  isLoading: boolean;
  onComplete?: () => void;
}

// Stagger letter animation helper
function AnimatedTitle({ text }: { text: string }) {
  const letters = text.split("");
  return (
    <span className="inline-block">
      {letters.map((char, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ opacity: 0, y: "0.6em", filter: "blur(6px)", skewY: "4deg" }}
          animate={{ opacity: 1, y: "0em", filter: "blur(0px)", skewY: "0deg" }}
          transition={{
            delay: 0.4 + i * 0.032,
            duration: 0.55,
            ease: [0.16, 1, 0.3, 1],
          }}
          style={{ willChange: "transform, opacity, filter", display: char === " " ? "inline" : "inline-block" }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
}

// Gold particle burst (CSS-based, no canvas)
function GoldParticles() {
  const particles = Array.from({ length: 16 }, (_, i) => i);
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((i) => {
        const angle = (i / particles.length) * 360;
        const distance = 60 + Math.random() * 80;
        const duration = 2.5 + Math.random() * 2;
        const delay = Math.random() * 1.5;
        const size = 2 + Math.random() * 3;
        return (
          <motion.div
            key={i}
            className="absolute left-1/2 top-1/2 rounded-full"
            style={{
              width: size,
              height: size,
              background: i % 3 === 0 ? "#dfba73" : i % 3 === 1 ? "#c5a059" : "#f4e8c1",
              boxShadow: `0 0 ${size * 3}px rgba(197,160,89,0.6)`,
            }}
            initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
            animate={{
              x: Math.cos((angle * Math.PI) / 180) * distance,
              y: Math.sin((angle * Math.PI) / 180) * distance,
              opacity: [0, 0.9, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration,
              delay,
              repeat: Infinity,
              ease: "easeOut",
            }}
          />
        );
      })}
    </div>
  );
}

export default function LoadingScreen({ isLoading, onComplete }: LoadingScreenProps) {
  const [hasStarted, setHasStarted] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const leftVideoRef = useRef<HTMLVideoElement>(null);
  const centerVideoRef = useRef<HTMLVideoElement>(null);
  const rightVideoRef = useRef<HTMLVideoElement>(null);

  const progressBarRef = useRef<HTMLDivElement>(null);
  const timeDisplayRef = useRef<HTMLSpanElement>(null);

  const ensureVideoPlaying = useCallback((v: HTMLVideoElement | null) => {
    if (!v) return;
    if (v.paused) {
      const p = v.play();
      if (p !== undefined) {
        p.catch(() => {});
      }
    }
  }, []);

  useEffect(() => {
    if (hasStarted) return;

    const videos = [leftVideoRef.current, centerVideoRef.current, rightVideoRef.current];
    videos.forEach(ensureVideoPlaying);

    const cleanupFns: Array<() => void> = [];

    videos.forEach((v) => {
      if (!v) return;

      const handlePauseOrStall = () => {
        if (!hasStarted) ensureVideoPlaying(v);
      };
      const handleEnded = () => {
        if (!hasStarted) {
          v.currentTime = 0.01;
          ensureVideoPlaying(v);
        }
      };

      v.addEventListener("pause", handlePauseOrStall);
      v.addEventListener("stalled", handlePauseOrStall);
      v.addEventListener("waiting", handlePauseOrStall);
      v.addEventListener("suspend", handlePauseOrStall);
      v.addEventListener("ended", handleEnded);

      cleanupFns.push(() => {
        v.removeEventListener("pause", handlePauseOrStall);
        v.removeEventListener("stalled", handlePauseOrStall);
        v.removeEventListener("waiting", handlePauseOrStall);
        v.removeEventListener("suspend", handlePauseOrStall);
        v.removeEventListener("ended", handleEnded);
      });
    });

    const formatTime = (secs: number) => {
      const m = Math.floor(secs / 60);
      const s = Math.floor(secs % 60);
      return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
    };

    let animFrameId: number;

    const keepPlayingLoop = () => {
      const activeVideos = [leftVideoRef.current, centerVideoRef.current, rightVideoRef.current];
      activeVideos.forEach((v) => {
        if (v) {
          if (v.duration && v.currentTime >= v.duration - 0.25) {
            v.currentTime = 0.01;
          }
          if (v.paused) ensureVideoPlaying(v);
        }
      });

      const activeVideo = centerVideoRef.current || rightVideoRef.current || leftVideoRef.current;
      if (activeVideo && activeVideo.duration && !isNaN(activeVideo.duration)) {
        const cur = activeVideo.currentTime || 0;
        const dur = activeVideo.duration || 58;
        const pct = Math.min(100, Math.max(0, (cur / dur) * 100));

        if (progressBarRef.current) {
          progressBarRef.current.style.width = `${pct}%`;
        }
        if (timeDisplayRef.current) {
          timeDisplayRef.current.textContent = `${formatTime(cur)} / ${formatTime(dur)}`;
        }
      }

      animFrameId = requestAnimationFrame(keepPlayingLoop);
    };

    animFrameId = requestAnimationFrame(keepPlayingLoop);

    const watchdogInterval = setInterval(() => {
      if (hasStarted) return;
      [leftVideoRef.current, centerVideoRef.current, rightVideoRef.current].forEach(ensureVideoPlaying);
    }, 100);

    const handleVisibility = () => {
      if (!document.hidden && !hasStarted) {
        [leftVideoRef.current, centerVideoRef.current, rightVideoRef.current].forEach(ensureVideoPlaying);
      }
    };

    const handleUserInteraction = () => {
      [leftVideoRef.current, centerVideoRef.current, rightVideoRef.current].forEach(ensureVideoPlaying);
    };

    document.addEventListener("visibilitychange", handleVisibility, { passive: true });
    window.addEventListener("click", handleUserInteraction, { passive: true });
    window.addEventListener("touchstart", handleUserInteraction, { passive: true });
    window.addEventListener("focus", handleUserInteraction, { passive: true });

    return () => {
      if (animFrameId) cancelAnimationFrame(animFrameId);
      clearInterval(watchdogInterval);
      cleanupFns.forEach((fn) => fn());
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("click", handleUserInteraction);
      window.removeEventListener("touchstart", handleUserInteraction);
      window.removeEventListener("focus", handleUserInteraction);
    };
  }, [hasStarted, ensureVideoPlaying]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, []);

  const handleStart = () => {
    setHasStarted(true);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
    if (onComplete) onComplete();
  };

  const toggleSound = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newMuted = !isMuted;
    setIsMuted(newMuted);

    if (centerVideoRef.current) {
      centerVideoRef.current.muted = newMuted;
      centerVideoRef.current.volume = 1.0;
      ensureVideoPlaying(centerVideoRef.current);
    }
    if (leftVideoRef.current) leftVideoRef.current.muted = true;
    if (rightVideoRef.current) rightVideoRef.current.muted = true;
  };

  const showOverlay = isLoading && !hasStarted;

  return (
    <AnimatePresence>
      {showOverlay && (
        <motion.div
          key="luxury-intro-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04, filter: "blur(14px)" }}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-between bg-[#fdf9f4] text-[#2c1f0e] select-none overflow-hidden"
        >
          {/* ── 3 Vertical Videos ────────────────────────────────────── */}
          <div className="absolute inset-0 w-full h-full grid grid-cols-3 gap-0 overflow-hidden bg-[#fdf9f4]">

            {/* LEFT VIDEO */}
            <div className="relative w-full h-full overflow-hidden">
              <video
                ref={leftVideoRef}
                src="/intro-left.mp4"
                autoPlay loop muted playsInline preload="auto"
                style={{ transform: "translate3d(0,0,0)", backfaceVisibility: "hidden" }}
                className="w-full h-full object-cover pointer-events-none opacity-80"
              />
            </div>

            {/* CENTER VIDEO */}
            <div className="relative w-full h-full overflow-hidden">
              {/* Animated gold divider lines between panels */}
              <motion.div
                className="absolute left-0 top-0 bottom-0 w-[1px] z-20 pointer-events-none"
                style={{ background: "linear-gradient(180deg, transparent, #b8913f 30%, #c5a059 70%, transparent)" }}
                initial={{ scaleY: 0, opacity: 0 }}
                animate={{ scaleY: 1, opacity: 0.6 }}
                transition={{ delay: 0.3, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              />
              <video
                ref={centerVideoRef}
                src="/intro-right.mp4"
                autoPlay loop muted={isMuted} playsInline preload="auto"
                style={{ transform: "translate3d(0,0,0)", backfaceVisibility: "hidden" }}
                className="w-full h-full object-cover pointer-events-none opacity-80"
              />
            </div>

            {/* RIGHT VIDEO */}
            <div className="relative w-full h-full overflow-hidden">
              {/* Right animated gold divider */}
              <motion.div
                className="absolute left-0 top-0 bottom-0 w-[1px] z-20 pointer-events-none"
                style={{ background: "linear-gradient(180deg, transparent, #b8913f 30%, #c5a059 70%, transparent)" }}
                initial={{ scaleY: 0, opacity: 0 }}
                animate={{ scaleY: 1, opacity: 0.6 }}
                transition={{ delay: 0.4, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              />
              <video
                ref={rightVideoRef}
                src="/intro-center.mp4"
                autoPlay loop muted playsInline preload="auto"
                style={{ transform: "translate3d(0,0,0)", backfaceVisibility: "hidden" }}
                className="w-full h-full object-cover pointer-events-none opacity-80"
              />
            </div>

            {/* Multi-layer gradient overlay for depth */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#fdf9f4] via-[#fdf9f4]/60 to-[#faf5ee]/80 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#fdf9f4]/40 pointer-events-none" />
            {/* Vignette */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: "radial-gradient(ellipse at center, transparent 40%, rgba(253,249,244,0.7) 100%)" }}
            />
          </div>

          {/* ── Top Navigation Bar ────────────────────────────────────── */}
          <div className="w-full max-w-7xl flex items-center justify-between z-30 pt-6 px-6 sm:px-10">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-2.5 text-[0.75rem] font-extrabold uppercase tracking-[0.32em] text-[#2c1f0e] drop-shadow-xs"
            >
              <Crown size={18} className="text-[#b8913f]" />
              <span>Dazzling Beauty Salon</span>
            </motion.div>

            <motion.button
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              type="button"
              onClick={toggleSound}
              className={`group relative overflow-hidden flex items-center gap-2 rounded-full border px-4 py-2 text-[0.66rem] font-bold uppercase tracking-[0.25em] transition-all duration-400 backdrop-blur-xl cursor-pointer ${
                isMuted
                  ? "border-[#c5a059]/40 bg-white/80 text-[#2c1f0e] hover:bg-white hover:border-[#b8913f]"
                  : "border-[#b8913f] bg-gradient-to-r from-[#b8913f] via-[#c5a059] to-[#9a7530] text-white shadow-xs"
              }`}
            >
              <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 pointer-events-none" />
              <span className="relative z-10 flex items-center gap-2">
                {isMuted ? (
                  <VolumeX size={14} className="text-[#2c1f0e]/80" />
                ) : (
                  <Volume2 size={14} className="text-white animate-pulse" />
                )}
                <span>{isMuted ? "Audio Off" : "Audio On"}</span>
              </span>
            </motion.button>
          </div>

          {/* ── Center Content & START Button ──────────────────────────── */}
          <div className="z-30 max-w-2xl text-center px-6 py-4 space-y-7 flex flex-col items-center">
            <div className="space-y-4">
              {/* Sparkle badge */}
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="inline-flex items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.32em] text-[#b8913f] drop-shadow-xs"
              >
                <Sparkles size={13} className="text-[#b8913f]" />
                <span>Samana&apos;s Luxury Beauty Destination</span>
              </motion.div>

              {/* Letter-by-letter title reveal */}
              <h1 className="font-display text-3xl sm:text-5xl font-black uppercase tracking-[0.20em] text-[#2c1f0e] drop-shadow-xs text-balance">
                <AnimatedTitle text="DAZZLING" />
                <br />
                <AnimatedTitle text="BEAUTY SALON" />
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0, duration: 0.65 }}
                className="text-[0.74rem] sm:text-sm text-[#4a3520]/80 tracking-[0.18em] font-medium max-w-md mx-auto text-pretty drop-shadow-xs"
              >
                Click START below to enter Samana&apos;s luxury salon experience.
              </motion.p>
            </div>

            {/* START Button with particle burst */}
            <motion.div
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9, duration: 0.55, ease: [0.34, 1.56, 0.64, 1] }}
              className="relative pt-2"
            >
              <GoldParticles />
              <motion.button
                type="button"
                onClick={handleStart}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className="group btn-luxury relative inline-flex items-center justify-center gap-3.5 rounded-full border border-[#b8913f] bg-gradient-to-r from-[#b8913f] via-[#c5a059] to-[#9a7530] px-10 py-4.5 sm:px-14 sm:py-5.5 text-sm sm:text-base font-extrabold uppercase tracking-[0.30em] text-white shadow-[0_10px_35px_rgba(184,145,63,0.40)] hover:shadow-[0_15px_50px_rgba(184,145,63,0.60)] backdrop-blur-xl transition-all duration-400 active:scale-95 cursor-pointer overflow-hidden"
              >
                <span className="flex items-center justify-center h-8 w-8 rounded-full border border-white/40 bg-white/20 shrink-0 transition-all duration-300 shadow-xs">
                  <Play size={15} className="fill-current translate-x-0.5" />
                </span>
                <span className="font-black tracking-[0.28em]">START</span>
                <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform duration-300" />
              </motion.button>
            </motion.div>
          </div>

          {/* ── Bottom Video Progress Bar ───────────────────────────────── */}
          <div className="w-full max-w-4xl z-30 pb-7 px-6 space-y-3">
            {/* Progress bar */}
            <div className="relative w-full h-[2px] bg-white/15 rounded-full overflow-hidden">
              <div
                ref={progressBarRef}
                className="h-full rounded-full shadow-[0_0_12px_rgba(197,160,89,0.8)]"
                style={{
                  width: "0%",
                  transition: "width 0.08s linear",
                  background: "linear-gradient(90deg, #c5a059, #dfba73, #f4e8c1, #dfba73, #c5a059)",
                  backgroundSize: "200% 100%",
                  animation: "divider-sweep 3s linear infinite",
                }}
              />
            </div>

            <div className="w-full flex items-center justify-between text-[0.62rem] text-white/60 font-bold tracking-[0.22em]">
              <span className="inline-flex items-center gap-2 text-white/55">
                <ShieldCheck size={13} className="text-[#dfba73]" />
                Continuous Playback Engine
              </span>
              <span ref={timeDisplayRef} className="font-mono text-white/70 font-extrabold">
                00:00 / 00:58
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
