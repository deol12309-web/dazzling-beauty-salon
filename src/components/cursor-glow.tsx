"use client";

import { useEffect, useState } from "react";

export default function CursorGlow() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      setPosition({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 hidden overflow-hidden md:block">
      <div
        className="absolute h-64 w-64 rounded-full bg-[radial-gradient(circle,_rgba(212,175,55,0.2),_transparent_70%)] blur-3xl"
        style={{ transform: `translate(${position.x - 128}px, ${position.y - 128}px)` }}
      />
    </div>
  );
}
