"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Sparkles } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "How do I book an appointment?",
    answer:
      "Click 'Book Appointment' on our website, choose your service, select a package (Start, Premium, or Exclusive), pick your preferred date and time, enter your details, and complete OTP verification. Your booking is confirmed instantly.",
  },
  {
    question: "Why is OTP verification required?",
    answer:
      "OTP (One-Time Password) verification ensures that your booking is genuine and protects against fraudulent or accidental reservations. It is sent to your mobile number and must be verified before your appointment is confirmed.",
  },
  {
    question: "What is the difference between Start, Premium, and Exclusive packages?",
    answer:
      "Each package tier offers a different level of service, products, and experience. Start is our entry-level offering, Premium adds enhanced products and extended care, and Exclusive provides our most comprehensive, luxury-grade experience with premium cosmetics and maximum service time.",
  },
  {
    question: "When is my booking officially confirmed?",
    answer:
      "Your booking is confirmed only after successful OTP verification. Until OTP is verified, your slot is held temporarily. Once verified, you will receive a Booking ID and your appointment is secured.",
  },
  {
    question: "How does payment work?",
    answer:
      "Payment can be made via UPI or QR code at the salon on the day of your appointment. We do not currently accept online advance payments. Your booking is secured by OTP verification, not by payment.",
  },
  {
    question: "What happens after I book?",
    answer:
      "After OTP verification, you receive a Booking ID and confirmation details. Our team is notified of your appointment. Please arrive 5–10 minutes before your scheduled time. If you need to cancel or reschedule, please contact us directly.",
  },
  {
    question: "How can I reach the salon?",
    answer:
      "You can call us at +91 9710060068, WhatsApp us, email us at deol12309@gmail.com, or visit us at Dazzling Beauty Salon, Samana Rural, Samana, Punjab 147101, India. We are open Monday to Saturday, 10:00 AM to 8:00 PM.",
  },
  {
    question: "Can I modify my booking?",
    answer:
      "Currently, to change your booking details (date, time, service), please contact us directly by phone or WhatsApp as soon as possible, and we will assist you with any changes.",
  },
];

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="space-y-3 luxury-text-contain min-w-0 max-w-full">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <motion.div
            key={index}
            initial={false}
            animate={{
              borderColor: isOpen ? "rgba(197,160,89,0.45)" : "rgba(230,220,207,0.8)",
            }}
            transition={{ duration: 0.3 }}
            className="faq-card overflow-hidden rounded-[1.6rem] border bg-[#fdfbf7] shadow-2xs"
          >
            <button
              onClick={() => toggle(index)}
              className={`flex w-full items-center justify-between gap-4 px-5 py-4.5 text-left transition-all duration-300 ${
                isOpen ? "bg-gradient-to-r from-[#fffdf8] to-[#fdfbf7]" : "hover:bg-[#faf8f5]/60"
              }`}
              aria-expanded={isOpen}
            >
              <span className="font-medium text-[#1c1b1a] text-[0.83rem] sm:text-[0.9rem] leading-snug pr-2 break-words text-balance">
                {faq.question}
              </span>
              <motion.div
                animate={{ rotate: isOpen ? 180 : 0, color: isOpen ? "#c5a059" : "#888" }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="flex-shrink-0"
              >
                <ChevronDown size={17} />
              </motion.div>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-[#e6dccf]/60 bg-gradient-to-b from-white/50 to-transparent px-5 py-4">
                    <p className="text-[0.8rem] sm:text-[0.85rem] leading-[1.75] text-[#363532]/80 break-words text-pretty">
                      {faq.answer}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}
