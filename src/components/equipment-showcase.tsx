"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import Modal from "@/components/modal";

interface EquipmentItem {
  id: string;
  name: string;
  category: string;
  description: string;
  icon: string;
  accent: string;
  highlights: string[];
}

const EQUIPMENT_ITEMS: EquipmentItem[] = [
  {
    id: "eq1",
    name: "Hydro-Vortex Skincare Probe",
    category: "Facial Aesthetics",
    description: "Medical-grade hydro-peel applicator with spiral vortex tips for deep pore cleansing and serum delivery without skin irritation.",
    icon: "💧",
    accent: "from-[#c5a059]/10 via-[#fdfbf7] to-[#fdfbf7]",
    highlights: ["Pain-free extraction", "Deep hydration infusion", "Instant clinical radiance"],
  },
  {
    id: "eq2",
    name: "Airbrush Oxygen Compressor",
    category: "Couture Makeup",
    description: "Ultra-quiet micro-compressor operating at precise 15 PSI for weightless, photogenic airbrush foundation application.",
    icon: "🌬️",
    accent: "from-[#b76e79]/10 via-[#fdfbf7] to-[#fdfbf7]",
    highlights: ["Featherlight coverage", "16-hour sweat resistant", "Camera-ready HD finish"],
  },
  {
    id: "eq3",
    name: "Far-Infrared Keratin Processor",
    category: "Hair Transformation",
    description: "Controlled thermal infrared hood that accelerates protein bonding in hair smoothing treatments while locking in moisture.",
    icon: "💎",
    accent: "from-[#c5a059]/10 via-[#fdfbf7] to-[#fdfbf7]",
    highlights: ["Zero heat damage", "Accelerated processing", "Maximum silken shine"],
  },
  {
    id: "eq4",
    name: "Sterile UV LED Sanitizer Vault",
    category: "Salon Hygiene",
    description: "Hospital-grade UV-C germicidal sterilization cabinet ensuring 99.9% sterile isolation for all reusable beauty tools.",
    icon: "🛡️",
    accent: "from-[#b76e79]/10 via-[#fdfbf7] to-[#fdfbf7]",
    highlights: ["UV-C 254nm sterilization", "Zero chemical residue", "Maximum safety standard"],
  },
];

export default function EquipmentShowcase() {
  const [selectedEquipment, setSelectedEquipment] = useState<EquipmentItem | null>(null);

  return (
    <div>
      <div className="grid gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4 min-w-0 max-w-full">
        {EQUIPMENT_ITEMS.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => setSelectedEquipment(item)}
            className={`group cursor-pointer rounded-[2rem] border border-[#e6dccf]/80 bg-gradient-to-b ${item.accent} p-6 sm:p-7 shadow-2xs transition-all duration-500 hover:border-[#c5a059]/48 hover:shadow-[0_24px_64px_-16px_rgba(197,160,89,0.14)] hover:-translate-y-1.5 luxury-text-contain min-w-0 max-w-full overflow-hidden flex flex-col justify-between`}
          >
            <div className="flex flex-col items-center text-center min-w-0 max-w-full">
              {/* Icon */}
              <div className="flex h-14 w-14 items-center justify-center rounded-[1.4rem] border border-[#e6dccf] bg-white shadow-xs text-3xl transition-transform duration-500 group-hover:scale-108 mb-4">
                {item.icon}
              </div>

              {/* Category badge */}
              <div className="text-[0.6rem] font-semibold uppercase tracking-[0.28em] text-[#c5a059] mb-2.5 block max-w-full truncate">
                {item.category}
              </div>

              {/* Name */}
              <h3 className="font-display text-[0.92rem] sm:text-[0.98rem] font-semibold text-[#1c1b1a] leading-snug break-words text-balance max-w-full">
                {item.name}
              </h3>

              {/* Description */}
              <p className="mt-2.5 text-[0.74rem] sm:text-[0.78rem] text-[#363532]/70 line-clamp-3 leading-[1.7] break-words text-pretty max-w-full">
                {item.description}
              </p>
            </div>

            {/* Footer CTA */}
            <div className="mt-5 flex items-center justify-center gap-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[#1c1b1a] group-hover:text-[#c5a059] pt-4 border-t border-[#e6dccf]/55 transition-colors duration-300">
              <span>View Details</span>
              <ArrowRight size={13} className="shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Detail Modal */}
      <Modal
        isOpen={!!selectedEquipment}
        onClose={() => setSelectedEquipment(null)}
        title={selectedEquipment?.name}
        size="md"
      >
        {selectedEquipment && (
          <div className="space-y-6 luxury-text-contain min-w-0 max-w-full p-1">
            {/* Category & Icon */}
            <div className="flex flex-col items-center text-center gap-3">
              <div className="w-16 h-16 rounded-[1.5rem] border border-[#e6dccf] bg-gradient-to-b from-[#fdfbf7] to-white flex items-center justify-center text-4xl shadow-xs">
                {selectedEquipment.icon}
              </div>
              <div className="text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-[#c5a059]">
                {selectedEquipment.category}
              </div>
            </div>

            <p className="text-[0.85rem] sm:text-[0.9rem] leading-[1.8] text-[#363532]/82 break-words text-pretty">
              {selectedEquipment.description}
            </p>

            <div>
              <h4 className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-[#1c1b1a] mb-3.5">
                Key Performance Highlights
              </h4>
              <div className="space-y-2.5">
                {selectedEquipment.highlights.map((h) => (
                  <div
                    key={h}
                    className="flex items-center gap-2.5 rounded-[1.2rem] border border-[#e6dccf] bg-gradient-to-r from-[#fdfbf7] to-white p-3.5 text-[0.78rem] text-[#1c1b1a] shadow-2xs min-w-0 max-w-full"
                  >
                    <Sparkles size={13} className="text-[#c5a059] shrink-0" />
                    <span className="break-words">{h}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => setSelectedEquipment(null)}
              className="btn-luxury w-full rounded-full border border-[#b8913f] bg-gradient-to-r from-[#b8913f] via-[#c5a059] to-[#9a7530] py-3.5 text-[0.72rem] font-extrabold uppercase tracking-[0.28em] text-white transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer"
            >
              Close
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
}
