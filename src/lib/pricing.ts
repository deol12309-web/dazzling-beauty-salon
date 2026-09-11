// Dazzling Beauty Salon — Server-Authoritative Pricing
// This is the ONLY source of truth for pricing.
// Frontend NEVER determines price — only service + package IDs are trusted.

export type ServiceId = "bridal" | "hair-smoothing" | "hydra-facial" | "airbrush" | "keratin" | "luxury-facial";
export type PackageId = "start" | "premium" | "exclusive";

export interface ServicePackage {
  id: PackageId;
  name: string;
  price: number; // INR rupees
}

export interface Service {
  id: ServiceId;
  name: string;
  description: string;
  longDescription: string;
  duration: string; // e.g. "2–3 hours"
  packages: ServicePackage[];
  videoUrl?: string;
}

// ──────────────────────────────────────────────────────────────────────────────
// OFFICIAL PRICING — DO NOT MODIFY
// Source: Dazzling Beauty Salon official price list
// ──────────────────────────────────────────────────────────────────────────────
export const SERVICES: Service[] = [
  {
    id: "bridal",
    name: "Bridal Makeup",
    videoUrl: "/videos/bridal-makeup.mp4",
    description: "A luminous couture finish crafted for the most precious moment.",
    longDescription:
      "Our signature bridal experience combines premium airbrush technology, long-wear luxury cosmetics, and a meticulous consultation to ensure you look and feel extraordinary from the first ritual to the final reveal. Every detail is tailored to your skin tone, style, and vision.",
    duration: "3–4 hours",
    packages: [
      { id: "start", name: "Start", price: 4999 },
      { id: "premium", name: "Premium", price: 6999 },
      { id: "exclusive", name: "Exclusive", price: 10000 },
    ],
  },
  {
    id: "hair-smoothing",
    name: "Hair Smoothing",
    videoUrl: "/videos/hair-smoothing.mp4",
    description: "Silken movement and polished finish with salon-grade precision.",
    longDescription:
      "Professional hair smoothing treatment using premium formulas that eliminate frizz, add brilliant shine, and maintain healthy hair structure. Results last up to 3–5 months with proper care.",
    duration: "2–3 hours",
    packages: [
      { id: "start", name: "Start", price: 2500 },
      { id: "premium", name: "Premium", price: 3500 },
      { id: "exclusive", name: "Exclusive", price: 5000 },
    ],
  },
  {
    id: "hydra-facial",
    name: "Hydra Facial",
    videoUrl: "/videos/hydra-facial.mp4",
    description: "A gentle glow ritual with clinical comfort and lasting hydration.",
    longDescription:
      "Advanced hydradermabrasion treatment that cleanses, exfoliates, extracts impurities, and infuses nourishing serums in one seamless session. Leaves skin visibly radiant, plump, and refreshed — with zero downtime.",
    duration: "60–90 minutes",
    packages: [
      { id: "start", name: "Start", price: 1500 },
      { id: "premium", name: "Premium", price: 2500 },
      { id: "exclusive", name: "Exclusive", price: 3399 },
    ],
  },
  {
    id: "airbrush",
    name: "Airbrush Makeup",
    videoUrl: "/videos/airbrush-treatment.mp4",
    description: "Weightless perfection with immaculate skin texture and finish.",
    longDescription:
      "Professional airbrush application delivers a flawless, photogenic finish that is featherlight yet fully camera-ready. Ideal for events, editorial looks, and any occasion where perfection is the only standard.",
    duration: "2–3 hours",
    packages: [
      { id: "start", name: "Start", price: 10000 },
      { id: "premium", name: "Premium", price: 17000 },
      { id: "exclusive", name: "Exclusive", price: 30000 },
    ],
  },
  {
    id: "keratin",
    name: "Keratin Treatment",
    videoUrl: "/videos/keratin.mp4",
    description: "A smoothing treatment that leaves hair refined, resilient, and radiant.",
    longDescription:
      "Premium keratin protein treatment that deeply conditions, smooths the hair cuticle, and reduces blow-dry time by up to 50%. Hair becomes manageable, glossy, and beautifully healthy-looking for months.",
    duration: "2–4 hours",
    packages: [
      { id: "start", name: "Start", price: 1500 },
      { id: "premium", name: "Premium", price: 2500 },
      { id: "exclusive", name: "Exclusive", price: 5000 },
    ],
  },
  {
    id: "luxury-facial",
    name: "Luxury Facial",
    videoUrl: "/videos/luxury-facial.mp4",
    description: "Modern skincare with ritualistic calm and visible radiance.",
    longDescription:
      "A bespoke facial experience combining advanced skincare science with indulgent ritual. Each session is customised to your skin concerns — whether brightening, firming, hydrating, or balancing — delivering visible results in a serene environment.",
    duration: "60–90 minutes",
    packages: [
      { id: "start", name: "Start", price: 500 },
      { id: "premium", name: "Premium", price: 2000 },
      { id: "exclusive", name: "Exclusive", price: 3500 },
    ],
  },
];

// ──────────────────────────────────────────────────────────────────────────────
// Lookup functions — server-side only
// ──────────────────────────────────────────────────────────────────────────────

export function getService(serviceId: string): Service | undefined {
  return SERVICES.find((s) => s.id === serviceId);
}

export function getPackage(serviceId: string, packageId: string): ServicePackage | undefined {
  const service = getService(serviceId);
  return service?.packages.find((p) => p.id === packageId);
}

/**
 * Get the trusted server-side price for a service + package combination.
 * Returns undefined if the combination is invalid.
 */
export function getTrustedPrice(serviceId: string, packageId: string): number | undefined {
  return getPackage(serviceId, packageId)?.price;
}

// Business hours
export const BUSINESS_HOURS = {
  openTime: "10:00",
  closeTime: "20:00",
  workingDays: [0, 1, 2, 3, 4, 5, 6], // Mon–Sun (0=Sun, 6=Sat — open every day)
  timeSlots: [
    "10:00", "10:30", "11:00", "11:30",
    "12:00", "12:30", "13:00", "13:30",
    "14:00", "14:30", "15:00", "15:30",
    "16:00", "16:30", "17:00", "17:30",
    "18:00", "18:30", "19:00", "19:30",
  ],
};

export function formatPrice(price: number): string {
  return `₹${price.toLocaleString("en-IN")}`;
}
