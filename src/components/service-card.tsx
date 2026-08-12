"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Check } from "lucide-react";
import { useRouter } from "next/navigation";
import type { Service } from "@/lib/pricing";
import Modal from "@/components/modal";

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

  const selectedPkg = service.packages.find((p) => p.id === selectedPackageId) || service.packages[0];

  const handleBookNow = (pkgId: string) => {
    router.push(`/booking?service=${service.id}&package=${pkgId}`);
  };

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4, delay: index * 0.05 }}
        onClick={() => setModalOpen(true)}
        className="service-card group rounded-[2rem] border border-white/70 bg-white/70 p-6 shadow-[0_20px_50px_rgba(17,17,17,0.07)] backdrop-blur-xl"
      >
        <div className="flex items-center justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[linear-gradient(135deg,_rgba(212,175,55,0.2),_rgba(183,110,121,0.2))] text-[#b76e79]">
            <Sparkles size={20} />
          </div>
          <span className="rounded-full border border-[#d4af37]/40 bg-[#fffaf4] px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-[#b76e79]">
            From {formatPrice(service.packages[0]?.price ?? 0)}
          </span>
        </div>

        <h3 className="mt-6 font-display text-2xl text-[#111111]">{service.name}</h3>
        <p className="mt-3 text-sm leading-7 text-[#1a1a1a]/75 line-clamp-2">{service.description}</p>

        {/* Tier preview pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          {service.packages.map((pkg) => (
            <span
              key={pkg.id}
              className="rounded-full border border-[#e7d8c7] bg-white px-2.5 py-1 text-[0.7rem] font-medium text-[#111111]/80"
            >
              {pkg.name}: <strong className="text-[#b76e79]">{formatPrice(pkg.price)}</strong>
            </span>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.3em] text-[#111111]">
          <span>View Details & Packages</span>
          <ArrowRight size={16} className="transition group-hover:translate-x-1 text-[#b76e79]" />
        </div>
      </motion.article>

      {/* Service Details Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={service.name} size="lg">
        <div className="space-y-6">
          <p className="text-base leading-relaxed text-[#1a1a1a]/80">{service.longDescription}</p>

          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#b76e79]">
            <Sparkles size={14} />
            <span>Duration: {service.duration}</span>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.3em] text-[#111111] mb-3">
              Select Package Tier
            </h4>
            <div className="grid gap-3 sm:grid-cols-3">
              {service.packages.map((pkg) => {
                const isSelected = selectedPackageId === pkg.id;
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => setSelectedPackageId(pkg.id)}
                    className={`package-tier rounded-[1.5rem] border p-4 text-left transition ${
                      isSelected
                        ? "active border-[#d4af37] bg-[#fffaf4]"
                        : "border-[#e7d8c7] bg-white hover:border-[#b76e79]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-[#b76e79]">
                        {pkg.name}
                      </span>
                      {isSelected && <Check size={14} className="text-[#d4af37]" />}
                    </div>
                    <div className="mt-2 font-display text-2xl text-[#111111]">{formatPrice(pkg.price)}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-[1.25rem] bg-[#fffaf4] border border-[#e7d8c7] p-4 text-sm text-[#1a1a1a]/70 flex items-center justify-between">
            <div>
              <span className="text-xs uppercase tracking-wider text-[#999]">Selected Package</span>
              <div className="font-display text-lg text-[#111111]">
                {service.name} — {selectedPkg?.name} ({formatPrice(selectedPkg?.price ?? 0)})
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setModalOpen(false);
              handleBookNow(selectedPackageId);
            }}
            className="w-full flex items-center justify-center gap-2 rounded-full bg-[#111111] py-3.5 text-sm font-semibold uppercase tracking-[0.25em] text-[#faf9f6] transition hover:bg-[#333]"
          >
            <span>Book Now ({formatPrice(selectedPkg?.price ?? 0)})</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </Modal>
    </>
  );
}
