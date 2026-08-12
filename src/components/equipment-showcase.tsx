"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Info } from "lucide-react";
import Modal from "@/components/modal";

interface EquipmentItem {
  id: string;
  name: string;
  category: string;
  description: string;
  iconAccent: string;
  highlights: string[];
}

const EQUIPMENT_ITEMS: EquipmentItem[] = [
  {
    id: "eq1",
    name: "Hydro-Vortex Skincare Probe",
    category: "Facial Aesthetics",
    description: "Medical-grade hydro-peel applicator with spiral vortex tips for deep pore cleansing and serum delivery without skin irritation.",
    iconAccent: "from-[#d4af37]/30 to-[#b76e79]/30",
    highlights: ["Pain-free extraction", "Deep hydration infusion", "Instant clinical radiance"],
  },
  {
    id: "eq2",
    name: "Airbrush Oxygen Compressor",
    category: "Couture Makeup",
    description: "Ultra-quiet micro-compressor operating at precise 15 PSI for weightless, photogenic airbrush foundation application.",
    iconAccent: "from-[#b76e79]/30 to-[#faf9f6]/40",
    highlights: ["Featherlight coverage", "16-hour sweat resistant", "Camera-ready HD finish"],
  },
  {
    id: "eq3",
    name: "Far-Infrared Keratin Processor",
    category: "Hair Transformation",
    description: "Controlled thermal infrared hood that accelerates protein bonding in hair smoothing treatments while locking in moisture.",
    iconAccent: "from-[#111111]/20 to-[#d4af37]/30",
    highlights: ["Zero heat damage", "Accelerated processing time", "Maximum silken shine"],
  },
  {
    id: "eq4",
    name: "Sterile UV LED Sanitizer Vault",
    category: "Salon Hygiene",
    description: "Hospital-grade UV-C germicidal sterilization cabinet ensuring 99.9% sterile isolation for all reusable beauty tools.",
    iconAccent: "from-[#dadada]/40 to-[#b76e79]/30",
    highlights: ["UV-C 254nm sterilization", "Zero chemical residue", "Maximum safety standard"],
  },
];

export default function EquipmentShowcase() {
  const [selectedEquipment, setSelectedEquipment] = useState<EquipmentItem | null>(null);

  return (
    <div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {EQUIPMENT_ITEMS.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => setSelectedEquipment(item)}
            className="group cursor-pointer rounded-[2.25rem] border border-[#e7d8c7]/80 bg-white/80 p-6.5 shadow-[0_20px_50px_-10px_rgba(17,17,17,0.05)] backdrop-blur-2xl transition duration-300 hover:border-[#d4af37]/60 hover:shadow-[0_30px_70px_-10px_rgba(17,17,17,0.12)] luxury-text-contain"
          >
            <div className={`flex h-14 w-14 items-center justify-center rounded-[1.35rem] bg-gradient-to-br ${item.iconAccent} text-[#111111] transition duration-300 group-hover:scale-105 border border-white/60 shadow-sm`}>
              <Sparkles size={22} className="text-[#b76e79]" />
            </div>

            <div className="mt-6 text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-[#b76e79]">
              {item.category}
            </div>

            <h3 className="mt-2.5 font-display text-xl text-[#111111] leading-snug">{item.name}</h3>

            <p className="mt-2.5 text-xs text-[#1a1a1a]/75 line-clamp-2 leading-relaxed">
              {item.description}
            </p>

            <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-[#111111]/80 group-hover:text-[#b76e79] pt-2 border-t border-[#e7d8c7]/40 transition">
              <Info size={14} className="shrink-0" />
              <span>Learn Details</span>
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
          <div className="space-y-6 luxury-text-contain">
            <div className="text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-[#b76e79]">
              {selectedEquipment.category}
            </div>

            <p className="text-base leading-relaxed text-[#1a1a1a]/85">
              {selectedEquipment.description}
            </p>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.3em] text-[#111111] mb-3.5">
                Key Performance Highlights
              </h4>
              <div className="space-y-2.5">
                {selectedEquipment.highlights.map((h) => (
                  <div key={h} className="flex items-center gap-2.5 rounded-[1.2rem] border border-[#e7d8c7]/90 bg-[#fffaf4] p-3.5 text-sm text-[#111111]">
                    <Sparkles size={14} className="text-[#d4af37] shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => setSelectedEquipment(null)}
              className="w-full rounded-full border border-[#111111] bg-[#111111] py-3.5 text-xs font-semibold uppercase tracking-[0.25em] text-[#faf9f6] transition hover:bg-[#282828] shadow-md"
            >
              Close
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
}

