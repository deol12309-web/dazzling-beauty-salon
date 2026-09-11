"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Check, Clock, Star, Calendar } from "lucide-react";
import { useRouter } from "next/navigation";
import type { Service } from "@/lib/pricing";
import Modal from "@/components/modal";
import TiltCard from "@/components/tilt-card";
import { useVideoWatchdog } from "@/hooks/use-video-watchdog";

interface ServiceCardProps {
  service: Service;
  index: number;
}

function formatPrice(price: number) {
  return `₹${price.toLocaleString("en-IN")}`;
}

export default function ServiceCard({ service, index }: ServiceCardProps) {
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPackageId, setSelectedPackageId] = useState<string>("premium");
  const cardRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const selectedPkg =
    service.packages.find((p) => p.id === selectedPackageId) || service.packages[0];

  const videoRef = useRef<HTMLVideoElement>(null);
  const modalVideoRef = useRef<HTMLVideoElement>(null);
  useVideoWatchdog(videoRef);
  useVideoWatchdog(modalVideoRef, [modalOpen]);

  // Track mouse for cursor glow effect
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!cardRef.current || !glowRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    glowRef.current.style.background = `radial-gradient(circle 200px at ${x}% ${y}%, rgba(197,160,89,0.12) 0%, transparent 70%)`;
  };

  const handleBookNow = (pkgId: string) => {
    router.push(`/booking?service=${service.id}&package=${pkgId}`);
  };

  return (
    <>
      <TiltCard className="h-full">
        <motion.article
          ref={cardRef}
          initial={{ opacity: 0, y: 36, scale: 0.96, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.10 }}
          transition={{ duration: 0.75, delay: index * 0.09, ease: [0.16, 1, 0.3, 1] }}
          onMouseMove={handleMouseMove}
          className="service-card group relative rounded-[2.25rem] border border-[#c5a059]/30 bg-white luxury-text-contain min-w-0 max-w-full overflow-hidden flex flex-col h-full cursor-pointer select-none shadow-[0_15px_45px_rgba(74,53,32,0.08)]"
          onClick={() =>
            router.push(`/booking?service=${service.id}&package=premium`)
          }
        >
          {/* Cursor-tracking glow layer */}
          <div
            ref={glowRef}
            className="absolute inset-0 pointer-events-none z-[1] opacity-0 group-hover:opacity-100 transition-opacity duration-400 rounded-[2.25rem]"
            style={{ background: "radial-gradient(circle 200px at 50% 50%, rgba(184,145,63,0.12) 0%, transparent 70%)" }}
          />

          {/* Shimmer sweep overlay */}
          <div className="absolute inset-0 z-[2] pointer-events-none overflow-hidden rounded-[2.25rem]">
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-[0.9s] ease-out"
              style={{ background: "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.12) 50%, transparent 70%)" }}
            />
          </div>

          {/* ── Video Layer ── */}
          {service.videoUrl ? (
            <div className="relative w-full overflow-hidden bg-[#faf5ee]" style={{ aspectRatio: "3/4" }}>
              <div className="absolute inset-0" style={{ willChange: "transform" }}>
                <div className="w-full h-full group-hover:scale-[1.07] transition-transform duration-700 ease-out">
                  <video
                    ref={videoRef}
                    src={service.videoUrl}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    controls={false}
                    style={{
                      transform: "translate3d(0,0,0)",
                      backfaceVisibility: "hidden",
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </div>
              </div>

              {/* Gradient overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1c150c]/90 via-[#1c150c]/35 to-transparent z-10 pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-b from-[#1c150c]/40 via-transparent to-transparent z-10 pointer-events-none" />

              {/* Gold edge glow on hover */}
              <div className="absolute inset-0 z-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ boxShadow: "inset 0 0 60px rgba(184,145,63,0.10)" }} />

              {/* Top-left price badge */}
              <div className="absolute top-4 left-4 z-20">
                <motion.span
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.09 + 0.3, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#c5a059]/60 bg-white/90 backdrop-blur-xl px-3 py-1 text-[0.58rem] font-extrabold uppercase tracking-[0.22em] text-[#9a7530] shadow-[0_4px_16px_rgba(74,53,32,0.12)]"
                >
                  <Sparkles size={9} className="text-[#b8913f]" />
                  From {formatPrice(service.packages[0]?.price ?? 0)}
                </motion.span>
              </div>

              {/* Top-right duration badge */}
              <div className="absolute top-4 right-4 z-20">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/85 backdrop-blur-xl px-2.5 py-1 text-[0.56rem] font-semibold text-[#2c1f0e] border border-[#c5a059]/30 shadow-xs">
                  <Clock size={9} className="text-[#b8913f]" />
                  {service.duration}
                </span>
              </div>

              {/* Bottom content overlay */}
              <div className="absolute bottom-0 left-0 right-0 z-20 p-5">
                <h3 className="font-display text-[1.22rem] sm:text-[1.32rem] text-white font-bold leading-tight mb-1.5 drop-shadow-md tracking-tight">
                  {service.name}
                </h3>
                <p className="text-[0.72rem] text-white/85 leading-relaxed line-clamp-2 mb-3.5">
                  {service.description}
                </p>

                {/* Package price pills */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {service.packages.map((pkg) => (
                    <span
                      key={pkg.id}
                      className="inline-flex items-center rounded-full border border-[#c5a059]/40 bg-white/90 backdrop-blur-sm px-2.5 py-0.5 text-[0.58rem] font-semibold tracking-wide text-[#9a7530]"
                    >
                      {pkg.name}: {formatPrice(pkg.price)}
                    </span>
                  ))}
                </div>

                {/* CTA row */}
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-white/70">
                    Tap to book
                  </span>
                  <motion.div
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.94 }}
                    className="relative flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#b8913f] via-[#c5a059] to-[#9a7530] px-4 py-2 text-[0.62rem] font-extrabold uppercase tracking-[0.18em] text-white shadow-[0_4px_24px_rgba(184,145,63,0.45)] group-hover:shadow-[0_6px_36px_rgba(184,145,63,0.65)] transition-all duration-300"
                  >
                    <Calendar size={11} />
                    <span>Book Now</span>
                  </motion.div>
                </div>
              </div>
            </div>
          ) : (
            /* No-video fallback */
            <div className="flex flex-col items-center text-center p-7 flex-1 bg-gradient-to-b from-[#fdf9f4] to-[#faf5ee]">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#c5a059]/15 text-[#b8913f] border border-[#c5a059]/30 shadow-xs">
                <Sparkles size={20} />
              </div>
              <h3 className="mt-3 font-display text-lg text-[#2c1f0e] font-bold tracking-tight">{service.name}</h3>
              <p className="mt-2 text-xs text-[#4a3520]/75 leading-relaxed line-clamp-3">{service.description}</p>
              <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                {service.packages.map((pkg) => (
                  <span
                    key={pkg.id}
                    className="rounded-full border border-[#c5a059]/35 bg-[#c5a059]/10 px-3 py-0.5 text-[0.60rem] font-semibold text-[#9a7530]"
                  >
                    {pkg.name}: {formatPrice(pkg.price)}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* ── Footer: "View Packages" ── */}
          <div
            role="button"
            tabIndex={0}
            onClick={(e) => {
              e.stopPropagation();
              setModalOpen(true);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") { e.stopPropagation(); setModalOpen(true); }
            }}
            className="relative z-20 px-5 py-3.5 border-t border-[#c5a059]/20 flex items-center justify-between gap-2 bg-[#faf5ee] cursor-pointer group/footer hover:bg-[#f5ede0] transition-all duration-300"
          >
            <span className="text-[0.62rem] font-bold uppercase tracking-[0.20em] text-[#b8913f] group-hover/footer:text-[#9a7530] transition-colors duration-300">
              View Packages &amp; Details
            </span>
            <Star size={11} className="text-[#b8913f] group-hover/footer:text-[#9a7530] transition-colors duration-300 shrink-0" />
          </div>
        </motion.article>
      </TiltCard>

      {/* ── Service Details Modal ── */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={service.name} size="lg">
        <div className="space-y-5 luxury-text-contain min-w-0 max-w-full p-1 sm:p-2 text-[#2c1f0e]">
          {service.videoUrl && (
            <div className="relative w-full aspect-[16/9] rounded-[1.6rem] overflow-hidden shadow-xl border border-[#c5a059]/30 bg-[#faf5ee]">
              <video
                ref={modalVideoRef}
                src={service.videoUrl}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                controls={false}
                style={{
                  transform: "translate3d(0,0,0)",
                  backfaceVisibility: "hidden",
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </div>
          )}

          <p className="text-sm sm:text-[0.93rem] leading-relaxed text-[#4a3520]/85 break-words text-pretty">
            {service.longDescription}
          </p>

          <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.28em] text-[#b8913f]">
            <Clock size={14} className="shrink-0 text-[#b8913f]" />
            <span className="truncate">Duration: {service.duration}</span>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-[#4a3520]/70 mb-3.5">
              Choose Your Package Tier
            </h4>
            <div className="grid gap-3 grid-cols-1 sm:grid-cols-3 min-w-0">
              {service.packages.map((pkg) => {
                const isSelected = selectedPackageId === pkg.id;
                return (
                  <motion.button
                    key={pkg.id}
                    type="button"
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setSelectedPackageId(pkg.id)}
                    className={`package-tier rounded-[1.4rem] border p-4 text-center flex flex-col items-center gap-2 min-w-0 max-w-full overflow-hidden cursor-pointer transition-all duration-300 ${
                      isSelected
                        ? "active border-[#b8913f] bg-gradient-to-b from-[#c5a059]/20 to-transparent shadow-[0_4px_20px_rgba(184,145,63,0.15)]"
                        : "border-[#c5a059]/25 bg-[#faf5ee] hover:border-[#b8913f]"
                    }`}
                  >
                    <div className="flex items-center justify-center gap-1.5 min-w-0 w-full">
                      <span className="text-[0.60rem] font-bold uppercase tracking-[0.25em] text-[#b8913f] truncate">
                        {pkg.name}
                      </span>
                      {isSelected && <Check size={12} className="text-[#b8913f] shrink-0" />}
                    </div>
                    <div className="font-display text-xl font-semibold text-[#2c1f0e]">
                      {formatPrice(pkg.price)}
                    </div>
                    <div className="text-[0.60rem] text-[#4a3520]/65 truncate w-full">
                      {pkg.name === "Start" ? "Essential experience" : pkg.name === "Premium" ? "Best value pick" : "Full luxury ritual"}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div className="rounded-[1.4rem] bg-gradient-to-r from-[#c5a059]/12 to-transparent border border-[#c5a059]/25 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 min-w-0">
            <div className="min-w-0 flex-1">
              <span className="text-[0.60rem] font-bold uppercase tracking-[0.28em] text-[#4a3520]/60 block mb-0.5">
                Selected Experience
              </span>
              <div className="font-display text-sm sm:text-base text-[#2c1f0e] font-semibold truncate">
                {service.name} — {selectedPkg?.name}
              </div>
            </div>
            <div className="text-right shrink-0">
              <span className="font-display text-2xl font-bold text-[#b8913f]">
                {formatPrice(selectedPkg?.price ?? 0)}
              </span>
            </div>
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => {
              setModalOpen(false);
              handleBookNow(selectedPackageId);
            }}
            className="btn-luxury w-full min-h-[54px] flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#b8913f] via-[#c5a059] to-[#9a7530] bg-size-200 py-4 px-6 text-xs sm:text-sm font-extrabold uppercase tracking-[0.22em] text-white transition-all duration-300 shadow-[0_4px_24px_rgba(184,145,63,0.40)] hover:shadow-[0_8px_40px_rgba(184,145,63,0.60)] cursor-pointer"
          >
            <span>Reserve — {formatPrice(selectedPkg?.price ?? 0)}</span>
            <ArrowRight size={15} className="shrink-0" />
          </motion.button>
        </div>
      </Modal>
    </>
  );
}
