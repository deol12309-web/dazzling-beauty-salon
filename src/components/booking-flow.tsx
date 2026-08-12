"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Check, Clock, Loader2, Phone, ShieldCheck, Sparkles, User, CalendarDays } from "lucide-react";
import { useRouter } from "next/navigation";
import { SERVICES, type Service, type ServicePackage } from "@/lib/pricing";
import OTPInput from "@/components/otp-input";

// ── Types ────────────────────────────────────────────────────────────────────
interface BookingState {
  service: Service | null;
  pkg: ServicePackage | null;
  date: string;
  timeSlot: string;
  name: string;
  phone: string;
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

export default function BookingFlow({ initialServiceId, initialPackageId }: BookingFlowProps) {
  const router = useRouter();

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
  const [otp, setOtp] = useState("");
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
      if (data.closed) {
        setSlotsError(data.reason ?? "No slots available on this date.");
        setAvailableSlots([]);
      } else if (data.available) {
        setAvailableSlots(data.available);
        setBooking((prev) => {
          if (!data.available?.includes(prev.timeSlot)) {
            return { ...prev, timeSlot: "" };
          }
          return prev;
        });
      }
    } catch {
      setSlotsError("Unable to load available times. Please try again.");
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
          timeSlot: booking.timeSlot,
          customerName: booking.name,
          customerPhone: booking.phone,
          notes: booking.notes,
        }),
      });

      const data = (await res.json()) as {
        success?: boolean;
        bookingRef?: string;
        bookingId?: string;
        devMode?: boolean;
        error?: string;
      };

      if (!res.ok || !data.success) {
        setSubmitError(data.error ?? "Booking failed. Please try again.");
        return;
      }

      setBooking((prev) => ({
        ...prev,
        bookingRef: data.bookingRef ?? "",
        bookingId: data.bookingId ?? "",
      }));
      setCountdown(60);
      goTo("otp-sent");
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
    enter: { opacity: 0, x: 24 },
    center: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -16 },
  };

  const renderStep = () => {
    switch (step) {
      case "select-service":
        return (
          <div className="space-y-4 min-w-0">
            <h2 className="font-display text-xl sm:text-2xl text-[#111111]">Select a Service</h2>
            <p className="text-sm text-[#1a1a1a]/70">Choose the beauty treatment you&apos;d like to book.</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {SERVICES.map((service) => (
                <button
                  key={service.id}
                  onClick={() => {
                    setBooking((prev) => ({ ...prev, service, pkg: null }));
                    goTo("select-package");
                  }}
                  className={`flex items-start gap-3 rounded-[1.25rem] border p-4 text-left transition min-w-0 ${
                    booking.service?.id === service.id
                      ? "border-[#d4af37] bg-[#fffaf4] shadow-[0_0_0_2px_rgba(212,175,55,0.3)]"
                      : "border-[#e7d8c7] bg-white hover:border-[#b76e79]"
                  }`}
                >
                  <div className="mt-0.5 h-8 w-8 shrink-0 rounded-full bg-gradient-to-br from-[#d4af37]/20 to-[#b76e79]/20 flex items-center justify-center">
                    <Sparkles size={14} className="text-[#b76e79]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-[#111111] truncate">{service.name}</div>
                    <div className="mt-1 text-xs text-[#1a1a1a]/60 leading-relaxed line-clamp-2">{service.description}</div>
                    <div className="mt-2 text-xs font-semibold text-[#b76e79]">From {formatPrice(service.packages[0]?.price ?? 0)}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        );

      case "select-package":
        if (!booking.service) return null;
        return (
          <div className="space-y-4 min-w-0">
            <h2 className="font-display text-xl sm:text-2xl text-[#111111] break-words">{booking.service.name}</h2>
            <p className="text-sm text-[#1a1a1a]/70">Select your preferred package tier.</p>
            <div className="grid gap-3 grid-cols-1 sm:grid-cols-3">
              {booking.service.packages.map((pkg) => (
                <button
                  key={pkg.id}
                  onClick={() => {
                    setBooking((prev) => ({ ...prev, pkg }));
                    goTo("select-date");
                  }}
                  className={`package-tier rounded-[1.5rem] border p-4 text-center transition min-w-0 ${
                    booking.pkg?.id === pkg.id ? "active" : "border-[#e7d8c7] bg-white"
                  }`}
                >
                  <div className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-[#b76e79]">
                    {pkg.name}
                  </div>
                  <div className="mt-2 font-display text-2xl font-bold text-[#111111]">{formatPrice(pkg.price)}</div>
                  <div className="mt-1 text-xs text-[#1a1a1a]/60">{booking.service?.duration ?? ""}</div>
                </button>
              ))}
            </div>
            <p className="text-xs text-[#1a1a1a]/50 text-center">
              Prices are fixed and verified at checkout.
            </p>
          </div>
        );

      case "select-date":
        return (
          <div className="space-y-4 min-w-0">
            <h2 className="font-display text-xl sm:text-2xl text-[#111111]">Choose a Date</h2>
            <p className="text-sm text-[#1a1a1a]/70">Select your preferred appointment date. We are open Monday–Saturday.</p>
            <div className="flex items-center gap-3 rounded-[1.25rem] border border-[#e7d8c7] bg-white p-3.5 sm:p-4 min-w-0 min-h-[48px]">
              <CalendarDays size={20} className="shrink-0 text-[#b76e79]" />
              <input
                type="date"
                min={today}
                value={booking.date}
                onChange={(e) => setBooking((prev) => ({ ...prev, date: e.target.value, timeSlot: "" }))}
                className="flex-1 min-w-0 bg-transparent text-[#111111] outline-none text-base sm:text-sm"
                aria-label="Appointment date"
              />
            </div>
            {booking.date && <p className="text-sm font-medium text-[#b76e79]">{formatDate(booking.date)}</p>}
            <button
              onClick={() => goTo("select-time")}
              disabled={!booking.date}
              className="w-full min-h-[48px] rounded-full bg-[#111111] py-3.5 px-5 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#faf9f6] disabled:opacity-40 transition hover:bg-[#333] active:scale-[0.99]"
            >
              See Available Times
            </button>
          </div>
        );

      case "select-time":
        return (
          <div className="space-y-4 min-w-0">
            <h2 className="font-display text-xl sm:text-2xl text-[#111111]">Select a Time</h2>
            <p className="text-sm text-[#1a1a1a]/70">{formatDate(booking.date)}</p>
            {loadingSlots ? (
              <div className="flex items-center justify-center gap-2 py-8 text-[#b76e79]">
                <Loader2 size={20} className="animate-spin" />
                <span className="text-sm">Loading available times…</span>
              </div>
            ) : slotsError ? (
              <div className="rounded-[1.25rem] bg-red-50 border border-red-200 p-4 text-sm text-red-700">
                {slotsError}
              </div>
            ) : availableSlots.length === 0 ? (
              <div className="rounded-[1.25rem] bg-[#fffaf4] border border-[#e7d8c7] p-4 text-sm text-[#1a1a1a]/70">
                No available slots for this date. Please choose another date.
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                {availableSlots.map((slot) => (
                  <button
                    key={slot}
                    onClick={() => {
                      setBooking((prev) => ({ ...prev, timeSlot: slot }));
                    }}
                    className={`min-h-[46px] rounded-[1rem] border py-2 px-1 text-xs sm:text-sm font-medium transition min-w-0 ${
                      booking.timeSlot === slot
                        ? "border-[#d4af37] bg-[#fffaf4] text-[#111111] shadow-[0_0_0_2px_rgba(212,175,55,0.3)]"
                        : "border-[#e7d8c7] bg-white text-[#111111] hover:border-[#b76e79]"
                    }`}
                  >
                    <Clock size={12} className="mx-auto mb-0.5 text-[#b76e79]" />
                    {slot}
                  </button>
                ))}
              </div>
            )}
            <button
              onClick={() => goTo("customer-details")}
              disabled={!booking.timeSlot}
              className="w-full min-h-[48px] rounded-full bg-[#111111] py-3.5 px-5 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#faf9f6] disabled:opacity-40 transition hover:bg-[#333] active:scale-[0.99]"
            >
              Continue
            </button>
          </div>
        );

      case "customer-details":
        return (
          <div className="space-y-4 min-w-0">
            <h2 className="font-display text-xl sm:text-2xl text-[#111111]">Your Details</h2>
            <p className="text-sm text-[#1a1a1a]/70">We&apos;ll send your OTP to your mobile number for verification.</p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 rounded-[1.25rem] border border-[#e7d8c7] bg-white px-4 py-3 min-w-0 min-h-[48px]">
                <User size={18} className="shrink-0 text-[#b76e79]" />
                <input
                  type="text"
                  placeholder="Full Name"
                  value={booking.name}
                  onChange={(e) => setBooking((prev) => ({ ...prev, name: e.target.value }))}
                  className="flex-1 min-w-0 bg-transparent text-base sm:text-sm text-[#111111] outline-none placeholder:text-[#1a1a1a]/40"
                  maxLength={100}
                />
              </div>
              <div className="flex items-center gap-3 rounded-[1.25rem] border border-[#e7d8c7] bg-white px-4 py-3 min-w-0 min-h-[48px]">
                <Phone size={18} className="shrink-0 text-[#b76e79]" />
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <span className="text-base sm:text-sm text-[#1a1a1a]/60 shrink-0">+91</span>
                  <input
                    type="tel"
                    placeholder="10-digit mobile number"
                    value={booking.phone}
                    onChange={(e) =>
                      setBooking((prev) => ({ ...prev, phone: e.target.value.replace(/\D/g, "").slice(0, 10) }))
                    }
                    className="flex-1 min-w-0 bg-transparent text-base sm:text-sm text-[#111111] outline-none placeholder:text-[#1a1a1a]/40"
                    inputMode="tel"
                  />
                </div>
              </div>
              <textarea
                placeholder="Any special requests or notes (optional)"
                value={booking.notes}
                onChange={(e) => setBooking((prev) => ({ ...prev, notes: e.target.value }))}
                className="w-full rounded-[1.25rem] border border-[#e7d8c7] bg-white px-4 py-3 text-base sm:text-sm text-[#111111] outline-none placeholder:text-[#1a1a1a]/40 focus:border-[#b76e79] min-h-[80px] resize-none"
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
              className="w-full min-h-[48px] rounded-full bg-[#111111] py-3.5 px-5 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#faf9f6] transition hover:bg-[#333] active:scale-[0.99]"
            >
              Review Booking
            </button>
            {submitError && <p className="text-sm text-red-600 text-center">{submitError}</p>}
          </div>
        );

      case "review":
        return (
          <div className="space-y-4 min-w-0">
            <h2 className="font-display text-xl sm:text-2xl text-[#111111]">Review Your Booking</h2>
            <div className="rounded-[1.5rem] border border-[#e7d8c7] bg-[#fffaf4] divide-y divide-[#e7d8c7]">
              {[
                ["Service", booking.service?.name ?? ""],
                ["Package", booking.pkg?.name ?? ""],
                ["Price", formatPrice(booking.pkg?.price ?? 0)],
                ["Date", formatDate(booking.date)],
                ["Time", booking.timeSlot],
                ["Name", booking.name],
                ["Phone", `+91 ${booking.phone}`],
                ...(booking.notes ? [["Notes", booking.notes]] : []),
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 px-4 py-3 min-w-0">
                  <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#999] shrink-0">{label}</span>
                  <span className="text-xs sm:text-sm text-[#111111] text-right font-medium break-words max-w-[65%]">{value}</span>
                </div>
              ))}
            </div>
            <div className="rounded-[1.25rem] bg-[#fffaf4] border border-[#d4af37]/30 p-4 text-xs sm:text-sm text-[#1a1a1a]/70 flex gap-2 min-w-0">
              <ShieldCheck size={18} className="shrink-0 text-[#d4af37] mt-0.5" />
              <div className="leading-relaxed">
                Your booking will be confirmed after OTP verification. The price is fixed at{" "}
                <strong className="text-[#111111]">{formatPrice(booking.pkg?.price ?? 0)}</strong> and cannot be changed.
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => goTo("customer-details")}
                className="rounded-full border border-[#e7d8c7] py-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] sm:tracking-[0.2em] text-[#111111] transition hover:border-[#b76e79] truncate"
              >
                Edit Details
              </button>
              <button
                onClick={() => void handleSubmitBooking()}
                disabled={submitting}
                className="flex items-center justify-center gap-2 rounded-full bg-[#111111] py-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] sm:tracking-[0.2em] text-[#faf9f6] disabled:opacity-70 transition hover:bg-[#333] truncate"
              >
                {submitting ? <Loader2 size={16} className="animate-spin shrink-0" /> : null}
                <span>{submitting ? "Sending…" : "Confirm & Get OTP"}</span>
              </button>
            </div>
            {submitError && <p className="text-sm text-red-600 text-center">{submitError}</p>}
          </div>
        );

      case "otp-sent":
        return (
          <div className="space-y-6 text-center min-w-0">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#fffaf4] border border-[#d4af37]/30">
              <Phone size={28} className="text-[#d4af37]" />
            </div>
            <div>
              <h2 className="font-display text-xl sm:text-2xl text-[#111111]">OTP Sent</h2>
              <p className="mt-2 text-sm text-[#1a1a1a]/70">
                We&apos;ve sent a 6-digit verification code to <strong>+91 {booking.phone}</strong>
              </p>
              {process.env.NODE_ENV !== "production" && (
                <p className="mt-2 text-xs text-amber-600 bg-amber-50 rounded-lg px-3 py-2 inline-block font-mono">
                  Dev mode code: <strong>123456</strong>
                </p>
              )}
            </div>
            <button
              onClick={() => goTo("enter-otp")}
              className="w-full rounded-full bg-[#111111] py-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#faf9f6] transition hover:bg-[#333]"
            >
              Enter OTP
            </button>
          </div>
        );

      case "enter-otp":
        return (
          <div className="space-y-6 text-center min-w-0">
            <div>
              <h2 className="font-display text-xl sm:text-2xl text-[#111111]">Verify OTP</h2>
              <p className="mt-2 text-sm text-[#1a1a1a]/70">
                Enter the 6-digit code sent to <strong>+91 {booking.phone}</strong>
              </p>
            </div>
            <OTPInput value={otp} onChange={setOtp} error={otpError} disabled={submitting} />
            <button
              onClick={() => void handleVerifyOTP()}
              disabled={submitting || otp.length !== 6}
              className="w-full flex items-center justify-center gap-2 rounded-full bg-[#111111] py-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#faf9f6] disabled:opacity-50 transition hover:bg-[#333]"
            >
              {submitting ? <Loader2 size={16} className="animate-spin shrink-0" /> : <ShieldCheck size={16} className="shrink-0" />}
              <span>{submitting ? "Verifying…" : "Verify & Confirm"}</span>
            </button>
            <div className="text-sm text-[#1a1a1a]/60">
              {countdown > 0 ? (
                <span>Resend in {countdown}s</span>
              ) : (
                <button onClick={() => void handleResendOTP()} className="text-[#b76e79] hover:underline font-medium">
                  Resend OTP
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
              className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#d4af37]/20 to-[#b76e79]/20 border border-[#d4af37]/30"
            >
              <Check size={40} className="text-[#d4af37]" strokeWidth={2.5} />
            </motion.div>
            <div>
              <div className="badge-label text-[#b76e79]">
                Booking Confirmed
              </div>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl text-[#111111]">You&apos;re all set!</h2>
              <p className="mt-2 text-sm text-[#1a1a1a]/70">Your appointment has been confirmed and saved.</p>
            </div>
            <div className="rounded-[1.5rem] border border-[#e7d8c7] bg-[#fffaf4] divide-y divide-[#e7d8c7] text-left">
              {[
                ["Booking ID", booking.bookingId],
                ["Service", bk.serviceName ?? booking.service?.name ?? ""],
                ["Package", bk.packageName ?? booking.pkg?.name ?? ""],
                ["Price", formatPrice((bk.price ?? booking.pkg?.price) as number ?? 0)],
                ["Date", formatDate(bk.date ?? booking.date)],
                ["Time", bk.timeSlot ?? booking.timeSlot],
                ["OTP Verified", "✅ Yes"],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 px-4 py-3 min-w-0">
                  <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#999] shrink-0">{label}</span>
                  <span className="text-xs sm:text-sm text-[#111111] text-right font-medium break-words">{value}</span>
                </div>
              ))}
            </div>
            <div className="rounded-[1.25rem] bg-[#fffaf4] border border-[#e7d8c7] p-4 text-sm text-[#1a1a1a]/70 text-left min-w-0">
              <p className="font-semibold text-[#111111] mb-2">Notify our salon</p>
              <p className="text-xs mb-3">Tap below to send your booking details to the salon via WhatsApp:</p>
              <div className="flex flex-col gap-2">
                <a
                  href={confirmedData.notifications.whatsappLinks.url1}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-2.5 text-xs sm:text-sm font-semibold text-white truncate"
                >
                  WhatsApp Salon (+91 81988 31247)
                </a>
                <a
                  href={confirmedData.notifications.whatsappLinks.url2}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-2.5 text-xs sm:text-sm font-semibold text-white truncate"
                >
                  WhatsApp Salon (+91 97100 60068)
                </a>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => router.push("/")}
                className="rounded-full border border-[#e7d8c7] py-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] text-[#111111] transition hover:border-[#b76e79] truncate"
              >
                Return Home
              </button>
              <button
                onClick={() => window.print()}
                className="rounded-full border border-[#111111] bg-[#111111] py-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] text-[#faf9f6] transition hover:bg-[#333] truncate"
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
    <div className="min-h-screen bg-[linear-gradient(135deg,_#faf9f6_0%,_#fff8f2_45%,_#f7d6dc_100%)] py-10 sm:py-16 px-4">
      <div className="mx-auto max-w-xl min-w-0 luxury-text-contain">
        <div className="mb-7 sm:mb-9 text-center">
          <div className="badge-label text-[#b76e79]">
            Dazzling Beauty Salon
          </div>
          <h1 className="mt-2 font-display text-2xl sm:text-3xl text-[#111111]">
            {isConfirmed ? "Booking Confirmed" : "Book Your Appointment"}
          </h1>
        </div>

        {showProgress && (
          <div className="mb-7 sm:mb-9 flex items-center justify-center gap-1.5 sm:gap-2">
            {visibleSteps.map((s, idx) => {
              const currentIdx = visibleSteps.indexOf(step);
              const isDone = idx < currentIdx;
              const isActive = s === step;
              return (
                <div key={s} className="flex items-center gap-1.5 sm:gap-2">
                  <div
                    className={`flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full text-[0.65rem] sm:text-xs font-bold transition duration-300 shrink-0 ${
                      isDone
                        ? "bg-[#d4af37] text-white shadow-xs"
                        : isActive
                        ? "bg-[#111111] text-white shadow-xs"
                        : "bg-[#e7d8c7]/80 text-[#888]"
                    }`}
                  >
                    {isDone ? <Check size={12} /> : idx + 1}
                  </div>
                  {idx < visibleSteps.length - 1 && (
                    <div className={`h-px w-3 sm:w-4 transition duration-300 ${isDone ? "bg-[#d4af37]" : "bg-[#e7d8c7]"}`} />
                  )}
                </div>
              );
            })}
          </div>
        )}

        <div className="rounded-[2.25rem] border border-[#e7d8c7]/80 bg-white/80 p-5 sm:p-7 shadow-[0_30px_90px_-15px_rgba(17,17,17,0.08)] backdrop-blur-2xl min-w-0 luxury-text-contain">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              {renderStep()}
            </motion.div>
          </AnimatePresence>

          {!["select-service", "confirmed"].includes(step) && !["otp-sent", "enter-otp"].includes(step) && (
            <button
              onClick={goBack}
              className="mt-5 flex items-center gap-1.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#1a1a1a]/60 hover:text-[#b76e79] transition pt-3 border-t border-[#e7d8c7]/40 w-full"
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

