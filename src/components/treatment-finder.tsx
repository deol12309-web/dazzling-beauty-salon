"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, Check, RefreshCw } from "lucide-react";
import { useRouter } from "next/navigation";
import { SERVICES, Service } from "@/lib/pricing";
import Modal from "@/components/modal";

function formatPrice(price: number) {
  return `₹${price.toLocaleString("en-IN")}`;
}

interface ConcernOption {
  id: string;
  label: string;
  description: string;
  icon: string;
}

const CONCERNS: ConcernOption[] = [
  { id: "smoothing", label: "Hair Smoothing & Keratin", description: "Silky, frizz-free hair transformation", icon: "✨" },
  { id: "facial", label: "Hydra-Facial & Skin Glow", description: "Deep pore cleansing & clinical radiance", icon: "🌸" },
  { id: "bridal", label: "Bridal & Glamour Makeup", description: "High-definition couture long-wear makeup", icon: "💎" },
  { id: "wellness", label: "Spa Pedicure & Relaxation", description: "Deep tissue foot reflexology & nail care", icon: "🌿" },
];

export default function TreatmentFinder() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedConcern, setSelectedConcern] = useState<string>("smoothing");
  const [selectedTierPreference, setSelectedTierPreference] = useState<"start" | "premium" | "exclusive">("premium");

  const matchedService: Service =
    SERVICES.find((s) => s.id.includes(selectedConcern)) || SERVICES[0];

  const matchedPkg =
    matchedService.packages.find((p) => p.id === selectedTierPreference) || matchedService.packages[1];

  const handleBookMatched = () => {
    setIsOpen(false);
    router.push(`/booking?service=${matchedService.id}&package=${matchedPkg.id}`);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-2 rounded-full border border-[#c5a059]/40 bg-gradient-to-r from-[#fdfbf7] via-[#faf8f5] to-[#f4e8c1]/30 px-6 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#c5a059] shadow-xs hover:border-[#c5a059] hover:shadow-md transition-all duration-300 active:scale-95"
      >
        <Sparkles size={15} className="text-[#c5a059] animate-pulse shrink-0" />
        <span>Bespoke Treatment Finder</span>
      </button>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Luxury Diagnostic Matcher" size="md">
        <div className="space-y-6 luxury-text-contain text-center">
          {step === 1 ? (
            <div className="space-y-5">
              <p className="text-xs sm:text-sm text-[#363532]/80 leading-relaxed text-pretty">
                Select your primary beauty or skin objective for an instant bespoke treatment recommendation.
              </p>

              <div className="grid gap-3 grid-cols-1 sm:grid-cols-2">
                {CONCERNS.map((item) => {
                  const isSelected = selectedConcern === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedConcern(item.id)}
                      className={`rounded-[1.4rem] border p-4 text-center transition-all duration-300 ${
                        isSelected
                          ? "border-[#c5a059] bg-[#fdfbf7] shadow-xs"
                          : "border-[#e6dccf] bg-white hover:border-[#c5a059]/60"
                      }`}
                    >
                      <div className="text-xl mb-1">{item.icon}</div>
                      <div className="font-display text-sm font-semibold text-[#1c1b1a]">{item.label}</div>
                      <div className="mt-1 text-[0.68rem] text-[#363532]/70 leading-relaxed">{item.description}</div>
                    </button>
                  );
                })}
              </div>

              <div className="pt-3">
                <span className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-[#363532]/70 block mb-2">Experience Preference</span>
                <div className="flex justify-center gap-2">
                  {(["start", "premium", "exclusive"] as const).map((tier) => (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setSelectedTierPreference(tier)}
                      className={`rounded-full border px-4 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.2em] transition-all ${
                        selectedTierPreference === tier
                          ? "border-[#b8913f] bg-[#b8913f] text-white"
                          : "border-[#e6dccf] bg-white text-[#2c1f0e] hover:border-[#b8913f]"
                      }`}
                    >
                      {tier}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStep(2)}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#b8913f] bg-gradient-to-r from-[#b8913f] via-[#c5a059] to-[#9a7530] py-3.5 text-xs font-semibold uppercase tracking-[0.25em] text-white shadow-md hover:shadow-lg transition"
              >
                <span>View Tailored Match</span>
                <ArrowRight size={15} className="text-white" />
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="rounded-[1.8rem] border border-[#c5a059]/50 bg-gradient-to-b from-[#fdfbf7] to-[#faf8f5] p-6 shadow-xs">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#c5a059]/40 bg-white px-3.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.25em] text-[#b8913f] mb-3">
                  <Sparkles size={13} />
                  <span>Bespoke Recommended Match</span>
                </div>

                <h3 className="font-display text-xl font-medium text-[#2c1f0e] text-balance">
                  {matchedService.name}
                </h3>

                <p className="mt-2 text-xs sm:text-sm text-[#4a3520]/80 leading-relaxed">
                  {matchedService.description}
                </p>

                <div className="mt-5 pt-4 border-t border-[#e6dccf] flex items-center justify-between text-xs">
                  <span className="font-semibold uppercase tracking-[0.2em] text-[#4a3520]/70">Selected Tier</span>
                  <span className="font-display text-base font-bold text-[#b8913f]">
                    {matchedPkg.name} ({formatPrice(matchedPkg.price)})
                  </span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-[#e6dccf] bg-white py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#2c1f0e] hover:bg-[#faf5ee]"
                >
                  <RefreshCw size={14} />
                  <span>Restart</span>
                </button>
                <button
                  type="button"
                  onClick={handleBookMatched}
                  className="flex-[2] inline-flex items-center justify-center gap-2 rounded-full border border-[#b8913f] bg-gradient-to-r from-[#b8913f] via-[#c5a059] to-[#9a7530] py-3.5 text-xs font-semibold uppercase tracking-[0.25em] text-white shadow-md hover:shadow-lg"
                >
                  <span>Reserve Match</span>
                  <Check size={16} className="text-white" />
                </button>
              </div>
            </div>
          )}
        </div>
      </Modal>
    </>
  );
}
