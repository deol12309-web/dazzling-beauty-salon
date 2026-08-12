"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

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
      "Currently, to change your booking details (date, time, service), please contact us directly by phone or WhatsApp as soon as possible, and we will assist you.",
  },
];

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="space-y-3.5 luxury-text-contain">
      {faqs.map((faq, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-[1.6rem] border border-[#e7d8c7]/90 bg-white/90 shadow-2xs transition-all duration-300 hover:border-[#b76e79]/50"
        >
          <button
            onClick={() => toggle(index)}
            className="flex w-full items-center justify-between gap-4 px-6 py-4.5 text-left transition hover:bg-[#fffaf4]/60"
            aria-expanded={openIndex === index}
          >
            <span className="font-medium text-[#111111] text-sm leading-relaxed pr-2">{faq.question}</span>
            <motion.div
              animate={{ rotate: openIndex === index ? 180 : 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="flex-shrink-0 text-[#b76e79]"
            >
              <ChevronDown size={18} />
            </motion.div>
          </button>
          <AnimatePresence>
            {openIndex === index && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <p className="border-t border-[#e7d8c7]/70 bg-[#fffaf4]/40 px-6 py-4.5 text-sm leading-7 text-[#1a1a1a]/80">
                  {faq.answer}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

