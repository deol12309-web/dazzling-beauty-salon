"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface TimelineStep {
  step: string;
  title: string;
  description: string;
  icon: string;
  tag: string;
  accent: string;
}

const RITUAL_STEPS: TimelineStep[] = [
  {
    step: "01",
    title: "Herbal Infusion & Concierge Welcome",
    description: "Relax in our warm champagne ivory lounge with custom herbal botanical infusions and private consultation.",
    icon: "☕",
    tag: "Arrival Ritual",
    accent: "from-[#c5a059]/12 to-[#f7f3ed]",
  },
  {
    step: "02",
    title: "Clinical Skin & Hair Probe Diagnostic",
    description: "Our senior cosmetologists inspect skin moisture barrier & scalp texture using digital magnification probes.",
    icon: "🔍",
    tag: "3D Assessment",
    accent: "from-[#b76e79]/10 to-[#fdfbf7]",
  },
  {
    step: "03",
    title: "Sterile High-Tech Care Protocol",
    description: "Italian Carrara marble workstations, medical-grade vortex tips, and UV sanitization for absolute hygiene.",
    icon: "💎",
    tag: "Master Technique",
    accent: "from-[#c5a059]/10 to-[#fdfbf7]",
  },
  {
    step: "04",
    title: "Post-Ritual Glass Glow Reveal",
    description: "Receive your custom aftercare kit, digital treatment summary, and guaranteed mirror-shine glass glow reveal.",
    icon: "✨",
    tag: "Final Reveal",
    accent: "from-[#b76e79]/10 to-[#fdfbf7]",
  },
];

export default function SpaExperienceTimeline() {
  return (
    <div className="rounded-[2.5rem] border border-[#e6dccf]/80 bg-gradient-to-b from-[#fdfbf7] to-[#faf8f5] p-8 sm:p-12 shadow-[0_30px_80px_-20px_rgba(28,27,26,0.06)] backdrop-blur-2xl luxury-text-contain min-w-0 max-w-full">

      {/* Header */}
      <div className="max-w-2xl mx-auto mb-12 text-center space-y-3">
        <div className="badge-label text-[#c5a059] tracking-[0.32em]">The 4D Luxury Ritual</div>
        <h2 className="font-display section-headline text-[#1c1b1a] text-balance">
          Your Salon Experience, Step by Step
        </h2>
        <p className="text-sm text-[#363532]/70 leading-relaxed text-pretty max-w-lg mx-auto">
          Every appointment is a curated 4-step ritual delivering clinical precision wrapped in deep tranquility.
        </p>
      </div>

      {/* Steps Grid */}
      <div className="grid gap-5 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {RITUAL_STEPS.map((item, idx) => (
          <motion.div
            key={item.step}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className={`group rounded-[2rem] border border-[#e6dccf] bg-gradient-to-b ${item.accent} p-6 sm:p-7 shadow-2xs flex flex-col justify-between text-center luxury-text-contain min-w-0 transition-all duration-500 hover:border-[#c5a059]/45 hover:shadow-[0_20px_55px_-15px_rgba(197,160,89,0.12)] hover:-translate-y-1`}
          >
            <div>
              {/* Step number & tag row */}
              <div className="flex items-center justify-between mb-5">
                <span className="font-display text-2xl sm:text-3xl font-bold gradient-gold-text leading-none">
                  {item.step}
                </span>
                <span className="text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-[#363532]/55 bg-[#fdfbf7]/80 border border-[#e6dccf] rounded-full px-2.5 py-1">
                  {item.tag}
                </span>
              </div>

              {/* Emoji icon */}
              <div className="text-4xl mb-4 transition-transform duration-500 group-hover:scale-110">{item.icon}</div>

              {/* Title */}
              <h3 className="font-display text-[0.9rem] sm:text-[0.95rem] font-semibold text-[#1c1b1a] text-balance leading-snug">
                {item.title}
              </h3>

              {/* Description */}
              <p className="mt-2.5 text-[0.75rem] sm:text-[0.78rem] text-[#363532]/70 leading-[1.7] text-pretty">
                {item.description}
              </p>
            </div>

            {/* Footer tag */}
            <div className="mt-5 pt-3.5 border-t border-[#e6dccf]/60 flex items-center justify-center gap-1.5 text-[0.65rem] font-semibold text-[#c5a059] uppercase tracking-[0.2em]">
              <Sparkles size={11} className="shrink-0" />
              <span>Signature Protocol</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
