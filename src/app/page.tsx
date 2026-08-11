"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Clock3,
  Camera,
  Mail,
  MapPin,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Menu,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import BookingForm from "@/components/booking-form";
import CursorGlow from "@/components/cursor-glow";
import HeroScene from "@/components/hero-scene";
import MagneticButton from "@/components/magnetic-button";

type ServiceItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

type GalleryItem = {
  title: string;
  subtitle: string;
  accent: string;
};

type TestimonialItem = {
  
  quote: string;
  name: string;
  role: string;
};

const services: ServiceItem[] = [
  { title: "Bridal Makeup", description: "A luminous couture finish crafted for the most precious moment.", icon: Sparkles },
  { title: "Hair Smoothening", description: "Silken movement and polished finish with salon-grade precision.", icon: Sparkles },
  { title: "Hydra Facial", description: "A gentle glow ritual with clinical comfort and lasting hydration.", icon: Sparkles },
  { title: "Airbrush Makeup", description: "Weightless perfection with immaculate skin texture and finish.", icon: Sparkles },
  { title: "Keratin", description: "A smoothing treatment that leaves hair refined, resilient, and radiant.", icon: Sparkles },
  { title: "Luxury Facial", description: "Modern skincare with ritualistic calm and visible radiance.", icon: Sparkles },
];

const galleryItems: GalleryItem[] = [
  { title: "Metallic Palette", subtitle: "Champagne gold finish", accent: "from-[#d4af37]/70 to-[#f7d6dc]/40" },
  { title: "Rose Gold Tools", subtitle: "Editorial precision", accent: "from-[#b76e79]/60 to-[#fff8f2]/30" },
  { title: "Crystal Mirror", subtitle: "Studio reflection", accent: "from-[#dadada]/70 to-[#f7d6dc]/30" },
  { title: "Serum Ritual", subtitle: "Elevated skincare", accent: "from-[#efd9ce]/80 to-[#faf9f6]/30" },
  { title: "Satin Essentials", subtitle: "Soft luxury texture", accent: "from-[#f7d6dc]/70 to-[#fff8f2]/40" },
  { title: "Marble Sculpture", subtitle: "Quiet opulence", accent: "from-[#111111]/70 to-[#d4af37]/30" },
];

const testimonials: TestimonialItem[] = [
  { quote: "Every detail felt like a luxury campaign. The finish was impeccable and the experience unforgettable.", name: "Aditi M.", role: "Bridal Client" },
  { quote: "Polished, calm, and exquisitely tailored. The salon feels like a private couture atelier.", name: "Naina S.", role: "Luxury Facial Guest" },
  { quote: "The results speak for themselves—radiant skin, smooth texture, and effortless glamour.", name: "Kavya R.", role: "Party Makeup Client" },
];

