"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { CalendarDays, Clock3, Sparkles } from "lucide-react";

type BookingFormValues = {
  service: string;
  date: string;
  timeSlot: string;
  name: string;
  phone: string;
  email: string;
  notes: string;
};

const services = [
  "Bridal Makeup",
  "Party Makeup",
  "HD Makeup",
  "Airbrush Makeup",
  "Hair Styling",
  "Hair Spa",
  "Hair Coloring",
  "Hair Smoothening",
  "Keratin",
  "Hair Botox",
  "Luxury Facial",
  "Hydra Facial",
  "Cleanup",
  "Waxing",
  "Threading",
  "Nail Art",
  "Manicure",
  "Pedicure",
  "Eyebrow Shaping",
  "Skin Care",
];

const timeSlots = ["09:00", "10:30", "12:00", "13:30", "15:00", "16:30", "18:00"];

export default function BookingForm() {
  const today = useMemo(() => new Date().toISOString().split("T")[0], []);
  const [submitted, setSubmitted] = useState(false);
  const [summary, setSummary] = useState<BookingFormValues | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BookingFormValues>({
    defaultValues: {
      service: services[0],
      date: today,
      timeSlot: timeSlots[0],
      name: "",
      phone: "",
      email: "",
      notes: "",
    },
  });

  const onSubmit = (values: BookingFormValues) => {
    setSummary(values);
    setSubmitted(true);
  };

  return (
    <div className="rounded-[2rem] border border-white/70 bg-white/70 p-6 shadow-[0_30px_70px_rgba(17,17,17,0.12)] backdrop-blur-xl">
      {!submitted ? (
        <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.35em] text-[#b76e79]">
            <Sparkles size={16} />
            Reserve your experience
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="space-y-2 text-sm text-[#1a1a1a]">
              <span className="font-medium">Service</span>
              <select
                className="w-full rounded-full border border-[#e7d8c7] bg-[#fffcf8] px-4 py-3 outline-none ring-0 transition focus:border-[#b76e79]"
                {...register("service", { required: "Choose a service" })}
              >
                {services.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
              {errors.service && <p className="text-xs text-[#b76e79]">{errors.service.message}</p>}
            </label>
            <label className="space-y-2 text-sm text-[#1a1a1a]">
              <span className="font-medium">Preferred Date</span>
              <input
                type="date"
                min={today}
                className="w-full rounded-full border border-[#e7d8c7] bg-[#fffcf8] px-4 py-3 outline-none transition focus:border-[#b76e79]"
                {...register("date", { required: "Choose a date" })}
              />
              {errors.date && <p className="text-xs text-[#b76e79]">{errors.date.message}</p>}
            </label>
            <label className="space-y-2 text-sm text-[#1a1a1a]">
              <span className="font-medium">Time Slot</span>
              <select
                className="w-full rounded-full border border-[#e7d8c7] bg-[#fffcf8] px-4 py-3 outline-none transition focus:border-[#b76e79]"
                {...register("timeSlot", { required: "Choose a slot" })}
              >
                {timeSlots.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
              {errors.timeSlot && <p className="text-xs text-[#b76e79]">{errors.timeSlot.message}</p>}
            </label>
            <label className="space-y-2 text-sm text-[#1a1a1a]">
              <span className="font-medium">Full Name</span>
              <input
                className="w-full rounded-full border border-[#e7d8c7] bg-[#fffcf8] px-4 py-3 outline-none transition focus:border-[#b76e79]"
                placeholder="Aarohi Kapoor"
                {...register("name", { required: "Please add your name" })}
              />
              {errors.name && <p className="text-xs text-[#b76e79]">{errors.name.message}</p>}
            </label>
            <label className="space-y-2 text-sm text-[#1a1a1a]">
              <span className="font-medium">Phone Number</span>
              <input
                className="w-full rounded-full border border-[#e7d8c7] bg-[#fffcf8] px-4 py-3 outline-none transition focus:border-[#b76e79]"
                placeholder="+91 9710060068"
                {...register("phone", { required: "Share your phone number", pattern: { value: /^\+?[0-9\s-]{8,15}$/, message: "Enter a valid phone number" } })}
              />
              {errors.phone && <p className="text-xs text-[#b76e79]">{errors.phone.message}</p>}
            </label>
            <label className="space-y-2 text-sm text-[#1a1a1a]">
              <span className="font-medium">Email Address</span>
              <input
                className="w-full rounded-full border border-[#e7d8c7] bg-[#fffcf8] px-4 py-3 outline-none transition focus:border-[#b76e79]"
                placeholder="hello@youremail.com"
                {...register("email", { required: "Add your email", pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email" } })}
              />
              {errors.email && <p className="text-xs text-[#b76e79]">{errors.email.message}</p>}
            </label>
          </div>
          <label className="space-y-2 text-sm text-[#1a1a1a]">
            <span className="font-medium">Notes</span>
            <textarea
              className="min-h-24 w-full rounded-[1.25rem] border border-[#e7d8c7] bg-[#fffcf8] px-4 py-3 outline-none transition focus:border-[#b76e79]"
              placeholder="Tell us about your vision, preferred look, or any special requests."
              {...register("notes")}
            />
          </label>
          <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#b8913f] via-[#c5a059] to-[#9a7530] px-5 py-3 text-sm font-extrabold uppercase tracking-[0.25em] text-white shadow-md transition cursor-pointer"
            type="submit"
          >
            <CalendarDays size={16} />
            Confirm appointment
          </motion.button>
        </form>
      ) : (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
          <div className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.35em] text-[#b76e79]">
            <Sparkles size={16} />
            Appointment confirmed
          </div>
          <div className="rounded-[1.5rem] border border-[#e7d8c7] bg-[#fdf7f0] p-5 text-[#111111]">
            <p className="text-lg font-semibold">Your luxury appointment is on the way.</p>
            <p className="mt-2 text-sm leading-7 text-[#4d443f]">
              {summary?.name} — our concierge will contact you at {summary?.phone} to confirm {summary?.service} on {summary?.date} at {summary?.timeSlot}.
            </p>
          </div>
          <div className="space-y-3 rounded-[1.5rem] border border-[#e7d8c7] bg-white/80 p-5 text-sm text-[#1a1a1a]">
            <div className="flex items-center gap-2">
              <CalendarDays size={16} className="text-[#b76e79]" />
              <span>{summary?.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock3 size={16} className="text-[#b76e79]" />
              <span>{summary?.timeSlot}</span>
            </div>
            <div>
              <span className="font-medium text-[#111111]">Service:</span> {summary?.service}
            </div>
            {summary?.notes ? <div><span className="font-medium text-[#111111]">Notes:</span> {summary?.notes}</div> : null}
          </div>
        </motion.div>
      )}
    </div>
  );
}
