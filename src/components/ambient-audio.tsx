"use client";

import { useState, useEffect, useRef } from "react";
import { Volume2, VolumeX, Music } from "lucide-react";

export default function AmbientAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);
  const gainNodeRef = useRef<GainNode | null>(null);

  const startSpaSound = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.08, ctx.currentTime);
      masterGain.connect(ctx.destination);
      gainNodeRef.current = masterGain;

      // Soft ambient harmonic frequencies (Hz): Warm C-major chord + spa shimmer
      const freqs = [130.81, 164.81, 196.0, 261.63, 329.63, 392.0];
      const oscs: OscillatorNode[] = [];

      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();

        osc.type = idx % 2 === 0 ? "sine" : "triangle";
        osc.frequency.setValueAtTime(f, ctx.currentTime);

        // LFO for slow ambient breathing wave
        const lfo = ctx.createOscillator();
        lfo.frequency.setValueAtTime(0.12 + idx * 0.05, ctx.currentTime);
        const lfoGain = ctx.createGain();
        lfoGain.gain.setValueAtTime(0.03, ctx.currentTime);

        lfo.connect(lfoGain);
        lfoGain.connect(oscGain.gain);
        lfo.start();

        oscGain.gain.setValueAtTime(0.05, ctx.currentTime);
        osc.connect(oscGain);
        oscGain.connect(masterGain);
        osc.start();

        oscs.push(osc);
      });

      oscillatorsRef.current = oscs;
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  const stopSpaSound = () => {
    if (gainNodeRef.current && audioCtxRef.current) {
      gainNodeRef.current.gain.linearRampToValueAtTime(0.001, audioCtxRef.current.currentTime + 0.5);
      setTimeout(() => {
        oscillatorsRef.current.forEach((o) => {
          try { o.stop(); } catch {}
        });
        audioCtxRef.current?.close();
        audioCtxRef.current = null;
        setIsPlaying(false);
      }, 500);
    } else {
      setIsPlaying(false);
    }
  };

  const toggle = () => {
    if (isPlaying) {
      stopSpaSound();
    } else {
      startSpaSound();
    }
  };

  useEffect(() => {
    const handleToggle = () => {
      if (isPlaying) stopSpaSound(); else startSpaSound();
    };
    const handleStart = () => {
      if (!isPlaying) startSpaSound();
    };
    const handleStop = () => {
      stopSpaSound();
    };

    window.addEventListener("dazz-toggle-spa-audio", handleToggle);
    window.addEventListener("dazz-start-spa-audio", handleStart);
    window.addEventListener("dazz-stop-spa-audio", handleStop);

    return () => {
      stopSpaSound();
      window.removeEventListener("dazz-toggle-spa-audio", handleToggle);
      window.removeEventListener("dazz-start-spa-audio", handleStart);
      window.removeEventListener("dazz-stop-spa-audio", handleStop);
    };
  }, [isPlaying]);

  return (
    <button
      type="button"
      onClick={toggle}
      title={isPlaying ? "Mute Spa Soundscape" : "Play Ambient Spa Ambiance"}
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.2em] transition-all duration-300 ${
        isPlaying
          ? "border-[#b8913f] bg-gradient-to-r from-[#b8913f] via-[#c5a059] to-[#9a7530] text-white shadow-xs"
          : "border-[#e6dccf] bg-white text-[#2c1f0e] hover:border-[#b8913f]"
      }`}
    >
      {isPlaying ? (
        <>
          <Volume2 size={13} className="text-white animate-pulse shrink-0" />
          <span>Spa Audio On</span>
        </>
      ) : (
        <>
          <Music size={13} className="text-[#b8913f] shrink-0" />
          <span>Spa Ambiance ♫</span>
        </>
      )}
    </button>
  );
}
