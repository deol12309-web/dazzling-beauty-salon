"use client";

import { motion, useScroll, useTransform } from "framer-motion";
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
  Crown,
  Gem,
  Star,
} from "lucide-react";
import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import CursorGlow from "@/components/cursor-glow";
import HeroScene from "@/components/hero-scene";
import MagneticButton from "@/components/magnetic-button";
import ServiceCard from "@/components/service-card";
import EquipmentShowcase from "@/components/equipment-showcase";
import GalleryLightbox from "@/components/gallery-lightbox";
import FAQAccordion from "@/components/faq-accordion";
import LoadingScreen from "@/components/loading-screen";
import AmbientAudio from "@/components/ambient-audio";
import TreatmentFinder from "@/components/treatment-finder";
import TestimonialsCarousel from "@/components/testimonials-carousel";
import HyperBackground from "@/components/hyper-background";
import RealisticGirlModel from "@/components/realistic-girl-model";
import VIPConcierge from "@/components/vip-concierge";
import SpaExperienceTimeline from "@/components/spa-experience-timeline";
import { SERVICES } from "@/lib/pricing";

const navItems = [
  { title: "About", href: "#about" },
  { title: "Services", href: "#services" },
  { title: "3D Skin Lab", href: "/skin" },
  { title: "Equipment", href: "#equipment" },
  { title: "Gallery", href: "#gallery" },
  { title: "FAQ", href: "#faq" },
  { title: "Contact", href: "#contact" },
];

const salonAddressLine = "DAZZLING BEAUTY SALON, Samana Rural, Samana, Punjab 147101, India";
const salonMapsQuery = "DAZZLING BEAUTY SALON, Samana Rural, Samana, Punjab 147101";
const salonMapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(salonMapsQuery)}`;
const salonMapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(salonMapsQuery)}&z=14&output=embed`;

const STATS = [
  { val: "OTP Verified", label: "100% Secure Bookings", icon: ShieldCheck, color: "#c5a059" },
  { val: "Clinical Tools", label: "High-Tech Equipment", icon: Gem, color: "#b76e79" },
  { val: "Samana, PB", label: "Rural Samana 147101", icon: Crown, color: "#c5a059" },
];

