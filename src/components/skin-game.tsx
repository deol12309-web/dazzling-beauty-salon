"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Trophy, CheckCircle, ArrowRight, ShieldCheck, Play, RotateCcw } from "lucide-react";
import { useRouter } from "next/navigation";
import { SERVICES, formatPrice } from "@/lib/pricing";

interface Question {
  id: number;
  title: string;
  subtitle: string;
  options: { label: string; points: number; concern: string; icon: string }[];
}

const GAME_QUESTIONS: Question[] = [
  {
    id: 1,
    title: "Step 1: Moisture & Hydration Level",
    subtitle: "How does your skin feel 2 hours after cleansing?",
    options: [
      { label: "Tight, dry, or flakey", points: 25, concern: "dehydration", icon: "💧" },
      { label: "Oily in T-zone, dry cheeks", points: 35, concern: "combination", icon: "⚖️" },
      { label: "Balanced, soft & comfortable", points: 45, concern: "optimal", icon: "✨" },
      { label: "Sensitive with redness", points: 20, concern: "sensitivity", icon: "🌸" },
    ],
  },
  {
    id: 2,
    title: "Step 2: Radiance & Cellular Clarity",
    subtitle: "What is your primary aesthetic objective?",
    options: [
      { label: "Instant Glass Glow & Deep Pore Cleanse", points: 40, concern: "facial", icon: "💎" },
      { label: "Silken Hair Frizz Control & Smoothing", points: 40, concern: "smoothing", icon: "💆‍♀️" },
      { label: "Couture HD Bridal / Event Makeup", points: 40, concern: "bridal", icon: "👑" },
      { label: "Restorative Hand & Foot Spa Care", points: 30, concern: "pedicure", icon: "🌿" },
    ],
  },
  {
    id: 3,
    title: "Step 3: Clinical Care Preference",
    subtitle: "Which tier experience do you desire?",
    options: [
      { label: "Essential Care (Start Tier)", points: 20, concern: "start", icon: "🌟" },
      { label: "Advanced Hydration (Premium Tier)", points: 35, concern: "premium", icon: "👑" },
      { label: "Ultimate Luxury Spa (Exclusive Tier)", points: 50, concern: "exclusive", icon: "💍" },
    ],
  },
];

