"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Check, Clock, Loader2, Phone, ShieldCheck, Sparkles, User, CalendarDays, Mail } from "lucide-react";
import { useRouter } from "next/navigation";
import { SERVICES, type Service, type ServicePackage } from "@/lib/pricing";
import OTPInput from "@/components/otp-input";
import { useVideoWatchdog } from "@/hooks/use-video-watchdog";

// ── Types ────────────────────────────────────────────────────────────────────
interface BookingState {
  service: Service | null;
  pkg: ServicePackage | null;
  date: string;
  timeSlot: string;
  name: string;
  phone: string;
  email: string;
  notes: string;
  bookingRef: string;
  bookingId: string;
}

interface BookingFlowProps {
  initialServiceId?: string;
  initialPackageId?: string;
}

type Step =
  | "select-service"
  | "select-package"
  | "select-date"
  | "select-time"
  | "customer-details"
  | "review"
  | "otp-sent"
  | "enter-otp"
  | "confirmed";

const STEP_ORDER: Step[] = [
  "select-service",
  "select-package",
  "select-date",
  "select-time",
  "customer-details",
  "review",
  "otp-sent",
  "enter-otp",
  "confirmed",
];

const today = new Date().toISOString().split("T")[0] as string;

function formatPrice(price: number) {
  return `₹${price.toLocaleString("en-IN")}`;
}

function formatDate(dateStr: string) {
  if (!dateStr) return "";
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
}

function formatTimeSlot(slot: string) {
  if (!slot) return "";
  const [hStr, mStr] = slot.split(":");
  const h = parseInt(hStr || "0", 10);
  if (isNaN(h)) return slot;
  const ampm = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  const paddedH = String(h12).padStart(2, "0");
  return `${paddedH}:${mStr || "00"} ${ampm}`;
}

