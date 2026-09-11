"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  description: string;
  accent: string;
  specs: string[];
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Couture Metallic Palette",
    category: "Professional Cosmetics",
    description: "Finely milled champagne gold and rose pigments designed for long-wear bridal artistry.",
    accent: "from-[#d4af37]/80 to-[#f7d6dc]/40",
    specs: ["Champagne Gold Finish", "Ultrafine Mineral Pigments", "Studio Grade"],
  },
  {
    id: "g2",
    title: "Rose Gold Precision Shears",
    category: "Salon Equipment",
    description: "Japanese stainless steel styling scissors with rose gold titanium coating for silk-smooth cuts.",
    accent: "from-[#b76e79]/70 to-[#fff8f2]/30",
    specs: ["Convex Edge Blade", "Titanium Coated", "Ergonomic Grip"],
  },
  {
    id: "g3",
    title: "Hydra-Infusion Machine",
    category: "Skin Tech",
    description: "Clinical hydradermabrasion probe with vortex extraction and deep-serum infusion capability.",
    accent: "from-[#dadada]/80 to-[#f7d6dc]/40",
    specs: ["Vacuum Vortex Tech", "Dual Serum Channels", "Clinical Hygiene"],
  },
  {
    id: "g4",
    title: "Botanical Elixir Dropper",
    category: "Luxury Skincare",
    description: "Concentrated hyaluronic acid serum bottled in frosted amber glass with gold dropper collar.",
    accent: "from-[#efd9ce]/90 to-[#faf9f6]/40",
    specs: ["Pure Micro-Moisture", "Gold Accent Collar", "Sterile Packaging"],
  },
  {
    id: "g5",
    title: "Silk Satin Cape & Linen",
    category: "Salon Comfort",
    description: "Breathable mulberry silk-touch drapery providing client comfort during extended bridal sessions.",
    accent: "from-[#f7d6dc]/80 to-[#fff8f2]/50",
    specs: ["100% Breathable Weave", "Hypoallergenic", "Quiet Luxury Texture"],
  },
  {
    id: "g6",
    title: "Carrara Marble Vanity Desk",
    category: "Salon Interior",
    description: "Sculptural Italian white marble workstation with soft warm halo backlight and brass accents.",
    accent: "from-[#111111]/80 to-[#d4af37]/40",
    specs: ["Italian White Marble", "Integrated Halo Light", "Custom Brass Trim"],
  },
];

export default function GalleryLightbox() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => setSelectedIndex(index);
  const closeLightbox = () => setSelectedIndex(null);

  const prevImage = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((prev) => (prev! === 0 ? GALLERY_ITEMS.length - 1 : prev! - 1));
  };

  const nextImage = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((prev) => (prev! === GALLERY_ITEMS.length - 1 ? 0 : prev! + 1));
  };

  return (
    <div>
      {/* Grid with generous spacing and containment */}
      <div className="grid gap-6 sm:gap-8 md:grid-cols-2 xl:grid-cols-3 min-w-0 max-w-full">
        {GALLERY_ITEMS.map((item, index) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => openLightbox(index)}
            className="group cursor-pointer rounded-[2.25rem] border border-[#e6dccf]/80 bg-[#fdfbf7] p-6 sm:p-7 shadow-[0_20px_50px_-10px_rgba(28,27,26,0.04)] transition-all duration-500 hover:border-[#c5a059]/50 hover:shadow-[0_30px_80px_-15px_rgba(197,160,89,0.12)] hover:-translate-y-1 luxury-text-contain min-w-0 max-w-full overflow-hidden flex flex-col justify-between"
          >
            <div className={`h-56 rounded-[1.6rem] bg-gradient-to-br ${item.accent} p-5 relative overflow-hidden shadow-inner flex items-center justify-center`}>
              <div className="flex w-full flex-col items-center text-center justify-center rounded-[1.25rem] border border-white/80 bg-white/70 p-5 backdrop-blur-md transition duration-500 group-hover:bg-white/85 min-w-0 max-w-full">
                <span className="text-[0.62rem] sm:text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-[#c5a059] block max-w-full truncate">
                  {item.category}
                </span>
                <h3 className="mt-1.5 font-display text-lg sm:text-xl font-medium text-[#1c1b1a] leading-snug break-words text-balance max-w-full">
                  {item.title}
                </h3>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between pt-2 border-t border-[#e6dccf]/50">
              <span className="text-[0.68rem] sm:text-[0.72rem] uppercase tracking-[0.25em] text-[#c5a059] font-semibold truncate pr-2">
                View Equipment Details
              </span>
              <span className="text-[0.65rem] sm:text-[0.68rem] text-[#363532]/50 uppercase tracking-widest shrink-0">
                Expand
              </span>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lightbox-overlay p-4 sm:p-6"
            onClick={closeLightbox}
          >
            <div
              className="relative max-w-3xl w-full rounded-[2.5rem] border border-white/60 bg-[#faf8f5] p-6 sm:p-9 shadow-2xl luxury-text-contain min-w-0 max-w-full overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={closeLightbox}
                className="absolute top-5 right-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#e6dccf] bg-white text-[#2c1f0e] transition hover:bg-[#b8913f] hover:text-white shadow-sm"
                aria-label="Close lightbox"
              >
                <X size={18} />
              </button>

              {/* Prev / Next controls */}
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#e6dccf] bg-white/95 text-[#2c1f0e] shadow-md transition hover:bg-[#b8913f] hover:text-white"
                aria-label="Previous image"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#e6dccf] bg-white/95 text-[#2c1f0e] shadow-md transition hover:bg-[#b8913f] hover:text-white"
                aria-label="Next image"
              >
                <ChevronRight size={20} />
              </button>

              {/* Lightbox Content */}
              {(() => {
                const currentItem = GALLERY_ITEMS[selectedIndex];
                if (!currentItem) return null;
                return (
                  <div className="space-y-6 px-3 py-2 sm:px-6 min-w-0 max-w-full">
                    <div className={`h-64 rounded-[2rem] bg-gradient-to-br ${currentItem.accent} p-6 flex items-center justify-center shadow-inner`}>
                      <div className="rounded-[1.5rem] border border-white/80 bg-white/80 p-6 text-center backdrop-blur-md max-w-md shadow-sm min-w-0 max-w-full">
                        <span className="text-[0.62rem] sm:text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-[#c5a059] block truncate">
                          {currentItem.category}
                        </span>
                        <h3 className="mt-2 font-display text-xl sm:text-2xl font-medium text-[#1c1b1a] break-words text-balance">
                          {currentItem.title}
                        </h3>
                      </div>
                    </div>

                    <div className="text-center sm:text-left">
                      <h4 className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c5a059]">Description</h4>
                      <p className="mt-2 text-sm sm:text-base text-[#363532]/85 leading-relaxed break-words text-pretty">
                        {currentItem.description}
                      </p>
                    </div>

                    <div className="text-center sm:text-left">
                      <h4 className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c5a059]">Specifications</h4>
                      <div className="mt-3 flex flex-wrap gap-2.5 justify-center sm:justify-start max-w-full">
                        {currentItem.specs.map((spec) => (
                          <span
                            key={spec}
                            className="rounded-full border border-[#e6dccf] bg-white px-4 py-1.5 text-xs font-medium text-[#1c1b1a] shadow-2xs truncate max-w-full"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

