"use client";

import { useState, useRef, ReactNode, useCallback } from "react";
import { motion, useSpring, useTransform } from "framer-motion";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

export default function TiltCard({ children, className = "", maxTilt = 7 }: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  // Ultra-smooth spring physics for tilt
  const rotateX = useSpring(0, { stiffness: 220, damping: 24, mass: 0.6 });
  const rotateY = useSpring(0, { stiffness: 220, damping: 24, mass: 0.6 });
  const scale = useSpring(1, { stiffness: 300, damping: 28 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const cx = rect.width / 2;
    const cy = rect.height / 2;

    // Smooth eased tilt calculation
    const rawX = ((y - cy) / cy) * -maxTilt;
    const rawY = ((x - cx) / cx) * maxTilt;

    rotateX.set(rawX);
    rotateY.set(rawY);
    scale.set(1.018);

    setGlare({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.18,
    });
  }, [maxTilt, rotateX, rotateY, scale]);

  const handleMouseLeave = useCallback(() => {
    rotateX.set(0);
    rotateY.set(0);
    scale.set(1);
    setGlare((g) => ({ ...g, opacity: 0 }));
  }, [rotateX, rotateY, scale]);

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        scale,
        transformStyle: "preserve-3d",
        willChange: "transform",
      }}
      className={`relative ${className}`}
    >
      {children}

      {/* Premium Specular Glare Overlay */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] z-20 transition-opacity duration-[400ms] ease-out"
        style={{
          opacity: glare.opacity,
          background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,248,235,0.55) 0%, rgba(197,160,89,0.14) 42%, transparent 75%)`,
        }}
      />
    </motion.div>
  );
}
