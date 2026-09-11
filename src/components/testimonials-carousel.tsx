"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote, ShieldCheck } from "lucide-react";

interface Testimonial {
  id: string;
  name: string;
  location: string;
  service: string;
  rating: number;
  comment: string;
  initials: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Gurpreet Kaur",
    location: "Samana, Punjab",
    service: "Bridal Makeup & Keratin",
    rating: 5,
    initials: "GK",
    comment:
      "The bridal makeup and hair smoothing experience at Dazzling Beauty Salon was world-class. The high-tech tools and sterile care made me feel like I was in a 5-star hotel spa in Delhi. Absolutely breathtaking results.",
  },
  {
    id: "t2",
    name: "Harleen Deol",
    location: "Patiala, Punjab",
    service: "Hydra-Facial & Radiance",
    rating: 5,
    initials: "HD",
    comment:
      "Clinical skin probe treatment gave my skin an instant glass glow. Verified pricing and fast OTP booking mean zero waiting time. My skin has never felt this luminous before — best salon in all of Punjab!",
  },
  {
    id: "t3",
    name: "Simranjeet Verma",
    location: "Samana, Punjab",
    service: "Luxury Hair Smoothing",
    rating: 5,
    initials: "SV",
    comment:
      "Far-infrared processing locked in silken shine without any harsh heat. The team was incredibly professional and the salon environment is like nothing I've seen in this region. Will absolutely recommend!",
  },
];

export default function TestimonialsCarousel() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const prev = () => {
    setDirection(-1);
    setIndex((i) => (i === 0 ? TESTIMONIALS.length - 1 : i - 1));
  };
  const next = () => {
    setDirection(1);
    setIndex((i) => (i === TESTIMONIALS.length - 1 ? 0 : i + 1));
  };

  const t = TESTIMONIALS[index];

  return (
    <div className="rounded-[2.5rem] border border-[#e6dccf]/80 bg-gradient-to-b from-[#fdfbf7] via-[#faf8f5] to-[#f7f3ed] p-8 sm:p-12 shadow-[0_30px_80px_-20px_rgba(28,27,26,0.06)] backdrop-blur-2xl luxury-text-contain min-w-0 max-w-full">

      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-10">
        <div className="badge-label text-[#c5a059] tracking-[0.32em] mb-3">Verified Client Reviews</div>
        <div className="flex items-center gap-1 text-[#c5a059] mb-2">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={15} className="fill-[#c5a059] text-[#c5a059]" />
          ))}
        </div>
        <span className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[#1c1b1a]">
          4.9 / 5.0 · 100% Verified Bookings
        </span>
      </div>

      {/* Testimonial Slide */}
      <div className="relative max-w-3xl mx-auto min-h-[220px] flex items-center justify-center">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={t.id}
            custom={direction}
            initial={{ opacity: 0, x: direction * 32, scale: 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: direction * -28, scale: 0.97 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center text-center px-3 sm:px-10 space-y-5 w-full"
          >
            {/* Large Quote Icon */}
            <Quote size={32} className="text-[#c5a059]/30 mx-auto" />

            {/* Quote text */}
            <p className="font-display text-base sm:text-lg text-[#1c1b1a] leading-[1.75] text-pretty font-medium max-w-2xl mx-auto">
              &ldquo;{t.comment}&rdquo;
            </p>

            {/* Author */}
            <div className="flex flex-col items-center gap-2 pt-2">
              {/* Avatar initial */}
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#c5a059]/20 to-[#b76e79]/20 border border-[#c5a059]/30 flex items-center justify-center font-semibold text-[#1c1b1a] text-sm">
                {t.initials}
              </div>
              <div>
                <div className="font-semibold text-sm text-[#1c1b1a]">{t.name}</div>
                <div className="text-[0.68rem] text-[#363532]/65 flex flex-wrap items-center justify-center gap-1.5 mt-0.5">
                  <span>{t.location}</span>
                  <span className="text-[#c5a059]/50">·</span>
                  <span className="text-[#c5a059] font-medium">{t.service}</span>
                  <span className="text-[#c5a059]/50">·</span>
                  <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                    <ShieldCheck size={12} />
                    Verified Booking
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Carousel Controls */}
      <div className="flex items-center justify-center gap-5 mt-8">
        <button
          onClick={prev}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e6dccf] bg-white text-[#2c1f0e] transition-all duration-300 hover:bg-[#b8913f] hover:text-white hover:border-[#b8913f] shadow-xs"
          aria-label="Previous review"
        >
          <ChevronLeft size={17} />
        </button>

        <div className="flex gap-2 items-center">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => { setDirection(i > index ? 1 : -1); setIndex(i); }}
              className={`rounded-full transition-all duration-400 ${
                i === index
                  ? "w-7 h-2 bg-gradient-to-r from-[#b8913f] to-[#c5a059]"
                  : "w-2 h-2 bg-[#e6dccf] hover:bg-[#b8913f]/40"
              }`}
              aria-label={`Go to review ${i + 1}`}
            />
          ))}
        </div>

        <button
          onClick={next}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e6dccf] bg-white text-[#2c1f0e] transition-all duration-300 hover:bg-[#b8913f] hover:text-white hover:border-[#b8913f] shadow-xs"
          aria-label="Next review"
        >
          <ChevronRight size={17} />
        </button>
      </div>
    </div>
  );
}
