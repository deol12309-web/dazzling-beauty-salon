"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";
import CursorGlow from "@/components/cursor-glow";
import HeroScene from "@/components/hero-scene";
import MagneticButton from "@/components/magnetic-button";
import ServiceCard from "@/components/service-card";
import EquipmentShowcase from "@/components/equipment-showcase";
import GalleryLightbox from "@/components/gallery-lightbox";
import FAQAccordion from "@/components/faq-accordion";
import LoadingScreen from "@/components/loading-screen";
import { SERVICES } from "@/lib/pricing";

const navItems = [
  { title: "About", href: "#about" },
  { title: "Services", href: "#services" },
  { title: "Equipment", href: "#equipment" },
  { title: "Gallery", href: "#gallery" },
  { title: "FAQ", href: "#faq" },
  { title: "Contact", href: "#contact" },
];

const salonAddressLine = "DAZZLING BEAUTY SALON, Samana Rural, Samana, Punjab 147101, India";
const salonMapsQuery = "DAZZLING BEAUTY SALON, Samana Rural, Samana, Punjab 147101";
const salonMapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(salonMapsQuery)}`;
const salonMapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(salonMapsQuery)}&z=14&output=embed`;

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactError, setContactError] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 900);
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("section[id]"));
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visibleEntry?.target?.id) {
          setActiveSection(visibleEntry.target.id);
        }
      },
      { threshold: [0.3, 0.6] }
    );

    nodes.forEach((node) => observer.observe(node));

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  const handleContactSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      setContactError("Please fill in your name, email, and message.");
      return;
    }
    setContactSubmitted(true);
    setContactError("");
  };

  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,_#faf9f6_0%,_#fff8f2_45%,_#f7d6dc_100%)] text-[#111111] pb-16 md:pb-0 overflow-x-hidden w-full max-w-full">
      <LoadingScreen isLoading={loading} />
      <CursorGlow />

      {/* Header / Sticky Navigation */}
      <header className="sticky top-0 z-50 border-b border-[#e7d8c7]/60 bg-[rgba(250,249,246,0.90)] backdrop-blur-2xl transition-all duration-300 w-full">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8 min-w-0">
          <Link href="#home" className="flex items-center gap-2 text-xs sm:text-xs font-semibold uppercase tracking-[0.3em] text-[#111111] shrink-0 hover:opacity-85 transition">
            <Sparkles size={16} className="text-[#d4af37] shrink-0" />
            <span className="truncate font-display tracking-[0.22em] text-xs sm:text-sm">Dazzling Beauty Salon</span>
          </Link>

          <nav className="hidden items-center gap-6 lg:gap-8 md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`text-[0.72rem] lg:text-xs font-medium uppercase tracking-[0.2em] transition-colors duration-200 ${
                  activeSection === item.href.replace("#", "")
                    ? "font-semibold text-[#b76e79] border-b border-[#b76e79]/60 pb-0.5"
                    : "text-[#111111]/80 hover:text-[#b76e79]"
                }`}
              >
                {item.title}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-4 md:flex shrink-0">
            <Link
              href="/booking"
              className="rounded-full border border-[#111111] bg-[#111111] px-5 py-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.25em] text-[#faf9f6] transition hover:bg-[#282828] hover:shadow-md whitespace-nowrap"
            >
              Book Appointment
            </Link>
          </div>

          <button
            className="rounded-full border border-[#111111]/15 p-2 text-[#111111] md:hidden shrink-0 transition hover:bg-white/60"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* Mobile menu dropdown */}
        {mobileMenuOpen && (
          <div className="border-t border-[#e7d8c7]/80 bg-[#faf9f6]/98 px-6 py-5 md:hidden backdrop-blur-2xl shadow-xl">
            <div className="flex flex-col gap-3.5">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-xs font-semibold uppercase tracking-[0.25em] text-[#111111] py-1.5 transition hover:text-[#b76e79]"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.title}
                </a>
              ))}
              <Link
                href="/booking"
                className="mt-2 text-center rounded-full bg-[#111111] py-3.5 text-xs font-semibold uppercase tracking-[0.25em] text-[#faf9f6] shadow-md"
                onClick={() => setMobileMenuOpen(false)}
              >
                Book Appointment
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="w-full">
        {/* HERO SECTION */}
        <section id="home" className="mx-auto grid max-w-7xl gap-8 lg:gap-12 px-4 py-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-20 overflow-hidden min-w-0">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }} className="max-w-2xl self-center min-w-0 luxury-text-contain">
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#d4af37]/40 bg-white/80 px-4 py-2 text-[0.62rem] sm:text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-[#b76e79] shadow-[0_10px_30px_rgba(17,17,17,0.05)] backdrop-blur-md">
              <Sparkles size={14} className="text-[#d4af37] shrink-0" />
              <span className="truncate">Samana’s Luxury Beauty Destination</span>
            </div>

            {/* Refined Cinematic Hero Headline */}
            <h1 className="mt-6 font-display hero-headline text-[#111111] max-w-full break-words">
              Where Precision Meets Quiet Luxury.
            </h1>

            <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#1c1c1c]/80 text-pretty">
              Immaculate beauty treatments delivered in a serene salon environment built around clinical equipment, master techniques, and verified appointments.
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <MagneticButton href="/booking" className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#111111] bg-[#111111] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#faf9f6] shadow-md whitespace-nowrap">
                <span>Book Appointment</span>
                <ArrowRight size={16} className="shrink-0" />
              </MagneticButton>
              <MagneticButton href="#services" className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#e7d8c7] bg-white/80 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#111111] backdrop-blur-xl whitespace-nowrap shadow-2xs">
                <span>Explore Services</span>
              </MagneticButton>
            </div>

            {/* Address Banner with Overflow Protection */}
            <div className="mt-7 flex flex-wrap items-center gap-3 rounded-[1.5rem] border border-[#e7d8c7]/90 bg-[#fffaf4]/85 px-4.5 py-3.5 text-xs text-[#1c1c1c]/85 backdrop-blur-md min-w-0 shadow-2xs">
              <MapPin size={16} className="text-[#b76e79] shrink-0" />
              <span className="flex-1 min-w-0 break-words leading-relaxed font-medium">{salonAddressLine}</span>
              <a href={salonMapsSearchUrl} target="_blank" rel="noreferrer" className="shrink-0 font-semibold uppercase tracking-[0.2em] text-[#b76e79] hover:underline whitespace-nowrap">
                Directions
              </a>
            </div>

            <div className="mt-9 grid gap-3.5 grid-cols-1 sm:grid-cols-3">
              {[
                ["OTP Verified", "100% Secure Bookings"],
                ["Equipment Only", "High-Tech Salon Tools"],
                ["Samana, PB", "Rural Samana 147101"],
              ].map(([val, label]) => (
                <div key={label} className="rounded-[1.35rem] border border-[#e7d8c7]/70 bg-white/80 p-4 shadow-[0_16px_40px_-10px_rgba(17,17,17,0.05)] backdrop-blur-xl min-w-0 luxury-text-contain">
                  <div className="font-display text-base sm:text-lg text-[#111111] font-semibold truncate">{val}</div>
                  <div className="mt-1 text-xs text-[#1c1c1c]/70 truncate">{label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }} className="self-center min-w-0 w-full">
            <HeroScene />
          </motion.div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16 min-w-0">
          <div className="rounded-[2.5rem] border border-[#e7d8c7]/80 bg-white/75 p-6 sm:p-9 shadow-[0_25px_70px_-15px_rgba(17,17,17,0.07)] backdrop-blur-2xl lg:p-12">
            <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
              <div className="min-w-0 luxury-text-contain">
                <div className="badge-label text-[#b76e79]">Our Philosophy</div>
                <h2 className="mt-3.5 font-display section-headline text-[#111111]">
                  An Elevated Beauty Experience, Designed Around You.
                </h2>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#1c1c1c]/80 text-pretty">
                  From the moment you step inside, every detail is tailored for calm, privacy, and impeccable results. We unite clinical skin tech, high-performance equipment, and refined aesthetics to create an intimate sanctuary of beauty in Samana.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  ["Precision Excellence", "Every service is delivered with tailored care, sterile equipment, and verified pricing."],
                  ["Modern Luxury Tools", "State-of-the-art aesthetic machinery and high-performance beauty instruments."],
                  ["Sterile & Elevated", "Hospital-grade UV sanitization for absolute hygiene and peace of mind."],
                  ["Verified Reservations", "Instant SMS OTP confirmation guarantees your reserved appointment slot."],
                ].map(([title, copy]) => (
                  <div key={title} className="rounded-[1.5rem] border border-[#e7d8c7]/90 bg-[#fffaf4]/90 p-5 shadow-2xs min-w-0 luxury-text-contain transition hover:border-[#b76e79]/50 hover:shadow-sm">
                    <div className="flex items-center gap-2 text-[#b76e79]">
                      <ShieldCheck size={16} className="shrink-0" />
                      <span className="text-[0.62rem] font-semibold uppercase tracking-[0.25em]">Salon Standard</span>
                    </div>
                    <h3 className="mt-3 font-display text-base sm:text-lg font-semibold text-[#111111]">{title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#1c1c1c]/75 text-pretty">{copy}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES & PRICING SECTION */}
        <section id="services" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16 min-w-0">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div className="max-w-2xl min-w-0 luxury-text-contain">
              <div className="badge-label text-[#b76e79]">Authoritative Pricing</div>
              <h2 className="mt-3.5 font-display section-headline text-[#111111]">
                Modern Beauty, Refined to Perfection.
              </h2>
              <p className="mt-3 text-sm text-[#1c1c1c]/75">
                Explore our core services and package tiers (Start, Premium, Exclusive) with clear, transparent pricing.
              </p>
            </div>

            <Link
              href="/booking"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#b76e79] hover:underline shrink-0 pb-1"
            >
              <span>View All Booking Slots</span>
              <ChevronRight size={16} className="shrink-0" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6.5 md:grid-cols-2 xl:grid-cols-3 min-w-0">
            {SERVICES.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        </section>

        {/* EQUIPMENT SHOWCASE */}
        <section id="equipment" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16 min-w-0">
          <div className="max-w-3xl mb-10 min-w-0 luxury-text-contain">
            <div className="badge-label text-[#b76e79]">Tech & Tools</div>
            <h2 className="mt-3.5 font-display section-headline text-[#111111]">
              Precision Beauty Technology
            </h2>
            <p className="mt-3 text-sm text-[#1c1c1c]/75">
              Our salon strictly relies on clinical-grade aesthetic equipment, sterile tools, and advanced machinery for flawless results.
            </p>
          </div>

          <EquipmentShowcase />
        </section>

        {/* GALLERY SECTION */}
        <section id="gallery" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16 min-w-0">
          <div className="rounded-[2.5rem] border border-[#e7d8c7]/80 bg-[rgba(255,248,242,0.88)] p-6 sm:p-9 shadow-[0_25px_70px_-15px_rgba(17,17,17,0.07)] backdrop-blur-2xl lg:p-12">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between mb-10">
              <div className="max-w-2xl min-w-0 luxury-text-contain">
                <div className="badge-label text-[#b76e79]">Gallery</div>
                <h2 className="mt-3.5 font-display section-headline text-[#111111]">
                  Professional-Grade Care
                </h2>
                <p className="mt-3 text-sm text-[#1c1c1c]/75">
                  Inside our salon: clinical skin probes, precision shears, Italian Carrara marble workstations, and sterile equipment.
                </p>
              </div>

              <Link
                href="/booking"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#111111] bg-[#111111] px-6 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#faf9f6] shrink-0 whitespace-nowrap shadow-2xs hover:bg-[#282828] transition"
              >
                <span>Book Consultation</span>
                <ArrowRight size={14} className="shrink-0" />
              </Link>
            </div>

            <GalleryLightbox />
          </div>
        </section>

        {/* FAQ SECTION */}
        <section id="faq" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16 min-w-0">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="min-w-0 luxury-text-contain">
              <div className="badge-label text-[#b76e79]">Questions & Answers</div>
              <h2 className="mt-3.5 font-display section-headline text-[#111111]">
                Frequently Asked Questions
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#1c1c1c]/80 text-pretty">
                Everything you need to know about our reservation process, OTP verification, service tiers, and salon policies.
              </p>

              <div className="mt-8 rounded-[1.5rem] border border-[#e7d8c7]/90 bg-[#fffaf4]/90 p-6 space-y-4 shadow-2xs">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#b76e79]">
                  <Sparkles size={14} className="shrink-0" />
                  <span>Need assistance?</span>
                </div>
                <p className="text-xs text-[#1c1c1c]/80 leading-relaxed">
                  Call our concierge directly at +91 9710060068 for custom bridal packages or queries.
                </p>
                <Link
                  href="/booking"
                  className="inline-block rounded-full border border-[#111111] bg-[#111111] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#faf9f6] whitespace-nowrap hover:bg-[#282828] transition shadow-2xs"
                >
                  Start Booking Now
                </Link>
              </div>
            </div>

            <FAQAccordion />
          </div>
        </section>

        {/* CONTACT & LOCATION SECTION */}
        <section id="contact" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16 min-w-0">
          <div className="grid gap-10 rounded-[2.5rem] border border-[#e7d8c7]/80 bg-white/75 p-6 sm:p-9 shadow-[0_25px_70px_-15px_rgba(17,17,17,0.07)] backdrop-blur-2xl lg:grid-cols-[0.95fr_1.05fr] lg:p-12">
            <div className="min-w-0 luxury-text-contain">
              <div className="badge-label text-[#b76e79]">Contact & Location</div>
              <h2 className="mt-3.5 font-display section-headline text-[#111111]">
                Visit or Reach Our Concierge
              </h2>

              <div className="mt-8 space-y-4 text-sm text-[#1c1c1c]/80">
                <a href="tel:+919710060068" className="flex items-center gap-3.5 rounded-[1.35rem] border border-[#e7d8c7]/90 bg-[#fffaf4]/90 p-4 transition hover:border-[#b76e79] hover:shadow-2xs min-w-0">
                  <PhoneCall size={18} className="text-[#b76e79] shrink-0" />
                  <span className="truncate font-medium">+91 9710060068</span>
                </a>

                <a href="tel:+918198831247" className="flex items-center gap-3.5 rounded-[1.35rem] border border-[#e7d8c7]/90 bg-[#fffaf4]/90 p-4 transition hover:border-[#b76e79] hover:shadow-2xs min-w-0">
                  <PhoneCall size={18} className="text-[#b76e79] shrink-0" />
                  <span className="truncate font-medium">+91 81988 31247</span>
                </a>

                <a href="mailto:deol12309@gmail.com" className="flex items-center gap-3.5 rounded-[1.35rem] border border-[#e7d8c7]/90 bg-[#fffaf4]/90 p-4 transition hover:border-[#b76e79] hover:shadow-2xs min-w-0">
                  <Mail size={18} className="text-[#b76e79] shrink-0" />
                  <span className="truncate font-medium">deol12309@gmail.com</span>
                </a>

                <a href="https://wa.me/919710060068" target="_blank" rel="noreferrer" className="flex items-center gap-3.5 rounded-[1.35rem] border border-[#e7d8c7]/90 bg-[#fffaf4]/90 p-4 transition hover:border-[#b76e79] hover:shadow-2xs min-w-0">
                  <MessageCircle size={18} className="text-[#b76e79] shrink-0" />
                  <span className="truncate font-medium">WhatsApp Concierge</span>
                </a>

                <div className="flex items-start gap-3.5 rounded-[1.35rem] border border-[#e7d8c7]/90 bg-[#fffaf4]/90 p-4 min-w-0">
                  <MapPin size={18} className="mt-1 text-[#b76e79] shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-[#111111]">Salon Address</div>
                    <div className="mt-1 text-xs break-words leading-relaxed">{salonAddressLine}</div>
                    <a href={salonMapsSearchUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#b76e79] hover:underline">
                      Open Google Maps
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-[1.35rem] border border-[#e7d8c7]/90 bg-[#fffaf4]/90 p-4 min-w-0">
                  <Clock3 size={18} className="mt-1 text-[#b76e79] shrink-0" />
                  <div>
                    <div className="font-semibold text-[#111111]">Working Hours</div>
                    <div className="mt-1 text-xs leading-relaxed">Monday – Saturday: 10:00 AM to 8:00 PM</div>
                  </div>
                </div>
              </div>

              {/* Map embed */}
              <div className="mt-8 overflow-hidden rounded-[1.5rem] border border-[#e7d8c7]/90 shadow-2xs">
                <iframe
                  title="Dazzling Beauty Salon Location"
                  src={salonMapsEmbedUrl}
                  className="h-64 w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Direct Message Form */}
            <div className="rounded-[2.25rem] border border-[#e7d8c7]/90 bg-[#fffaf4]/90 p-6 sm:p-7 self-start min-w-0 shadow-2xs luxury-text-contain">
              <h3 className="font-display text-2xl text-[#111111]">Send Us an Inquiry</h3>
              <p className="mt-2 text-xs text-[#1c1c1c]/75">We respond to all consultation notes promptly.</p>

              <form className="mt-6 space-y-4" onSubmit={handleContactSubmit}>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full rounded-full border border-[#e7d8c7] bg-white px-5 py-3.5 text-sm outline-none transition focus:border-[#b76e79] focus:ring-2 focus:ring-[#b76e79]/15"
                  value={contactForm.name}
                  onChange={(e) => setContactForm((v) => ({ ...v, name: e.target.value }))}
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full rounded-full border border-[#e7d8c7] bg-white px-5 py-3.5 text-sm outline-none transition focus:border-[#b76e79] focus:ring-2 focus:ring-[#b76e79]/15"
                  value={contactForm.email}
                  onChange={(e) => setContactForm((v) => ({ ...v, email: e.target.value }))}
                />
                <textarea
                  placeholder="How can we tailor your visit?"
                  className="min-h-32 w-full rounded-[1.4rem] border border-[#e7d8c7] bg-white px-5 py-4 text-sm outline-none transition focus:border-[#b76e79] focus:ring-2 focus:ring-[#b76e79]/15 resize-none"
                  value={contactForm.message}
                  onChange={(e) => setContactForm((v) => ({ ...v, message: e.target.value }))}
                />
                <button type="submit" className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#111111] bg-[#111111] py-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#faf9f6] hover:bg-[#282828] transition shadow-md">
                  <span>Send Inquiry</span>
                  <ArrowRight size={14} className="shrink-0" />
                </button>
                {contactError && <div className="text-xs text-red-600 font-medium">{contactError}</div>}
                {contactSubmitted && <div className="text-xs font-medium text-emerald-700">Thank you. Our concierge will reach out shortly.</div>}
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-[#e7d8c7]/70 bg-[rgba(250,249,246,0.96)] w-full">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 text-xs text-[#1c1c1c]/75 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8 min-w-0">
          <div className="luxury-text-contain">
            <div className="font-semibold uppercase tracking-[0.28em] text-[#111111] font-display text-base">Dazzling Beauty Salon</div>
            <div className="mt-1.5 leading-relaxed font-medium">Samana Rural, Samana, Punjab 147101, India</div>
            <div className="mt-1 text-[#888]">Official Pricing · Fast Verified Bookings</div>
          </div>

          <div className="flex flex-wrap gap-4 sm:gap-7 font-medium uppercase tracking-wider text-[0.7rem]">
            <Link href="#about" className="transition hover:text-[#b76e79]">About</Link>
            <Link href="#services" className="transition hover:text-[#b76e79]">Services</Link>
            <Link href="/booking" className="transition hover:text-[#b76e79]">Booking</Link>
            <Link href="/privacy" className="transition hover:text-[#b76e79]">Privacy Policy</Link>
            <Link href="/terms" className="transition hover:text-[#b76e79]">Terms of Service</Link>
            <Link href="/admin" className="transition hover:text-[#b76e79]">Admin Portal</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}