const navItems = [
  { title: "About", href: "#about" },
  { title: "Services", href: "#services" },
  { title: "Gallery", href: "#gallery" },
  { title: "Booking", href: "#booking" },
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
    const timer = window.setTimeout(() => setLoading(false), 1200);
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("section[id]"));
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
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

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      setContactError("Please fill in your name, email, and message to start a consultation.");
      return;
    }

    setContactSubmitted(true);
    setContactError("");
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_#fff8f2,_#faf9f6)]">
        <div className="rounded-full border border-[#d4af37]/60 bg-white/80 px-8 py-4 text-center shadow-[0_25px_60px_rgba(17,17,17,0.12)] backdrop-blur-xl">
          <div className="text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-[#b76e79]">Dazzling Beauty Salon</div>
          <div className="mt-2 text-sm text-[#1a1a1a]">Preparing your luxury experience</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,_#faf9f6_0%,_#fff8f2_45%,_#f7d6dc_100%)] text-[#111111]">
      <CursorGlow />
      <header className="sticky top-0 z-50 border-b border-white/50 bg-[rgba(250,249,246,0.74)] backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#home" className="text-[0.7rem] font-semibold uppercase tracking-[0.4em] text-[#111111]">
            Dazzling Beauty Salon
          </a>
          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`text-sm transition ${activeSection === item.href.replace("#", "") ? "font-semibold text-[#b76e79]" : "text-[#111111]/80 hover:text-[#b76e79]"}`}
              >
                {item.title}
              </a>
            ))}
          </nav>
          <button className="rounded-full border border-[#111111]/10 p-2 text-[#111111] md:hidden" onClick={() => setMobileMenuOpen((value) => !value)}>
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
        {mobileMenuOpen ? (
          <div className="border-t border-white/60 bg-white/80 px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3">
              {navItems.map((item) => (
                <a key={item.href} href={item.href} className="text-sm text-[#111111]" onClick={() => setMobileMenuOpen(false)}>
                  {item.title}
                </a>
              ))}
            </div>
          </div>
        ) : null}
      </header>

      <main>
        <section id="home" className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-2xl self-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/50 bg-white/70 px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.35em] text-[#b76e79] shadow-[0_12px_35px_rgba(17,17,17,0.08)]">
              <Sparkles size={14} />
              Luxury Beauty Begins Here
            </div>
            <h1 className="mt-6 font-display text-5xl leading-[0.95] text-[#111111] sm:text-6xl lg:text-7xl">
              Curated beauty with cinematic calm.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#1a1a1a]/80">
              Experience immaculate beauty services delivered in a premium salon atmosphere built around precision, elegance, and modern luxury.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <MagneticButton href="#booking" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#111111] px-6 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#faf9f6]">
                Book Your Appointment
                <ArrowRight size={16} />
              </MagneticButton>
              <MagneticButton href="#services" className="inline-flex items-center justify-center gap-2 rounded-full border border-[#111111]/15 bg-white/70 px-6 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#111111] backdrop-blur-xl">
                Explore Services
              </MagneticButton>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3 rounded-[1.5rem] border border-[#e7d8c7] bg-[#fffaf4]/70 px-4 py-3 text-sm text-[#1a1a1a]/80 backdrop-blur">
              <MapPin size={16} className="text-[#b76e79]" />
              <span>{salonAddressLine}</span>
              <a href={salonMapsSearchUrl} target="_blank" rel="noreferrer" className="ml-1 font-semibold uppercase tracking-[0.25em] text-[#b76e79]">
                Get Directions
              </a>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                ["24/7", "Concierge assistance"],
                ["Luxury", "Equipment-only styling"],
                ["Trusted", "Premium clientele"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-[1.25rem] border border-white/70 bg-white/70 p-4 shadow-[0_16px_40px_rgba(17,17,17,0.07)]">
                  <div className="font-display text-xl text-[#111111]">{value}</div>
                  <div className="mt-1 text-sm text-[#1a1a1a]/70">{label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.12 }} className="self-center">
            <HeroScene />
          </motion.div>
        </section>

        <section id="about" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-16">
          <div className="rounded-[2.5rem] border border-white/70 bg-white/65 p-8 shadow-[0_30px_80px_rgba(17,17,17,0.08)] backdrop-blur-2xl lg:p-12">
            <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
              <div>
                <div className="text-[0.7rem] font-semibold uppercase tracking-[0.35em] text-[#b76e79]">Our philosophy</div>
                <h2 className="mt-4 font-display text-3xl text-[#111111] sm:text-4xl">
                  An intimate salon experience shaped by quiet luxury.
                </h2>
                <p className="mt-4 text-lg leading-8 text-[#1a1a1a]/80">
                  From the first consultation to the final reveal, every detail is designed around calm luxury, elevated technique, and immaculate presentation. We blend premium beauty equipment, modern skincare science, and refined aesthetics to create a private, memorable experience.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  ["Precision-led excellence", "Every service is delivered with a tailored approach and premium finish."],
                  ["Modern luxury tools", "Our salon is curated with elegant, high-performance beauty equipment."],
                  ["Sterile & elevated", "Exceptional hygiene standards and a polished environment."],
                  ["Tailored to you", "A calm consultation, thoughtful styling, and lasting results."],
                ].map(([title, copy]) => (
                  <div key={title} className="rounded-[1.5rem] border border-[#e7d8c7] bg-[#fffaf4] p-5">
                    <div className="flex items-center gap-2 text-[#b76e79]">
                      <ShieldCheck size={16} />
                      <span className="text-sm font-semibold uppercase tracking-[0.25em]">Luxury</span>
                    </div>
                    <h3 className="mt-3 font-display text-xl text-[#111111]">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#1a1a1a]/75">{copy}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-16">
          <div className="max-w-3xl">
            <div className="text-[0.7rem] font-semibold uppercase tracking-[0.35em] text-[#b76e79]">Premium services</div>
            <h2 className="mt-4 font-display text-3xl text-[#111111] sm:text-4xl">
              Beauty rituals designed for a polished, unforgettable finish.
            </h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.article
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="group rounded-[2rem] border border-white/70 bg-white/70 p-6 shadow-[0_20px_50px_rgba(17,17,17,0.07)] backdrop-blur-xl"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[linear-gradient(135deg,_rgba(212,175,55,0.2),_rgba(183,110,121,0.2))] text-[#b76e79]">
                    <Icon size={20} />
                  </div>
                  <h3 className="mt-6 font-display text-2xl text-[#111111]">{service.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#1a1a1a]/75">{service.description}</p>
                  <div className="mt-8 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.3em] text-[#111111]/70">
                    <span>Luxury service</span>
                    <ArrowRight size={16} className="transition group-hover:translate-x-1" />
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        <section id="gallery" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-16">
          <div className="rounded-[2.5rem] border border-white/70 bg-[rgba(255,248,242,0.85)] p-8 shadow-[0_30px_80px_rgba(17,17,17,0.08)] backdrop-blur-2xl lg:p-12">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <div className="text-[0.7rem] font-semibold uppercase tracking-[0.35em] text-[#b76e79]">Gallery</div>
                <h2 className="mt-4 font-display text-3xl text-[#111111] sm:text-4xl">
                  A curated collection of product-forward luxury details.
                </h2>
              </div>
              <a href="#booking" className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.25em] text-[#111111]">
                Book a consultation
                <ArrowRight size={16} />
              </a>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {galleryItems.map((item, index) => (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="rounded-[1.75rem] border border-[#e7d8c7] bg-white/80 p-5"
                >
                  <div className={`h-40 rounded-[1.25rem] bg-gradient-to-br ${item.accent} p-5`}>
                    <div className="flex h-full items-end justify-between rounded-[1rem] border border-white/70 bg-white/30 p-4">
                      <div>
                        <div className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-[#111111]">Luxury object</div>
                        <div className="mt-1 font-display text-xl text-[#111111]">{item.title}</div>
                      </div>
                      <div className="h-12 w-12 rounded-full border border-white/70 bg-white/60" />
                    </div>
                  </div>
                  <p className="mt-4 text-sm uppercase tracking-[0.28em] text-[#b76e79]">{item.subtitle}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="booking" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-[2.5rem] border border-white/70 bg-[linear-gradient(135deg,_rgba(255,248,242,0.95),_rgba(250,249,246,0.9))] p-8 shadow-[0_30px_80px_rgba(17,17,17,0.08)] backdrop-blur-2xl">
              <div className="text-[0.7rem] font-semibold uppercase tracking-[0.35em] text-[#b76e79]">Booking</div>
              <h2 className="mt-4 font-display text-3xl text-[#111111] sm:text-4xl">
                Reserve a tailored appointment at your convenience.
              </h2>
              <p className="mt-4 text-lg leading-8 text-[#1a1a1a]/80">
                Select your preferred service and time slot; our concierge will confirm your appointment with care and clarity.
              </p>
              <div className="mt-8 space-y-4">
                {[
                  ["Private consultation", "A thoughtful pre-service consultation for your desired look."],
                  ["Flexible timing", "Appointments available across the day with refined pacing."],
                  ["Premium confirmation", "You will receive a luxury booking summary after submission."],
                ].map(([title, copy]) => (
                  <div key={title} className="flex gap-3 rounded-[1.25rem] border border-[#e7d8c7] bg-white/70 p-4">
                    <div className="mt-0.5 rounded-full bg-[#f7d6dc] p-2 text-[#b76e79]">
                      <Sparkles size={14} />
                    </div>
                    <div>
                      <div className="font-semibold text-[#111111]">{title}</div>
                      <div className="mt-1 text-sm leading-7 text-[#1a1a1a]/70">{copy}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <BookingForm />
          </div>
        </section>

        <section id="testimonials" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-16">
          <div className="max-w-3xl">
            <div className="text-[0.7rem] font-semibold uppercase tracking-[0.35em] text-[#b76e79]">Testimonials</div>
            <h2 className="mt-4 font-display text-3xl text-[#111111] sm:text-4xl">
              Quiet luxury, unmistakably felt in every appointment.
            </h2>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <motion.article
                key={testimonial.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="rounded-[2rem] border border-white/70 bg-white/70 p-6 shadow-[0_20px_50px_rgba(17,17,17,0.07)] backdrop-blur-xl"
              >
                <div className="text-xl leading-8 text-[#1a1a1a]/80">“{testimonial.quote}”</div>
                <div className="mt-6 font-semibold text-[#111111]">{testimonial.name}</div>
                <div className="text-sm text-[#b76e79]">{testimonial.role}</div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-16">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "BeautySalon",
                name: "Dazzling Beauty Salon",
                url: "https://www.dazzlingbeautysalon.com",
                telephone: "+91-9710060068",
                email: "deol12309@gmail.com",
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "Samana Rural",
                  addressLocality: "Samana",
                  addressRegion: "Punjab",
                  postalCode: "147101",
                  addressCountry: "India"
                },
                geo: {
                  "@type": "GeoCoordinates",
                  latitude: 30.1735,
                  longitude: 76.221
                },
                openingHoursSpecification: [
                  {
                    "@type": "OpeningHoursSpecification",
                    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                    opens: "10:00",
                    closes: "20:00"
                  }
                ]
              })
            }}
          />
          <div className="grid gap-8 rounded-[2.5rem] border border-white/70 bg-white/65 p-8 shadow-[0_30px_80px_rgba(17,17,17,0.08)] backdrop-blur-2xl lg:grid-cols-[0.95fr_1.05fr] lg:p-12">
            <div>
              <div className="text-[0.7rem] font-semibold uppercase tracking-[0.35em] text-[#b76e79]">Contact</div>
              <h2 className="mt-4 font-display text-3xl text-[#111111] sm:text-4xl">
                Reach our concierge for appointments and inquiries.
              </h2>
              <div className="mt-8 space-y-4 text-[#1a1a1a]/80">
                <a href="tel:+919710060068" className="flex items-center gap-3 rounded-[1.25rem] border border-[#e7d8c7] bg-[#fffaf4] p-4">
                  <PhoneCall size={18} className="text-[#b76e79]" />
                  <span>+91 9710060068</span>
                </a>
                <a href="mailto:deol12309@gmail.com" className="flex items-center gap-3 rounded-[1.25rem] border border-[#e7d8c7] bg-[#fffaf4] p-4">
                  <Mail size={18} className="text-[#b76e79]" />
                  <span>deol12309@gmail.com</span>
                </a>
                <a href="https://wa.me/919710060068" target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-[1.25rem] border border-[#e7d8c7] bg-[#fffaf4] p-4">
                  <MessageCircle size={18} className="text-[#b76e79]" />
                  <span>WhatsApp concierge</span>
                </a>
                <div className="flex items-start gap-3 rounded-[1.25rem] border border-[#e7d8c7] bg-[#fffaf4] p-4">
                  <MapPin size={18} className="mt-1 text-[#b76e79]" />
                  <div className="flex-1">
                    <div>Luxury salon address</div>
                    <div className="mt-1 text-sm">{salonAddressLine}</div>
                    <a href={salonMapsSearchUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.25em] text-[#b76e79]">
                      Get Directions
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-[1.25rem] border border-[#e7d8c7] bg-[#fffaf4] p-4">
                  <Clock3 size={18} className="mt-1 text-[#b76e79]" />
                  <div>
                    <div>Business hours</div>
                    <div className="mt-1 text-sm">Mon–Sat · 10:00 AM to 8:00 PM</div>
                  </div>
                </div>
              </div>
              <div className="mt-8 overflow-hidden rounded-[1.5rem] border border-[#e7d8c7]">
                <iframe
                  title="Dazzling Beauty Salon location"
                  src={salonMapsEmbedUrl}
                  className="h-64 w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <div className="rounded-[2rem] border border-[#e7d8c7] bg-[#fffaf4] p-6">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-[#b76e79] transition hover:text-[#111111]"
              >
                <Camera size={16} />
                Instagram concierge
              </a>
              <h3 className="mt-4 font-display text-2xl text-[#111111]">Drop us a note, and we will respond with care.</h3>
              <form className="mt-6 space-y-4" onSubmit={handleContactSubmit}>
                <input
                  className="w-full rounded-full border border-[#e7d8c7] bg-white px-4 py-3 outline-none transition focus:border-[#b76e79]"
                  placeholder="Your name"
                  value={contactForm.name}
                  onChange={(event) => setContactForm((value) => ({ ...value, name: event.target.value }))}
                />
                <input
                  className="w-full rounded-full border border-[#e7d8c7] bg-white px-4 py-3 outline-none transition focus:border-[#b76e79]"
                  placeholder="Your email"
                  value={contactForm.email}
                  onChange={(event) => setContactForm((value) => ({ ...value, email: event.target.value }))}
                />
                <textarea
                  className="min-h-32 w-full rounded-[1.25rem] border border-[#e7d8c7] bg-white px-4 py-3 outline-none transition focus:border-[#b76e79]"
                  placeholder="How can we tailor your visit?"
                  value={contactForm.message}
                  onChange={(event) => setContactForm((value) => ({ ...value, message: event.target.value }))}
                />
                <MagneticButton type="submit" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#111111] px-5 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#faf9f6]">
                  Send inquiry
                  <ArrowRight size={16} />
                </MagneticButton>
                {contactError ? <div className="text-sm text-[#b76e79]">{contactError}</div> : null}
                {contactSubmitted ? <div className="text-sm text-[#111111]">Thank you. Our concierge will reach out shortly.</div> : null}
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/60 bg-[rgba(250,249,246,0.82)]">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 text-sm text-[#1a1a1a]/75 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <div className="font-semibold uppercase tracking-[0.3em] text-[#111111]">Dazzling Beauty Salon</div>
            <div className="mt-2">Luxury beauty services crafted with precision, calm, and elegance.</div>
            <div className="mt-2">{salonAddressLine}</div>
          </div>
          <div className="flex flex-wrap gap-4">
            <a href="#about" className="transition hover:text-[#b76e79]">About</a>
            <a href="#services" className="transition hover:text-[#b76e79]">Services</a>
            <a href="#booking" className="transition hover:text-[#b76e79]">Booking</a>
            <a href="mailto:deol12309@gmail.com" className="transition hover:text-[#b76e79]">Contact</a>
          </div>
        </div>
      </footer>

      <div className="fixed bottom-4 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/70 bg-[rgba(250,249,246,0.86)] px-4 py-3 shadow-[0_20px_45px_rgba(17,17,17,0.16)] backdrop-blur-xl sm:hidden">
        <a href="tel:+919710060068" className="text-[#111111]">
          <PhoneCall size={16} />
        </a>
        <a href="mailto:deol12309@gmail.com" className="text-[#111111]">
          <Mail size={16} />
        </a>
        <a href={salonMapsSearchUrl} target="_blank" rel="noreferrer" className="text-[#111111]">
          <MapPin size={16} />
        </a>
        <a href="#booking" className="rounded-full bg-[#111111] px-3 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-[#faf9f6]">
          Book
        </a>
      </div>
    </div>
  );
}
