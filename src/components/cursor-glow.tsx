"use client";

import { useEffect, useState } from "react";
import { soundEffects } from "@/lib/sound-effects";

interface ClickRipple {
  id: number;
  x: number;
  y: number;
}

export default function CursorGlow() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [ripples, setRipples] = useState<ClickRipple[]>([]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });

      const target = e.target as HTMLElement | null;
      if (target && target.closest("button, a, input, select, textarea, .service-card, .package-tier, [role='button']")) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const isInteractive = target && target.closest("button, a, input, select, textarea, .service-card, .package-tier, [role='button']");

      if (isInteractive) {
        soundEffects.playKeyClick();
      } else {
        soundEffects.playTabClick();
      }

      // Add animated luxury golden click-ripple
      const newRipple = { id: Date.now(), x: e.clientX, y: e.clientY };
      setRipples((prev) => [...prev.slice(-4), newRipple]);

      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
      }, 600);
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("click", onClick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-10 hidden overflow-hidden md:block">
        {/* Soft champagne background aura */}
        <div
          className="absolute h-72 w-72 rounded-full bg-[radial-gradient(circle,_rgba(197,160,89,0.14),_transparent_70%)] blur-3xl transition-transform duration-100 ease-out"
          style={{ transform: `translate(${position.x - 144}px, ${position.y - 144}px)` }}
        />

        {/* Interactive Luxury Cursor Ring */}
        <div
          className={`absolute rounded-full border border-[#c5a059]/40 transition-all duration-300 ease-out ${
            isHovered
              ? "h-12 w-12 border-[#c5a059] bg-[#c5a059]/10 shadow-[0_0_20px_rgba(197,160,89,0.3)]"
              : "h-6 w-6 border-[#c5a059]/30"
          }`}
          style={{ transform: `translate(${position.x - (isHovered ? 24 : 12)}px, ${position.y - (isHovered ? 24 : 12)}px)` }}
        />

        {/* Click Ripples */}
        {ripples.map((r) => (
          <div
            key={r.id}
            className="absolute h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#c5a059] bg-[#c5a059]/20 animate-ping shadow-[0_0_15px_#c5a059]"
            style={{ left: r.x, top: r.y }}
          />
        ))}
      </div>
    </>
  );
}
