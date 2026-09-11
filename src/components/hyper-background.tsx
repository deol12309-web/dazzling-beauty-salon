"use client";

import { useEffect, useRef } from "react";

export default function HyperBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const onResize = () => {
      if (!canvas) return;
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    // Luxury gold dust particles
    const particles = Array.from({ length: 48 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.8 + 0.4,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      baseOpacity: Math.random() * 0.32 + 0.1,
      phase: Math.random() * Math.PI * 2,
      pulse: Math.random() * 0.018 + 0.006,
    }));

    // Soft gradient orbs (rose & gold)
    const orbs = [
      { x: w * 0.18, y: h * 0.22, r: Math.min(w, h) * 0.38, color: "197,160,89", speed: 0.003, phase: 0 },
      { x: w * 0.82, y: h * 0.72, r: Math.min(w, h) * 0.42, color: "183,110,121", speed: 0.004, phase: 1.2 },
      { x: w * 0.55, y: h * 0.35, r: Math.min(w, h) * 0.28, color: "197,160,89", speed: 0.005, phase: 2.5 },
    ];

    let t = 0;

    const render = () => {
      t += 0.008;
      ctx.clearRect(0, 0, w, h);

      // Draw soft ambient orbs
      orbs.forEach((orb) => {
        const cx = orb.x + Math.sin(t * orb.speed * 100 + orb.phase) * w * 0.06;
        const cy = orb.y + Math.cos(t * orb.speed * 80 + orb.phase) * h * 0.05;
        const opacity = 0.025 + Math.sin(t * orb.speed * 90 + orb.phase) * 0.012;
        const grd = ctx.createRadialGradient(cx, cy, 0, cx, cy, orb.r);
        grd.addColorStop(0, `rgba(${orb.color}, ${opacity})`);
        grd.addColorStop(1, `rgba(${orb.color}, 0)`);
        ctx.beginPath();
        ctx.arc(cx, cy, orb.r, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();
      });

      // Draw floating gold dust particles (Crisp & High-Performance Rendering)
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        // Wrap around
        if (p.x < -2) p.x = w + 2;
        if (p.x > w + 2) p.x = -2;
        if (p.y < -2) p.y = h + 2;
        if (p.y > h + 2) p.y = -2;

        const op = p.baseOpacity + Math.sin(t * 100 * p.pulse + p.phase) * 0.08;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(197, 160, 89, ${Math.max(0.04, Math.min(0.55, op))})`;
        ctx.fill();
      });
      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-70"
    />
  );
}
