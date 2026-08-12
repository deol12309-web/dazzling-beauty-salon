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
      {/* Grid */}
      <div className="grid gap-6.5 md:grid-cols-2 xl:grid-cols-3">
        {GALLERY_ITEMS.map((item, index) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => openLightbox(index)}
            className="group cursor-pointer rounded-[2rem] border border-[#e7d8c7]/80 bg-white/85 p-5.5 shadow-[0_20px_50px_-10px_rgba(17,17,17,0.05)] transition duration-300 hover:border-[#b76e79]/60 hover:shadow-[0_30px_70px_-10px_rgba(17,17,17,0.12)] luxury-text-contain"
          >
            <div className={`h-52 rounded-[1.4rem] bg-gradient-to-br ${item.accent} p-5 relative overflow-hidden shadow-inner`}>
              <div className="flex h-full items-end justify-between rounded-[1.15rem] border border-white/70 bg-white/45 p-4.5 backdrop-blur-md transition duration-300 group-hover:bg-white/65 min-w-0">
                <div className="min-w-0 luxury-text-contain">
                  <div className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-[#b76e79]">
                    {item.category}
                  </div>
                  <div className="mt-1 font-display text-xl text-[#111111] leading-snug truncate">{item.title}</div>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/80 bg-white/90 text-[#111111] transition duration-300 group-hover:scale-110 shrink-0 shadow-xs">
                  <Sparkles size={16} className="text-[#b76e79]" />
                </div>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between pt-1">
              <span className="text-[0.68rem] uppercase tracking-[0.25em] text-[#b76e79] font-semibold">View Equipment Details</span>
              <span className="text-[0.68rem] text-[#111111]/45 uppercase tracking-wider">Click to expand</span>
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
            className="lightbox-overlay p-4"
            onClick={closeLightbox}
          >
            <div
              className="relative max-w-3xl w-full rounded-[2.75rem] border border-white/50 bg-[#faf9f6] p-6 shadow-2xl md:p-10 luxury-text-contain"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={closeLightbox}
                className="absolute top-6 right-6 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#e7d8c7] bg-white text-[#111111] transition hover:bg-[#111111] hover:text-white shadow-sm"
                aria-label="Close lightbox"
              >
                <X size={18} />
              </button>

              {/* Prev / Next controls */}
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#e7d8c7] bg-white/90 text-[#111111] shadow-md transition hover:bg-[#111111] hover:text-white"
                aria-label="Previous image"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#e7d8c7] bg-white/90 text-[#111111] shadow-md transition hover:bg-[#111111] hover:text-white"
                aria-label="Next image"
              >
                <ChevronRight size={20} />
              </button>

              {/* Lightbox Content */}
              {(() => {
                const currentItem = GALLERY_ITEMS[selectedIndex];
                if (!currentItem) return null;
                return (
                  <div className="space-y-6 px-4 py-2 sm:px-8">
                    <div className={`h-64 rounded-[2rem] bg-gradient-to-br ${currentItem.accent} p-6 flex items-center justify-center shadow-inner`}>
                      <div className="rounded-[1.5rem] border border-white/80 bg-white/70 p-6 text-center backdrop-blur-md max-w-md shadow-sm min-w-0">
                        <span className="text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-[#b76e79]">
                          {currentItem.category}
                        </span>
                        <h3 className="mt-2 font-display text-2xl text-[#111111]">{currentItem.title}</h3>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-[0.3em] text-[#b76e79]">Description</h4>
                      <p className="mt-2 text-base text-[#1a1a1a]/85 leading-relaxed">{currentItem.description}</p>
                    </div>

                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-[0.3em] text-[#b76e79]">Specifications</h4>
                      <div className="mt-3 flex flex-wrap gap-2.5">
                        {currentItem.specs.map((spec) => (
                          <span
                            key={spec}
                            className="rounded-full border border-[#e7d8c7] bg-white px-3.5 py-1.5 text-xs font-medium text-[#111111] shadow-2xs"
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