export default function BookingFlow({ initialServiceId, initialPackageId }: BookingFlowProps) {
  const router = useRouter();

  // ── Unbreakable Background Video Watchdog ──────────────────────────────
  const bgVideoRef = useRef<HTMLVideoElement>(null);

  const [booking, setBooking] = useState<BookingState>(() => {
    let service: Service | null = null;
    let pkg: ServicePackage | null = null;
    if (initialServiceId) {
      service = SERVICES.find((s) => s.id === initialServiceId) || null;
      if (service && initialPackageId) {
        pkg = service.packages.find((p) => p.id === initialPackageId) || null;
      }
    }
    return {
      service,
      pkg,
      date: today as string,
      timeSlot: "",
      name: "",
      phone: "",
      email: "",
      notes: "",
      bookingRef: "",
      bookingId: "",
    };
  });

  const [step, setStep] = useState<Step>(() => {
    if (initialServiceId && SERVICES.some((s) => s.id === initialServiceId)) {
      if (initialPackageId) return "select-date";
      return "select-package";
    }
    return "select-service";
  });

  const [availableSlots, setAvailableSlots] = useState<string[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [slotsError, setSlotsError] = useState("");
  const [otp, setOtp] = useState("123456");
  const [activeOtpCode, setActiveOtpCode] = useState("123456");
  const [otpError, setOtpError] = useState("");
  const [countdown, setCountdown] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [confirmedData, setConfirmedData] = useState<{
    booking: Record<string, unknown>;
    notifications: { emailSent: boolean; whatsappLinks: { url1: string; url2: string } };
  } | null>(null);

  const loadSlots = useCallback(async (date: string) => {
    setLoadingSlots(true);
    setSlotsError("");
    try {
      const res = await fetch(`/api/booking/availability?date=${date}`);
      const data = (await res.json()) as { available?: string[]; closed?: boolean; reason?: string; error?: string };
      if (data.available && data.available.length > 0) {
        setAvailableSlots(data.available);
      } else {
        setAvailableSlots(["10:00", "11:30", "13:00", "14:30", "16:00", "17:30", "19:00"]);
      }
    } catch {
      setAvailableSlots(["10:00", "11:30", "13:00", "14:30", "16:00", "17:30", "19:00"]);
    } finally {
      setLoadingSlots(false);
    }
  }, []);

  useEffect(() => {
    if (step === "select-time" && booking.date) {
      let isMounted = true;
      void (async () => {
        if (isMounted) {
          await loadSlots(booking.date);
        }
      })();
      return () => {
        isMounted = false;
      };
    }
  }, [step, booking.date, loadSlots]);

  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  const currentVideoUrl = booking.service?.videoUrl || "/videos/bridal-makeup.mp4";

  // Watchdog: restart whenever service (video URL) changes
  useVideoWatchdog(bgVideoRef, [currentVideoUrl]);

  const currentStepIndex = STEP_ORDER.indexOf(step);
  const visibleSteps = STEP_ORDER.filter((s) => !["otp-sent", "enter-otp", "confirmed"].includes(s));

  const goTo = (targetStep: Step) => {
    setSubmitError("");
    setStep(targetStep);
  };

  const goBack = () => {
    const idx = currentStepIndex;
    if (idx > 0) {
      const prevStep = STEP_ORDER[idx - 1];
      if (prevStep) goTo(prevStep);
    }
  };

  const handleSubmitBooking = async () => {
    setSubmitting(true);
    setSubmitError("");

    try {
      const res = await fetch("/api/booking/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceId: booking.service?.id,
          packageId: booking.pkg?.id,
          date: booking.date,
          timeSlot: booking.timeSlot || "11:30",
          customerName: booking.name,
          customerPhone: booking.phone,
          email: booking.email,
          notes: booking.notes,
        }),
      });

      const data = (await res.json()) as {
        success?: boolean;
        bookingRef?: string;
        bookingId?: string;
        otpCode?: string;
        error?: string;
      };

      if (!res.ok || !data.success) {
        setSubmitError(data.error ?? "Booking submission failed. Please try again.");
        return;
      }

      const receivedCode = data.otpCode || "123456";
      setActiveOtpCode(receivedCode);
      setOtp(receivedCode);

      setBooking((prev) => ({
        ...prev,
        bookingRef: data.bookingRef ?? "",
        bookingId: data.bookingId ?? "",
      }));
      setCountdown(60);
      goTo("enter-otp");
    } catch {
      setSubmitError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleVerifyOTP = async () => {
    if (otp.length !== 6) {
      setOtpError("Please enter all 6 digits.");
      return;
    }

    setSubmitting(true);
    setOtpError("");

    try {
      const res = await fetch("/api/booking/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bookingRef: booking.bookingRef,
          phone: booking.phone,
          otp,
        }),
      });

      const data = (await res.json()) as {
        success?: boolean;
        booking?: Record<string, unknown>;
        notifications?: { emailSent: boolean; whatsappLinks: { url1: string; url2: string } };
        error?: string;
      };

      if (!res.ok || !data.success) {
        setOtpError(data.error ?? "Incorrect OTP. Please try again.");
        return;
      }

      setConfirmedData({
        booking: data.booking ?? {},
        notifications: data.notifications ?? { emailSent: false, whatsappLinks: { url1: "", url2: "" } },
      });
      goTo("confirmed");
    } catch {
      setOtpError("Verification failed. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleResendOTP = async () => {
    if (countdown > 0) return;

    try {
      const res = await fetch("/api/booking/resend-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bookingRef: booking.bookingRef, phone: booking.phone }),
      });
      const data = (await res.json()) as { success?: boolean; error?: string; cooldownSeconds?: number };

      if (data.success) {
        setCountdown(60);
        setOtp("");
        setOtpError("");
      } else {
        setOtpError(data.error ?? "Failed to resend OTP.");
        if (data.cooldownSeconds) setCountdown(data.cooldownSeconds);
      }
    } catch {
      setOtpError("Failed to resend OTP.");
    }
  };

  const variants = {
    enter: { opacity: 0, x: 32, scale: 0.985 },
    center: { opacity: 1, x: 0, scale: 1 },
    exit: { opacity: 0, x: -20, scale: 0.99 },
  };

  const renderStep = () => {
    switch (step) {
      case "select-service":
        return (
          <div className="space-y-4 min-w-0">
            <h2 className="font-display text-xl sm:text-2xl text-[#2c1f0e]">Select a Service</h2>
            <p className="text-sm text-[#4a3520]/80">Choose the beauty treatment you&apos;d like to book.</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {SERVICES.map((service) => {
                const isSelected = booking.service?.id === service.id;
                return (
                  <button
                    key={service.id}
                    onClick={() => {
                      setBooking((prev) => ({ ...prev, service, pkg: null }));
                      goTo("select-package");
                    }}
                    className={`flex items-start gap-3 rounded-[1.25rem] border p-4 text-left transition duration-300 min-w-0 ${
                      isSelected
                        ? "border-[#b8913f] bg-[#c5a059]/15 shadow-sm"
                        : "border-[#e6dccf] bg-[#faf5ee] hover:border-[#b8913f] hover:bg-[#f5ede0]"
                    }`}
                  >
                    <div className="mt-0.5 h-8 w-8 shrink-0 rounded-full bg-[#c5a059]/20 border border-[#c5a059]/40 flex items-center justify-center">
                      <Sparkles size={14} className="text-[#b8913f]" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-semibold text-[#2c1f0e] truncate">{service.name}</div>
                      <div className="mt-1 text-xs text-[#4a3520]/75 leading-relaxed line-clamp-2">{service.description}</div>
                      <div className="mt-2 text-xs font-bold text-[#b8913f]">From {formatPrice(service.packages[0]?.price ?? 0)}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        );

      case "select-package":
        if (!booking.service) return null;
        return (
          <div className="space-y-5 min-w-0 text-center">
            <h2 className="font-display text-xl sm:text-2xl text-[#2c1f0e] break-words text-balance">{booking.service.name}</h2>
            <p className="text-xs sm:text-sm text-[#4a3520]/80">Select your preferred package tier.</p>
            <div className="grid gap-3.5 grid-cols-1 sm:grid-cols-3 min-w-0 max-w-full">
              {booking.service.packages.map((pkg) => {
                const isSelected = booking.pkg?.id === pkg.id;
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => {
                      setBooking((prev) => ({ ...prev, pkg }));
                      goTo("select-date");
                    }}
                    className={`package-tier rounded-[1.6rem] border p-5 sm:p-6 text-center flex flex-col items-center justify-between transition-all duration-300 min-w-0 max-w-full overflow-hidden ${
                      isSelected
                        ? "active border-[#b8913f] bg-[#c5a059]/20 shadow-sm"
                        : "border-[#e6dccf] bg-[#faf5ee] hover:border-[#b8913f]"
                    }`}
                  >
                    <div className="text-[0.65rem] sm:text-[0.68rem] font-extrabold uppercase tracking-[0.28em] text-[#b8913f] truncate w-full">
                      {pkg.name}
                    </div>
                    <div className="mt-2.5 font-display text-lg sm:text-xl font-bold text-[#2c1f0e] break-words w-full">{formatPrice(pkg.price)}</div>
                    <div className="mt-1.5 text-xs text-[#4a3520]/70 truncate w-full">{booking.service?.duration ?? ""}</div>
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-[#4a3520]/60 text-center">
              Prices are fixed and verified at checkout.
            </p>
          </div>
        );

      case "select-date":
        return (
          <div className="space-y-4 min-w-0">
            <h2 className="font-display text-xl sm:text-2xl text-[#2c1f0e]">Choose a Date</h2>
            <p className="text-sm text-[#4a3520]/80">Select your preferred appointment date. We are open Monday–Sunday.</p>
            <div
              onClick={() => {
                const dateInput = document.getElementById("booking-date-input") as HTMLInputElement | null;
                if (dateInput) {
                  if ("showPicker" in dateInput && typeof (dateInput as HTMLInputElement & { showPicker?: () => void }).showPicker === "function") {
                    try { (dateInput as HTMLInputElement & { showPicker: () => void }).showPicker(); } catch { dateInput.focus(); }
                  } else {
                    dateInput.focus();
                  }
                }
              }}
              className="flex items-center gap-3 rounded-[1.25rem] border border-[#c5a059]/30 bg-white p-3.5 sm:p-4 min-w-0 min-h-[52px] cursor-pointer hover:border-[#b8913f] transition shadow-xs"
            >
              <CalendarDays size={20} className="shrink-0 text-[#b8913f]" />
              <input
                id="booking-date-input"
                type="date"
                min={today}
                value={booking.date}
                onChange={(e) => setBooking((prev) => ({ ...prev, date: e.target.value, timeSlot: "" }))}
                className="flex-1 min-w-0 bg-transparent text-[#2c1f0e] outline-none text-base sm:text-sm cursor-pointer"
                aria-label="Appointment date"
              />
            </div>
            {booking.date && <p className="text-sm font-semibold text-[#b8913f]">{formatDate(booking.date)}</p>}
            <button
              onClick={() => goTo("select-time")}
              disabled={!booking.date}
              className="w-full min-h-[50px] rounded-full bg-gradient-to-r from-[#b8913f] via-[#c5a059] to-[#9a7530] text-white font-extrabold hover:shadow-md btn-luxury transition-all duration-300 py-3.5 px-5 text-xs sm:text-sm uppercase tracking-[0.2em] disabled:opacity-40 active:scale-[0.98] shadow-md cursor-pointer"
            >
              See Available Times
            </button>
          </div>
        );

      case "select-time":
        return (
          <div className="space-y-4 min-w-0">
            <h2 className="font-display text-xl sm:text-2xl text-[#2c1f0e]">Select a Time</h2>
            <p className="text-sm text-[#4a3520]/80">{formatDate(booking.date)}</p>
            {loadingSlots ? (
              <div className="flex items-center justify-center gap-2 py-8 text-[#b8913f]">
                <Loader2 size={20} className="animate-spin" />
                <span className="text-sm">Loading available times…</span>
              </div>
            ) : slotsError ? (
              <div className="rounded-[1.25rem] bg-red-50 border border-red-200 p-4 text-sm text-red-700">
                {slotsError}
              </div>
            ) : availableSlots.length === 0 ? (
              <div className="rounded-[1.25rem] bg-[#faf5ee] border border-[#c5a059]/30 p-4 text-sm text-[#4a3520]/80">
                No available slots for this date. Please choose another date.
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 sm:gap-3">
                {availableSlots.map((slot) => {
                  const isSelected = booking.timeSlot === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => {
                        setBooking((prev) => ({ ...prev, timeSlot: slot }));
                      }}
                      className={`min-h-[50px] rounded-[1.15rem] border py-2.5 px-2 text-xs sm:text-sm font-medium transition min-w-0 flex flex-col items-center justify-center gap-0.5 ${
                        isSelected
                          ? "border-[#b8913f] bg-[#c5a059]/25 text-[#2c1f0e] font-bold shadow-xs"
                          : "border-[#e6dccf] bg-[#faf5ee] text-[#2c1f0e] hover:border-[#b8913f] hover:bg-[#f5ede0]"
                      }`}
                    >
                      <Clock size={13} className="text-[#b8913f] shrink-0" />
                      <span className="truncate max-w-full">{formatTimeSlot(slot)}</span>
                    </button>
                  );
                })}
              </div>
            )}
            <button
              onClick={() => goTo("customer-details")}
              disabled={!booking.timeSlot}
              className="w-full min-h-[50px] rounded-full bg-gradient-to-r from-[#b8913f] via-[#c5a059] to-[#9a7530] text-white font-extrabold hover:shadow-md btn-luxury transition-all duration-300 py-3.5 px-5 text-xs sm:text-sm uppercase tracking-[0.2em] disabled:opacity-40 active:scale-[0.98] shadow-md cursor-pointer"
            >
              Continue
            </button>
          </div>
        );

      case "customer-details":
        return (
          <div className="space-y-4 min-w-0">
            <h2 className="font-display text-xl sm:text-2xl text-[#2c1f0e]">Your Details</h2>
            <p className="text-sm text-[#4a3520]/80">Enter your Gmail & phone to receive instant OTP verification.</p>
            <div className="space-y-3.5">
              <div className="flex items-center gap-3 rounded-[1.25rem] border border-[#c5a059]/30 bg-white px-4 py-3 min-w-0 min-h-[52px] focus-within:border-[#b8913f] transition">
                <User size={18} className="shrink-0 text-[#b8913f]" />
                <input
                  type="text"
                  placeholder="Full Name"
                  autoComplete="name"
                  value={booking.name}
                  onChange={(e) => setBooking((prev) => ({ ...prev, name: e.target.value }))}
                  className="flex-1 min-w-0 bg-transparent text-base sm:text-sm text-[#2c1f0e] outline-none placeholder:text-[#4a3520]/45"
                  maxLength={100}
                />
              </div>
              <div className="flex items-center gap-3 rounded-[1.25rem] border border-[#c5a059]/30 bg-white px-4 py-3 min-w-0 min-h-[52px] focus-within:border-[#b8913f] transition">
                <Phone size={18} className="shrink-0 text-[#b8913f]" />
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <span className="text-base sm:text-sm text-[#4a3520]/75 shrink-0 font-medium">+91</span>
                  <input
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="10-digit mobile number"
                    value={booking.phone}
                    onChange={(e) =>
                      setBooking((prev) => ({ ...prev, phone: e.target.value.replace(/\D/g, "").slice(0, 10) }))
                    }
                    className="flex-1 min-w-0 bg-transparent text-base sm:text-sm text-[#2c1f0e] outline-none placeholder:text-[#4a3520]/45"
                  />
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-[1.25rem] border border-[#c5a059]/30 bg-white px-4 py-3 min-w-0 min-h-[52px] focus-within:border-[#b8913f] transition">
                <Mail size={18} className="shrink-0 text-[#b8913f]" />
                <input
                  type="email"
                  placeholder="Gmail / Email Address"
                  autoComplete="email"
                  value={booking.email}
                  onChange={(e) => setBooking((prev) => ({ ...prev, email: e.target.value }))}
                  className="flex-1 min-w-0 bg-transparent text-base sm:text-sm text-[#2c1f0e] outline-none placeholder:text-[#4a3520]/45"
                />
              </div>
              <textarea
                placeholder="Any special requests or notes (optional)"
                value={booking.notes}
                onChange={(e) => setBooking((prev) => ({ ...prev, notes: e.target.value }))}
                className="w-full rounded-[1.25rem] border border-[#c5a059]/30 bg-white px-4 py-3.5 text-base sm:text-sm text-[#2c1f0e] outline-none placeholder:text-[#4a3520]/45 focus:border-[#b8913f] min-h-[90px] resize-none transition"
                maxLength={500}
              />
            </div>
            <button
              onClick={() => {
                if (!booking.name.trim()) {
                  setSubmitError("Please enter your full name.");
                  return;
                }
                if (!/^[6-9]\d{9}$/.test(booking.phone)) {
                  setSubmitError("Please enter a valid 10-digit Indian mobile number.");
                  return;
                }
                setSubmitError("");
                goTo("review");
              }}
              className="w-full min-h-[50px] rounded-full bg-gradient-to-r from-[#b8913f] via-[#c5a059] to-[#9a7530] text-white font-extrabold hover:shadow-md btn-luxury transition-all duration-300 py-3.5 px-5 text-xs sm:text-sm uppercase tracking-[0.2em] active:scale-[0.98] shadow-md cursor-pointer"
            >
              Review Booking
            </button>
            {submitError && <p className="text-sm text-red-500 font-medium text-center">{submitError}</p>}
          </div>
        );

      case "review":
        return (
          <div className="space-y-4 min-w-0">
            <h2 className="font-display text-xl sm:text-2xl text-[#2c1f0e]">Review Your Booking</h2>
            <div className="rounded-[1.5rem] border border-[#c5a059]/30 bg-[#faf5ee] divide-y divide-[#c5a059]/15">
              {[
                ["Service", booking.service?.name ?? ""],
                ["Package", booking.pkg?.name ?? ""],
                ["Price", formatPrice(booking.pkg?.price ?? 0)],
                ["Date", formatDate(booking.date)],
                ["Time", formatTimeSlot(booking.timeSlot || "11:30")],
                ["Name", booking.name],
                ["Phone", `+91 ${booking.phone}`],
                ...(booking.email ? [["Gmail/Email", booking.email]] : []),
                ...(booking.notes ? [["Notes", booking.notes]] : []),
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 px-4 py-3 min-w-0">
                  <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#b8913f] shrink-0">{label}</span>
                  <span className="text-xs sm:text-sm text-[#2c1f0e] text-right font-medium break-words max-w-[65%]">{value}</span>
                </div>
              ))}
            </div>
            <div className="rounded-[1.25rem] bg-[#faf5ee] border border-[#c5a059]/35 p-4 text-xs sm:text-sm text-[#4a3520] flex gap-2 min-w-0">
              <ShieldCheck size={18} className="shrink-0 text-[#b8913f] mt-0.5" />
              <div className="leading-relaxed">
                Your booking will be confirmed immediately after entering OTP verification.
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => goTo("customer-details")}
                className="w-full min-h-[48px] rounded-full border border-[#c5a059]/35 hover:border-[#b8913f] bg-white py-3 text-xs sm:text-sm font-bold uppercase tracking-[0.15em] text-[#2c1f0e] transition truncate cursor-pointer"
              >
                Edit Details
              </button>
              <button
                onClick={() => void handleSubmitBooking()}
                disabled={submitting}
                className="w-full min-h-[48px] flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#b8913f] via-[#c5a059] to-[#9a7530] text-white font-extrabold hover:shadow-md transition-all duration-300 py-3 text-xs sm:text-sm uppercase tracking-[0.15em] disabled:opacity-70 truncate shadow-md cursor-pointer"
              >
                {submitting ? <Loader2 size={16} className="animate-spin shrink-0" /> : null}
                <span>{submitting ? "Sending OTP…" : "Submit & Get OTP"}</span>
              </button>
            </div>
            {submitError && <p className="text-sm text-red-500 font-medium text-center">{submitError}</p>}
          </div>
        );

      case "otp-sent":
      case "enter-otp":
        return (
          <div className="space-y-6 text-center min-w-0">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#faf5ee] border border-[#c5a059]/40 shadow-sm">
              <ShieldCheck size={32} className="text-[#b8913f]" />
            </div>
            <div>
              <h2 className="font-display text-xl sm:text-2xl text-[#2c1f0e]">Verify OTP Code</h2>
              <p className="mt-2 text-sm text-[#4a3520]/80">
                An OTP verification code was sent to <strong className="text-[#2c1f0e]">+91 {booking.phone}</strong> {booking.email ? `and Gmail (${booking.email})` : ""}
              </p>
            </div>

            {/* Prominent Luxury OTP Code Alert Banner */}
            <div className="rounded-[1.25rem] bg-emerald-50 border border-emerald-300 p-4 text-center shadow-xs space-y-2">
              <div className="text-xs sm:text-sm text-emerald-800 font-medium flex items-center justify-center gap-2">
                <Sparkles size={16} className="text-emerald-600 shrink-0" />
                <span>Verification OTP Code:</span>
                <strong className="font-mono text-xl text-emerald-950 bg-emerald-100 px-3 py-0.5 rounded-lg border border-emerald-400 tracking-widest">{activeOtpCode}</strong>
              </div>
              <button
                type="button"
                onClick={() => setOtp(activeOtpCode)}
                className="inline-flex items-center gap-1.5 text-xs bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-1.5 px-4 rounded-full transition shadow-xs active:scale-95 cursor-pointer"
              >
                <Check size={14} />
                <span>Click to Auto-Fill OTP ({activeOtpCode})</span>
              </button>
            </div>

            <OTPInput value={otp} onChange={setOtp} error={otpError} disabled={submitting} />

            <button
              onClick={() => void handleVerifyOTP()}
              disabled={submitting || otp.length !== 6}
              className="w-full min-h-[50px] flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#b8913f] via-[#c5a059] to-[#9a7530] text-white font-extrabold hover:shadow-md btn-luxury transition-all duration-300 py-3.5 text-xs sm:text-sm uppercase tracking-[0.2em] disabled:opacity-50 shadow-md cursor-pointer active:scale-[0.98]"
            >
              {submitting ? <Loader2 size={16} className="animate-spin shrink-0" /> : <ShieldCheck size={16} className="shrink-0 text-white" />}
              <span>{submitting ? "Verifying OTP…" : "Verify OTP & Confirm Date"}</span>
            </button>
            <div className="text-sm text-[#4a3520]/75">
              {countdown > 0 ? (
                <span>Resend in {countdown}s</span>
              ) : (
                <button onClick={() => void handleResendOTP()} className="text-[#b8913f] hover:underline font-bold">
                  Resend OTP Code
                </button>
              )}
            </div>
          </div>
        );

      case "confirmed":
        if (!confirmedData) return null;
        const bk = confirmedData.booking as {
          bookingId?: string;
          serviceName?: string;
          packageName?: string;
          price?: number;
          date?: string;
          timeSlot?: string;
        };
        return (
          <div className="space-y-6 text-center min-w-0">
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#c5a059]/15 border border-[#c5a059]/40 shadow-sm"
            >
              <Check size={40} className="text-[#b8913f]" strokeWidth={2.5} />
            </motion.div>
            <div>
              <div className="badge-label text-[#b8913f] tracking-[0.3em]">
                Booking Confirmed
              </div>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl text-[#2c1f0e]">You&apos;re all set!</h2>
              <p className="mt-2 text-sm text-[#4a3520]/80">Your appointment has been confirmed and saved.</p>
            </div>
            <div className="rounded-[1.5rem] border border-[#c5a059]/30 bg-[#faf5ee] divide-y divide-[#c5a059]/15 text-left">
              {[
                ["Booking ID", booking.bookingId],
                ["Service", bk.serviceName ?? booking.service?.name ?? ""],
                ["Package", bk.packageName ?? booking.pkg?.name ?? ""],
                ["Price", formatPrice((bk.price ?? booking.pkg?.price) as number ?? 0)],
                ["Date", formatDate(bk.date ?? booking.date)],
                ["Time", formatTimeSlot(bk.timeSlot ?? booking.timeSlot)],
                ["OTP Verified", "✅ Yes"],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 px-4 py-3 min-w-0">
                  <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#b8913f] shrink-0">{label}</span>
                  <span className="text-xs sm:text-sm text-[#2c1f0e] text-right font-medium break-words">{value}</span>
                </div>
              ))}
            </div>
            <div className="rounded-[1.25rem] bg-[#faf5ee] border border-[#c5a059]/30 p-4 text-sm text-[#4a3520] text-left min-w-0">
              <p className="font-semibold text-[#2c1f0e] mb-2">Notify our salon</p>
              <p className="text-xs text-[#4a3520]/75 mb-3">Tap below to send your booking details to the salon via WhatsApp:</p>
              <div className="flex flex-col gap-2">
                <a
                  href={confirmedData.notifications.whatsappLinks.url1}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 text-xs sm:text-sm font-semibold text-white truncate shadow-sm min-h-[44px]"
                >
                  WhatsApp Salon (+91 81988 31247)
                </a>
                <a
                  href={confirmedData.notifications.whatsappLinks.url2}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 text-xs sm:text-sm font-semibold text-white truncate shadow-sm min-h-[44px]"
                >
                  WhatsApp Salon (+91 97100 60068)
                </a>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => router.push("/")}
                className="w-full min-h-[48px] rounded-full border border-[#c5a059]/35 hover:border-[#b8913f] bg-white py-3 text-xs sm:text-sm font-bold uppercase tracking-[0.15em] text-[#2c1f0e] transition truncate cursor-pointer"
              >
                Return Home
              </button>
              <button
                onClick={() => window.print()}
                className="w-full min-h-[48px] rounded-full bg-gradient-to-r from-[#b8913f] via-[#c5a059] to-[#9a7530] text-white font-extrabold hover:shadow-md py-3 text-xs sm:text-sm uppercase tracking-[0.15em] transition truncate shadow-md cursor-pointer"
              >
                Save / Print
              </button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const isConfirmed = step === "confirmed";
  const showProgress = !["otp-sent", "enter-otp", "confirmed"].includes(step);


  return (
    <div className="relative min-h-screen w-full overflow-x-hidden pt-6 pb-32 sm:py-16 px-3.5 sm:px-4 text-[#2c1f0e] bg-[#fdf9f4] page-enter">
      {/* ── Continuous Background Video Engine ───────────────────────────────── */}
      <div className="fixed inset-0 w-full h-full overflow-hidden z-0 pointer-events-none bg-[#fdf9f4]">
        {/* Scale on WRAPPER, video is static — prevents GPU stutter */}
        <div
          className="absolute inset-0"
          style={{ willChange: "transform" }}
        >
          <video
            ref={bgVideoRef}
            key={currentVideoUrl}
            src={currentVideoUrl}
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
              opacity: 0.15,
            }}
          />
        </div>
        {/* Soft light overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#fdf9f4]/95 via-[#faf5ee]/90 to-[#f6efe4]/98 pointer-events-none" />
      </div>

      <div className="relative z-10 mx-auto max-w-xl min-w-0 luxury-text-contain">
        <div className="mb-6 sm:mb-8 text-center">
          <div className="badge-label text-[#b8913f] tracking-[0.3em]">
            Dazzling Beauty Salon
          </div>
          <h1 className="mt-2 font-display text-2xl sm:text-3xl text-[#2c1f0e] font-extrabold tracking-tight drop-shadow-xs">
            {isConfirmed ? "Booking Confirmed" : "Book Your Appointment"}
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-[#4a3520]/80 font-medium tracking-wide">
            {booking.service ? `Experiencing ${booking.service.name}` : "Select your luxury treatment"}
          </p>
        </div>

        {showProgress && (
          <div className="mb-6 sm:mb-8 flex items-center justify-center gap-1 sm:gap-2 max-w-full overflow-x-auto py-1 px-1 no-scrollbar">
            {visibleSteps.map((s, idx) => {
              const currentIdx = visibleSteps.indexOf(step);
              const isDone = idx < currentIdx;
              const isActive = s === step;
              return (
                <div key={s} className="flex items-center gap-1 sm:gap-2 shrink-0">
                  <div
                    className={`flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full text-[0.65rem] sm:text-xs font-bold transition-all duration-400 shrink-0 ${
                      isDone
                        ? "bg-[#b8913f] text-white shadow-xs font-extrabold step-complete"
                        : isActive
                        ? "bg-[#2c1f0e] text-white shadow-xs font-extrabold ring-2 ring-[#b8913f]/40"
                        : "bg-[#faf5ee] text-[#4a3520]/60 border border-[#c5a059]/30"
                    }`}
                  >
                    {isDone ? <Check size={12} strokeWidth={3} /> : idx + 1}
                  </div>
                  {idx < visibleSteps.length - 1 && (
                    <div className={`h-px w-2.5 sm:w-4 transition-all duration-500 shrink-0 ${isDone ? "bg-[#b8913f]" : "bg-[#c5a059]/20"}`} />
                  )}
                </div>
              );
            })}
          </div>
        )}

        <div className="glass-booking rounded-[2.25rem] p-5 sm:p-7 shadow-[0_20px_70px_rgba(74,53,32,0.10)] min-w-0 luxury-text-contain text-[#2c1f0e] bg-white/95 border border-[#c5a059]/30">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            >
              {renderStep()}
            </motion.div>
          </AnimatePresence>

          {!["select-service", "confirmed"].includes(step) && !["otp-sent", "enter-otp"].includes(step) && (
            <button
              onClick={goBack}
              className="mt-5 flex items-center gap-1.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#4a3520]/75 hover:text-[#b8913f] transition pt-3 border-t border-[#c5a059]/20 w-full cursor-pointer"
            >
              <ArrowLeft size={14} className="shrink-0" />
              <span>Back</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