export default function SkinGame() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0); // 0 = start screen, 1..3 = questions, 4 = score/results
  const [userScore, setUserScore] = useState(0);
  const [selectedConcerns, setSelectedConcerns] = useState<string[]>([]);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});

  const handleSelectOption = (questionId: number, points: number, concern: string, optionIndex: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
    setUserScore((prev) => prev + points);
    setSelectedConcerns((prev) => [...prev, concern]);

    if (currentStep < GAME_QUESTIONS.length) {
      setCurrentStep((prev) => prev + 1);
    } else {
      setCurrentStep(4);
    }
  };

  const resetGame = () => {
    setCurrentStep(1);
    setUserScore(0);
    setSelectedConcerns([]);
    setSelectedAnswers({});
  };

  const getRecommendedService = () => {
    if (selectedConcerns.includes("smoothing")) return SERVICES.find((s) => s.id === "hair-smoothing") || SERVICES[0];
    if (selectedConcerns.includes("bridal")) return SERVICES.find((s) => s.id === "bridal") || SERVICES[1];
    if (selectedConcerns.includes("pedicure")) return SERVICES.find((s) => s.id === "luxury-facial") || SERVICES[3];
    return SERVICES.find((s) => s.id === "hydra-facial") || SERVICES[2];
  };

  const recommendedService = getRecommendedService();
  const recommendedPackage = recommendedService.packages[1] || recommendedService.packages[0];

  const finalScorePercent = Math.min(100, Math.round((userScore / 135) * 100));

  return (
    <div className="rounded-[2.5rem] border border-[#e6dccf]/80 bg-gradient-to-b from-[#fdfbf7] to-[#faf8f5] p-7 sm:p-10 shadow-[0_25px_70px_-15px_rgba(28,27,26,0.04)] backdrop-blur-2xl luxury-text-contain min-w-0 max-w-full text-center">
      <AnimatePresence mode="wait">
        {currentStep === 0 && (
          <motion.div
            key="start"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-6 max-w-2xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#c5a059]/40 bg-white px-4 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-[#c5a059] shadow-xs">
              <Trophy size={14} className="text-[#c5a059]" />
              <span>Interactive 3D Skin Assessment Game</span>
            </div>

            <h2 className="font-display section-headline text-[#1c1b1a] text-balance">
              Test Your Skin Vitality & Unlock Your Custom Treatment Plan
            </h2>

            <p className="text-sm sm:text-base text-[#363532]/80 leading-relaxed text-pretty">
              Play our 3-step interactive clinical diagnostic game to calculate your Skin Vitality Score and receive an instant professional treatment recommendation.
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#b8913f] bg-gradient-to-r from-[#b8913f] via-[#c5a059] to-[#9a7530] px-8 py-4 text-xs font-semibold uppercase tracking-[0.25em] text-white shadow-md hover:shadow-lg transition-all duration-300 active:scale-95"
              >
                <Play size={15} className="text-white fill-white" />
                <span>Start 3D Assessment Game</span>
              </button>
            </div>
          </motion.div>
        )}

        {currentStep >= 1 && currentStep <= GAME_QUESTIONS.length && (
          <motion.div
            key={`question-${currentStep}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.35 }}
            className="space-y-6 max-w-2xl mx-auto"
          >
            <div className="flex items-center justify-between text-xs text-[#4a3520]/80 border-b border-[#e6dccf] pb-3">
              <span className="font-semibold uppercase tracking-[0.25em] text-[#b8913f]">
                Diagnostic Progress ({currentStep} of {GAME_QUESTIONS.length})
              </span>
              <span className="font-semibold text-[#2c1f0e]">Current Score: {userScore} pts</span>
            </div>

            <div>
              <h3 className="font-display text-xl sm:text-2xl text-[#2c1f0e] font-medium text-balance">
                {GAME_QUESTIONS[currentStep - 1].title}
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#4a3520]/75">
                {GAME_QUESTIONS[currentStep - 1].subtitle}
              </p>
            </div>

            <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 pt-2">
              {GAME_QUESTIONS[currentStep - 1].options.map((opt, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() =>
                    handleSelectOption(
                      GAME_QUESTIONS[currentStep - 1].id,
                      opt.points,
                      opt.concern,
                      idx
                    )
                  }
                  className="group rounded-[1.6rem] border border-[#e6dccf] bg-white p-5 text-center transition-all duration-300 hover:border-[#b8913f] hover:bg-[#fdfbf7] hover:shadow-xs active:scale-[0.98] flex flex-col items-center justify-between"
                >
                  <span className="text-2xl mb-2 group-hover:scale-110 transition-transform">{opt.icon}</span>
                  <span className="font-medium text-sm text-[#2c1f0e] break-words text-balance">{opt.label}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {currentStep === 4 && (
          <motion.div
            key="results"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="space-y-6 max-w-2xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-600/30 bg-emerald-50 px-4 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-emerald-800">
              <CheckCircle size={15} />
              <span>3D Diagnostic Complete</span>
            </div>

            <div className="space-y-2">
              <div className="font-display text-4xl sm:text-5xl font-bold text-[#b8913f]">
                {finalScorePercent}%
              </div>
              <div className="text-xs font-semibold uppercase tracking-[0.28em] text-[#2c1f0e]">
                Calculated Skin & Beauty Radiance Potential
              </div>
            </div>

            {/* Recommended Luxury Treatment Blueprint Card */}
            <div className="rounded-[2rem] border border-[#c5a059]/40 bg-white p-6 shadow-xs text-center space-y-4">
              <span className="text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-[#b8913f] block">
                Prescribed Professional Treatment
              </span>
              <h3 className="font-display text-xl sm:text-2xl text-[#2c1f0e] font-medium text-balance">
                {recommendedService.name}
              </h3>
              <p className="text-xs sm:text-sm text-[#4a3520]/80 leading-relaxed text-pretty">
                {recommendedService.description}
              </p>
              <div className="pt-3 border-t border-[#e6dccf] flex items-center justify-between text-xs">
                <span className="font-semibold uppercase tracking-[0.2em] text-[#4a3520]/70">Recommended Experience</span>
                <span className="font-display text-base font-bold text-[#b8913f]">
                  {recommendedPackage.name} ({formatPrice(recommendedPackage.price)})
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={resetGame}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-[#e6dccf] bg-white py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#2c1f0e] hover:bg-[#faf5ee]"
              >
                <RotateCcw size={14} />
                <span>Retake Game</span>
              </button>
              <button
                type="button"
                onClick={() => router.push(`/booking?service=${recommendedService.id}&package=${recommendedPackage.id}`)}
                className="flex-[2] inline-flex items-center justify-center gap-2.5 rounded-full border border-[#b8913f] bg-gradient-to-r from-[#b8913f] via-[#c5a059] to-[#9a7530] py-3.5 text-xs font-semibold uppercase tracking-[0.25em] text-white shadow-md hover:shadow-lg"
              >
                <span>Reserve Prescribed Experience</span>
                <ArrowRight size={15} className="text-white" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