// Animated section wrapper
const Section = ({ children, className = "", id = "" }: { children: React.ReactNode; className?: string; id?: string }) => (
  <motion.section
    id={id}
    initial={{ opacity: 0, y: 32 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.08 }}
    transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
    className={className}
  >
    {children}
  </motion.section>
);

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactError, setContactError] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }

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

    // Scroll handler for sticky nav glow
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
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
    <div
      id="home"
      className="min-h-screen text-[#2c1f0e] pb-28 md:pb-0 overflow-x-hidden w-full max-w-full"
      style={{ background: "linear-gradient(180deg, #fdf9f4 0%, #faf5ee 50%, #f6efe4 100%)" }}
    >
      {/* Cinematic grain overlay */}
      <div className="grain-overlay" />

      <LoadingScreen
        isLoading={loading}
        onComplete={() => {
          setLoading(false);
          if (typeof window !== "undefined") {
            window.scrollTo({ top: 0, left: 0, behavior: "instant" });
          }
        }}
      />
      <CursorGlow />
      <HyperBackground />
      <VIPConcierge />

      {/* ── Sticky Navigation ──────────────────────────────────────────── */}
      <header
        ref={headerRef}
        className={`sticky top-0 z-50 w-full transition-all duration-500 ${
          scrolled
            ? "border-b border-[#c5a059]/25 bg-[rgba(253,249,244,0.92)] backdrop-blur-3xl shadow-[0_8px_30px_rgba(74,53,32,0.06)]"
            : "border-b border-[#c5a059]/15 bg-[rgba(253,249,244,0.75)] backdrop-blur-2xl"
        }`}
      >
        {/* Animated gold glow line under nav when scrolled */}
        {scrolled && (
          <div className="divider-gold-animated w-full absolute bottom-0 left-0" />
        )}

        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8 min-w-0">
          <Link
            href="#home"
            className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.32em] text-[#2c1f0e] shrink-0 hover:opacity-90 transition group"
          >
            <motion.div whileHover={{ rotate: 15, scale: 1.15 }} transition={{ type: "spring", stiffness: 400 }}>
              <Sparkles size={16} className="text-[#b8913f] shrink-0" />
            </motion.div>
            <span className="truncate font-display tracking-[0.24em] text-xs sm:text-sm group-hover:text-[#b8913f] transition-colors duration-300">
              Dazzling Beauty Salon
            </span>
          </Link>

          <nav className="hidden items-center gap-5 lg:gap-7 md:flex">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.replace("#", "");
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative text-[0.68rem] lg:text-[0.72rem] font-semibold uppercase tracking-[0.22em] transition-all duration-300 ${
                    isActive
                      ? "text-[#b8913f] font-bold"
                      : "text-[#4a3520]/75 hover:text-[#b8913f]"
                  }`}
                >
                  {item.title}
                  {isActive && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#b8913f] to-transparent nav-active-glow"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3.5 md:flex shrink-0">
            <AmbientAudio />
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/booking"
                className="btn-luxury rounded-full border border-[#b8913f] bg-gradient-to-r from-[#b8913f] via-[#c5a059] to-[#9a7530] px-5 py-2.5 text-[0.68rem] font-bold uppercase tracking-[0.25em] text-white shadow-[0_4px_20px_rgba(184,145,63,0.30)] whitespace-nowrap hover:shadow-[0_6px_30px_rgba(184,145,63,0.45)] transition-all duration-300"
              >
                Book Appointment
              </Link>
            </motion.div>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <AmbientAudio />
            <button
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#c5a059]/30 text-[#2c1f0e] shrink-0 transition hover:bg-[#c5a059]/10 active:scale-95"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-[#c5a059]/20 bg-[#fdf9f4]/98 px-6 py-5 md:hidden backdrop-blur-3xl shadow-2xl"
          >
            <div className="flex flex-col gap-3.5">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-xs font-bold uppercase tracking-[0.28em] text-[#4a3520]/80 py-1.5 transition hover:text-[#b8913f]"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.title}
                </a>
              ))}
              <Link
                href="/booking"
                className="mt-2 text-center rounded-full bg-gradient-to-r from-[#b8913f] via-[#c5a059] to-[#9a7530] py-3.5 text-xs font-bold uppercase tracking-[0.25em] text-white shadow-[0_4px_24px_rgba(184,145,63,0.4)]"
                onClick={() => setMobileMenuOpen(false)}
              >
                Book Appointment
              </Link>
            </div>
          </motion.div>
        )}
      </header>

      <main className="w-full">

        {/* ── HERO SECTION ───────────────────────────────────────────── */}
        <section
          id="home"
          className="relative mx-auto grid max-w-7xl gap-10 lg:gap-14 px-4 py-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-28 overflow-hidden min-w-0 section-contain"
        >
          {/* Spatial hero background glow */}
          <div className="hero-bg-glow" />

          {/* Floating dust particles */}
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="dust-particle"
              style={{
                left: `${10 + i * 12}%`,
                bottom: `${10 + (i % 3) * 15}%`,
                animationDuration: `${6 + i * 1.5}s`,
                animationDelay: `${i * 0.8}s`,
                width: i % 3 === 0 ? "3px" : "2px",
                height: i % 3 === 0 ? "3px" : "2px",
                opacity: 0.4,
              }}
            />
          ))}

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-w-2xl self-center mx-auto lg:mx-0 text-center lg:text-left min-w-0 luxury-text-contain"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex max-w-full items-center justify-center gap-2 rounded-full border border-[#c5a059]/40 bg-[#c5a059]/12 px-4 py-2 text-[0.62rem] sm:text-[0.68rem] font-bold uppercase tracking-[0.30em] text-[#9a7530] backdrop-blur-xl shadow-[0_4px_16px_rgba(184,145,63,0.12)]"
            >
              <Sparkles size={13} className="text-[#b8913f] shrink-0" />
              <span className="truncate">Samana&apos;s Luxury Beauty Destination</span>
            </motion.div>

            {/* Hero Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 hero-headline text-[#2c1f0e] max-w-full break-words text-balance"
            >
              Where Precision Meets{" "}
              <span className="hero-headline-italic inline text-gold-gradient">Quiet Luxury</span>.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.26, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 max-w-xl body-copy text-pretty mx-auto lg:mx-0"
            >
              Immaculate beauty treatments delivered in a serene salon environment built around clinical equipment, master techniques, and verified appointments.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.34, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-3.5"
            >
              <MagneticButton
                href="/booking"
                className="btn-luxury inline-flex items-center justify-center gap-2.5 rounded-full border border-[#b8913f] bg-gradient-to-r from-[#b8913f] via-[#c5a059] to-[#9a7530] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.25em] text-white shadow-[0_6px_30px_rgba(184,145,63,0.35)] whitespace-nowrap hover:shadow-[0_10px_50px_rgba(184,145,63,0.50)] transition-all duration-300 active:scale-[0.97]"
              >
                <span>Book Appointment</span>
                <ArrowRight size={15} className="shrink-0" />
              </MagneticButton>
              <TreatmentFinder />
            </motion.div>

            {/* Address Banner */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.42, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-col sm:flex-row items-center justify-between text-center sm:text-left gap-3.5 rounded-[1.8rem] border border-[#c5a059]/25 bg-white/90 p-5 text-xs text-[#4a3520] backdrop-blur-xl min-w-0 max-w-full shadow-[0_10px_30px_rgba(74,53,32,0.05)]"
            >
              <div className="flex items-center justify-center gap-2.5 min-w-0">
                <MapPin size={15} className="text-[#b8913f] shrink-0" />
                <span className="break-words leading-relaxed font-medium text-pretty text-[#4a3520]/80">{salonAddressLine}</span>
              </div>
              <a
                href={salonMapsSearchUrl}
                target="_blank"
                rel="noreferrer"
                className="shrink-0 font-bold uppercase tracking-[0.28em] text-[#b8913f] hover:text-[#9a7530] transition-colors whitespace-nowrap pt-1 sm:pt-0"
              >
                Directions
              </a>
            </motion.div>

            {/* Stat Cards */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.50, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 grid gap-3.5 grid-cols-1 sm:grid-cols-3 min-w-0 max-w-full"
            >
              {STATS.map(({ val, label, icon: Icon, color }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 14, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.52 + i * 0.08, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className="stat-card gold-border-shimmer rounded-[1.6rem] border border-[#c5a059]/25 bg-white/90 p-4.5 text-center flex flex-col items-center justify-center min-w-0 max-w-full shadow-[0_8px_25px_rgba(74,53,32,0.06)]"
                >
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center mb-2"
                    style={{ background: `rgba(${color === "#c5a059" ? "184,145,63" : "196,122,133"},0.12)`, border: `1px solid ${color}30` }}
                  >
                    <Icon size={14} className="shrink-0" style={{ color }} />
                  </div>
                  <div className="font-display text-sm sm:text-base text-[#2c1f0e] font-semibold truncate w-full">{val}</div>
                  <div className="mt-0.5 text-[0.68rem] text-[#4a3520]/65 truncate w-full">{label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 self-center min-w-0 w-full"
          >
            <HeroScene />
          </motion.div>
        </section>

        {/* ── ABOUT SECTION ──────────────────────────────────────────── */}
        <Section id="about" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-24 min-w-0 section-contain">
          <div className="rounded-[2.5rem] border border-[#c5a059]/25 bg-white/90 p-8 sm:p-12 shadow-[0_25px_70px_rgba(74,53,32,0.06)] backdrop-blur-2xl lg:p-14">
            <div className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
              <div className="min-w-0 luxury-text-contain text-center lg:text-left">
                <div className="badge-label">Our Philosophy</div>
                <h2 className="mt-4 font-display section-headline text-[#2c1f0e] text-balance">
                  An Elevated Beauty Experience,{" "}
                  <span className="gradient-gold-text">Designed Around You.</span>
                </h2>
                <p className="mt-5 text-sm sm:text-base leading-[1.85] text-[#4a3520]/80 text-pretty">
                  From the moment you step inside, every detail is tailored for calm, privacy, and impeccable results. We unite clinical skin tech, high-performance equipment, and refined aesthetics to create an intimate sanctuary of beauty in Samana.
                </p>
                <div className="divider-gold-animated mt-8 mb-2" />
              </div>

              <div className="grid gap-4 sm:grid-cols-2 min-w-0 max-w-full">
                {[
                  { title: "Precision Excellence", copy: "Every service is delivered with tailored care, sterile equipment, and verified pricing.", Icon: ShieldCheck },
                  { title: "Modern Luxury Tools", copy: "State-of-the-art aesthetic machinery and high-performance beauty instruments.", Icon: Gem },
                  { title: "Sterile & Elevated", copy: "Hospital-grade UV sanitization for absolute hygiene and peace of mind.", Icon: Star },
                  { title: "Verified Reservations", copy: "Instant SMS OTP confirmation guarantees your reserved appointment slot.", Icon: Crown },
                ].map(({ title, copy, Icon }, i) => (
                  <motion.div
                    key={title}
                    initial={{ opacity: 0, y: 18, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ delay: i * 0.08, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                    className="stat-card gold-border-shimmer rounded-[1.8rem] border border-[#c5a059]/20 bg-[#faf5ee]/90 p-6 sm:p-7 min-w-0 max-w-full luxury-text-contain text-center flex flex-col items-center gap-3 shadow-xs"
                  >
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#b8913f]/14 to-[#c47a85]/08 border border-[#c5a059]/25 flex items-center justify-center">
                      <Icon size={15} className="shrink-0 text-[#b8913f]" />
                    </div>
                    <h3 className="font-display text-[0.90rem] sm:text-[0.98rem] font-semibold text-[#2c1f0e] text-center text-balance">{title}</h3>
                    <p className="text-[0.74rem] sm:text-[0.78rem] leading-[1.75] text-[#4a3520]/75 text-pretty text-center">{copy}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* ── SERVICES & PRICING ─────────────────────────────────────── */}
        <Section id="services" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-24 min-w-0 section-contain">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 text-center md:text-left">
            <div className="max-w-2xl mx-auto md:mx-0 min-w-0 luxury-text-contain">
              <div className="badge-label">Authoritative Pricing</div>
              <h2 className="mt-3 font-display section-headline text-[#2c1f0e] text-balance">
                Modern Beauty,{" "}
                <span className="gradient-gold-text">Refined to Perfection.</span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#4a3520]/80 leading-relaxed text-pretty">
                Explore our core services and package tiers (Start, Premium, Exclusive) with clear, transparent pricing.
              </p>
            </div>

            <Link
              href="/booking"
              className="inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#b8913f] hover:text-[#9a7530] transition-colors shrink-0 pb-1 self-center md:self-end"
            >
              <span>View All Booking Slots</span>
              <ChevronRight size={15} className="shrink-0" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:gap-8 md:grid-cols-2 xl:grid-cols-3 min-w-0 max-w-full">
            {SERVICES.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        </Section>

        {/* ── REALISTIC GIRL MODEL & SKIN STUDIO ─────────────────────── */}
        <Section id="skin-studio" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16 min-w-0 section-contain">
          <RealisticGirlModel />
        </Section>

        {/* ── CLINICAL EQUIPMENT SHOWCASE ────────────────────────────── */}
        <Section id="equipment" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-24 min-w-0 section-contain">
          <div className="mx-auto max-w-3xl mb-12 text-center min-w-0 luxury-text-contain">
            <div className="badge-label">Precision Machinery</div>
            <h2 className="mt-3 font-display section-headline text-[#2c1f0e] text-balance">
              Clinical Grade{" "}
              <span className="gradient-gold-text">Salon Equipment</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#4a3520]/80 leading-relaxed text-pretty max-w-2xl mx-auto">
              Every procedure is powered by medical-grade hydro-vortex probes, ultra-fine airbrush compressors, far-infrared processors, and UV-C germicidal sterilization.
            </p>
          </div>
          <EquipmentShowcase />
        </Section>

        {/* ── GALLERY ────────────────────────────────────────────────── */}
        <Section id="gallery" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-24 min-w-0 section-contain">
          <div className="rounded-[2.5rem] border border-[#c5a059]/25 bg-white/90 p-7 sm:p-10 lg:p-12 shadow-[0_25px_70px_rgba(74,53,32,0.06)] backdrop-blur-2xl">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between mb-12">
              <div className="max-w-2xl text-center lg:text-left min-w-0 luxury-text-contain mx-auto lg:mx-0">
                <div className="badge-label">Gallery</div>
                <h2 className="mt-3 font-display section-headline text-[#2c1f0e] text-balance">
                  Professional-Grade{" "}
                  <span className="gradient-gold-text">Care</span>
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#4a3520]/80 leading-relaxed text-pretty">
                  Inside our salon: clinical skin probes, precision shears, Italian Carrara marble workstations, and sterile equipment.
                </p>
              </div>

              <div className="flex justify-center lg:justify-end shrink-0">
                <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    href="/booking"
                    className="btn-luxury inline-flex items-center justify-center gap-2.5 rounded-full border border-[#b8913f] bg-gradient-to-r from-[#b8913f] via-[#c5a059] to-[#9a7530] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.25em] text-white shrink-0 whitespace-nowrap shadow-[0_4px_24px_rgba(184,145,63,0.30)] hover:shadow-[0_6px_36px_rgba(184,145,63,0.45)] transition-all duration-300"
                  >
                    <span>Book Consultation</span>
                    <ArrowRight size={14} className="shrink-0" />
                  </Link>
                </motion.div>
              </div>
            </div>

            <GalleryLightbox />
          </div>
        </Section>

        {/* ── SPA EXPERIENCE TIMELINE ────────────────────────────────── */}
        <Section id="ritual" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16 min-w-0 section-contain">
          <SpaExperienceTimeline />
        </Section>

        {/* ── TESTIMONIALS ───────────────────────────────────────────── */}
        <Section id="reviews" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-24 min-w-0 section-contain">
          <TestimonialsCarousel />
        </Section>

        {/* ── FAQ ────────────────────────────────────────────────────── */}
        <Section id="faq" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-24 min-w-0 section-contain">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div className="min-w-0 luxury-text-contain text-center lg:text-left">
              <div className="badge-label">Questions & Answers</div>
              <h2 className="mt-3 font-display section-headline text-[#2c1f0e] text-balance">
                Frequently Asked{" "}
                <span className="gradient-gold-text">Questions</span>
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4a3520]/80 text-pretty">
                Everything you need to know about our reservation process, OTP verification, service tiers, and salon policies.
              </p>
            </div>
            <FAQAccordion />
          </div>
        </Section>

        {/* ── CONTACT & LOCATION ─────────────────────────────────────── */}
        <Section id="contact" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-24 min-w-0 section-contain">
          <div className="grid gap-10 rounded-[2.5rem] border border-[#c5a059]/25 bg-white/90 p-7 sm:p-10 shadow-[0_25px_70px_rgba(74,53,32,0.06)] backdrop-blur-2xl lg:grid-cols-[0.95fr_1.05fr] lg:p-12">
            <div className="min-w-0 luxury-text-contain text-center lg:text-left">
              <div className="badge-label">Contact & Location</div>
              <h2 className="mt-3 font-display section-headline text-[#2c1f0e] text-balance">
                Visit or Reach Our{" "}
                <span className="gradient-gold-text">Concierge</span>
              </h2>

              <div className="mt-8 space-y-3.5 text-sm text-[#4a3520]">
                {[
                  { href: "tel:+919710060068", icon: PhoneCall, text: "+91 9710060068" },
                  { href: "tel:+918198831247", icon: PhoneCall, text: "+91 81988 31247" },
                  { href: "mailto:deol12309@gmail.com", icon: Mail, text: "deol12309@gmail.com" },
                  { href: "https://wa.me/919710060068", icon: MessageCircle, text: "WhatsApp Concierge", external: true },
                ].map(({ href, icon: Icon, text, external }) => (
                  <a
                    key={text}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer" : undefined}
                    className="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-3.5 rounded-[1.4rem] border border-[#c5a059]/20 bg-[#faf5ee]/90 p-4 transition hover:border-[#c5a059]/45 hover:bg-[#f5ede0] hover:shadow-[0_8px_30px_rgba(184,145,63,0.10)] min-w-0 text-center sm:text-left"
                  >
                    <Icon size={16} className="text-[#b8913f] shrink-0" />
                    <span className="truncate font-medium text-[#2c1f0e]">{text}</span>
                  </a>
                ))}

                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3.5 rounded-[1.4rem] border border-[#c5a059]/20 bg-[#faf5ee]/90 p-4 min-w-0 text-center sm:text-left">
                  <MapPin size={16} className="mt-1 text-[#b8913f] shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-[#2c1f0e]">Salon Address</div>
                    <div className="mt-1 text-xs break-words leading-relaxed text-pretty text-[#4a3520]/75">{salonAddressLine}</div>
                    <a href={salonMapsSearchUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#b8913f] hover:text-[#9a7530] transition-colors">
                      Open Google Maps
                    </a>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3.5 rounded-[1.4rem] border border-[#c5a059]/20 bg-[#faf5ee]/90 p-4 min-w-0 text-center sm:text-left">
                  <Clock3 size={16} className="mt-1 text-[#b8913f] shrink-0" />
                  <div>
                    <div className="font-semibold text-[#2c1f0e]">Working Hours</div>
                    <div className="mt-1 text-xs leading-relaxed text-[#4a3520]/75">Monday – Saturday: 10:00 AM to 8:00 PM</div>
                  </div>
                </div>
              </div>

              <div className="mt-8 overflow-hidden rounded-[1.6rem] border border-[#c5a059]/20 shadow-md">
                <iframe
                  title="Dazzling Beauty Salon Location"
                  src={salonMapsEmbedUrl}
                  className="h-64 w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Contact Form */}
            <div className="rounded-[2.25rem] border border-[#c5a059]/25 bg-[#faf5ee]/90 p-7 sm:p-9 self-start min-w-0 shadow-md luxury-text-contain text-center sm:text-left">
              <h3 className="font-display text-xl sm:text-2xl text-[#2c1f0e] font-medium">Send Us an Inquiry</h3>
              <p className="mt-2 text-xs sm:text-sm text-[#4a3520]/70">We respond to all consultation notes promptly.</p>

              <form className="mt-7 space-y-4" onSubmit={handleContactSubmit}>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full rounded-full border border-[#c5a059]/30 bg-white px-5 py-3.5 text-sm outline-none transition focus:border-[#b8913f] focus:ring-2 focus:ring-[#b8913f]/20 text-[#2c1f0e] placeholder-[#4a3520]/45"
                  value={contactForm.name}
                  onChange={(e) => setContactForm((v) => ({ ...v, name: e.target.value }))}
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full rounded-full border border-[#c5a059]/30 bg-white px-5 py-3.5 text-sm outline-none transition focus:border-[#b8913f] focus:ring-2 focus:ring-[#b8913f]/20 text-[#2c1f0e] placeholder-[#4a3520]/45"
                  value={contactForm.email}
                  onChange={(e) => setContactForm((v) => ({ ...v, email: e.target.value }))}
                />
                <textarea
                  placeholder="How can we tailor your visit?"
                  className="min-h-32 w-full rounded-[1.4rem] border border-[#c5a059]/30 bg-white px-5 py-4 text-sm outline-none transition focus:border-[#b8913f] focus:ring-2 focus:ring-[#b8913f]/20 resize-none text-[#2c1f0e] placeholder-[#4a3520]/45"
                  value={contactForm.message}
                  onChange={(e) => setContactForm((v) => ({ ...v, message: e.target.value }))}
                />
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-luxury w-full inline-flex items-center justify-center gap-2.5 rounded-full border border-[#b8913f] bg-gradient-to-r from-[#b8913f] via-[#c5a059] to-[#9a7530] py-4 text-xs font-bold uppercase tracking-[0.25em] text-white shadow-[0_4px_24px_rgba(184,145,63,0.35)] hover:shadow-[0_6px_36px_rgba(184,145,63,0.50)] transition-all duration-300"
                >
                  <span>Send Inquiry</span>
                  <ArrowRight size={14} className="shrink-0" />
                </motion.button>
                {contactError && <div className="text-xs text-red-500 font-medium text-center">{contactError}</div>}
                {contactSubmitted && <div className="text-xs font-semibold text-emerald-700 text-center">Thank you. Our concierge will reach out shortly.</div>}
              </form>
            </div>
          </div>
        </Section>
      </main>

      {/* ── FOOTER ─────────────────────────────────────────────────── */}
      <footer className="border-t border-[#c5a059]/25 bg-[#faf5ee] w-full text-[#2c1f0e]">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-8 min-w-0">
          <div className="divider-gold-animated mb-12" />

          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between text-center lg:text-left">
            <div className="luxury-text-contain max-w-xs mx-auto lg:mx-0">
              <div className="flex items-center justify-center lg:justify-start gap-2.5 mb-3">
                <Sparkles size={14} className="text-[#b8913f]" />
                <div className="font-display font-semibold uppercase tracking-[0.28em] text-[#2c1f0e] text-sm">
                  Dazzling Beauty Salon
                </div>
              </div>
              <div className="text-[0.74rem] leading-[1.78] font-medium text-[#4a3520]/75 text-pretty">{salonAddressLine}</div>
              <div className="mt-2 text-[0.65rem] text-[#4a3520]/55 tracking-wide">Official Pricing · Verified Bookings · Samana, Punjab</div>
            </div>

            <div className="flex flex-wrap justify-center lg:justify-end gap-5 sm:gap-7">
              {[
                ["About", "#about"],
                ["Services", "#services"],
                ["3D Skin Lab", "/skin"],
                ["Booking", "/booking"],
                ["Privacy Policy", "/privacy"],
                ["Terms", "/terms"],
                ["Admin", "/admin"],
              ].map(([label, href]) => (
                <Link
                  key={href}
                  href={href}
                  className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[#4a3520]/75 hover:text-[#b8913f] transition-colors duration-300"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>

          <div className="divider-gold-animated mt-10 mb-6" />
          <div className="text-center text-[0.63rem] text-[#4a3520]/55 tracking-wider">
            © {new Date().getFullYear()} Dazzling Beauty Salon · Samana, Punjab · All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
