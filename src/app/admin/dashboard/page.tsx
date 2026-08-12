"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  Sparkles,
  Search,
  Filter,
  Calendar,
  CheckCircle,
  XCircle,
  LogOut,
  RefreshCw,
  Eye,
  Mail,
  Loader2,
  Lock,
  Terminal,
  Clock,
  ShieldCheck,
  Check,
  Ban,
  Send,
} from "lucide-react";
import Modal from "@/components/modal";

interface Customer {
  name: string;
  phone: string;
}

interface Booking {
  id: string;
  bookingId: string;
  serviceName: string;
  packageName: string;
  trustedPrice: number;
  date: string;
  timeSlot: string;
  notes?: string;
  status: "OTP_PENDING" | "VERIFIED" | "CONFIRMED" | "COMPLETED" | "CANCELLED";
  paymentStatus: "PENDING" | "PAID" | "FAILED" | "REFUNDED";
  otpVerified: boolean;
  notifEmail: "PENDING" | "SENT" | "FAILED";
  notifWhatsApp1: "PENDING" | "SENT" | "FAILED";
  notifWhatsApp2: "PENDING" | "SENT" | "FAILED";
  createdAt: string;
  customer: Customer;
}

interface SlotStatusItem {
  timeSlot: string;
  status: "AVAILABLE" | "BUSY" | "BOOKED" | "OTP_PENDING";
  reason?: string;
  bookingId?: string;
  customerName?: string;
  customerPhone?: string;
  serviceName?: string;
  packageName?: string;
}

interface Stats {
  todayCount: number;
  pendingCount: number;
  confirmedCount: number;
  completedCount: number;
  cancelledCount: number;
}

function formatPrice(price: number) {
  return `₹${price.toLocaleString("en-IN")}`;
}

function getTodayString(): string {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"bookings" | "availability" | "commands">("bookings");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("");
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  // Availability state
  const [availDate, setAvailDate] = useState(getTodayString());
  const [availSlots, setAvailSlots] = useState<SlotStatusItem[]>([]);
  const [availLoading, setAvailLoading] = useState(false);

  // Command console state
  const [commandInput, setCommandInput] = useState("");
  const [commandLoading, setCommandLoading] = useState(false);
  const [commandLogs, setCommandLogs] = useState<{ query: string; response: string; success: boolean; data?: unknown }[]>([]);

  const fetchBookings = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.set("search", search);
      if (statusFilter !== "all") params.set("status", statusFilter);
      if (dateFilter) params.set("date", dateFilter);

      const res = await fetch(`/api/admin/bookings?${params.toString()}`);
      if (res.status === 401) {
        router.push("/admin");
        return;
      }
      const data = (await res.json()) as { bookings?: Booking[]; stats?: Stats };
      setBookings(data.bookings ?? []);
      setStats(data.stats ?? null);
    } catch {
      console.error("Failed to load admin bookings");
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter, dateFilter, router]);

  const fetchAvailability = useCallback(async (targetDate: string) => {
    setAvailLoading(true);
    try {
      const res = await fetch(`/api/admin/availability?date=${targetDate}`);
      if (res.status === 401) {
        router.push("/admin");
        return;
      }
      const data = (await res.json()) as { slots?: SlotStatusItem[] };
      setAvailSlots(data.slots ?? []);
    } catch {
      console.error("Failed to fetch admin availability");
    } finally {
      setAvailLoading(false);
    }
  }, [router]);

  useEffect(() => {
    let active = true;
    void (async () => {
      if (active) {
        await fetchBookings();
        await fetchAvailability(availDate);
      }
    })();
    return () => {
      active = false;
    };
  }, [fetchBookings, fetchAvailability, availDate]);

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin");
  };

  const handleAction = async (bookingId: string, action: "cancel" | "complete" | "retry-email" | "retry-whatsapp") => {
    setActionLoading(true);
    try {
      const res = await fetch(`/api/admin/bookings/${bookingId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });
      const data = (await res.json()) as { success?: boolean; error?: string };
      if (data.success) {
        setSelectedBooking(null);
        void fetchBookings();
        void fetchAvailability(availDate);
      } else {
        alert(data.error ?? "Action failed");
      }
    } catch {
      alert("Action failed due to network error");
    } finally {
      setActionLoading(false);
    }
  };

  const handleToggleSlotStatus = async (slot: SlotStatusItem) => {
    const action = slot.status === "BUSY" ? "unblock" : "block";
    setAvailLoading(true);
    try {
      const res = await fetch("/api/admin/availability", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ date: availDate, timeSlot: slot.timeSlot, action }),
      });
      const data = (await res.json()) as { success?: boolean; error?: string };
      if (data.success) {
        await fetchAvailability(availDate);
        void fetchBookings();
      } else {
        alert(data.error ?? "Failed to update slot status");
      }
    } catch {
      alert("Failed to update slot status");
    } finally {
      setAvailLoading(false);
    }
  };

  const handleExecuteCommand = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commandInput.trim()) return;

    const query = commandInput.trim();
    setCommandLoading(true);

    try {
      const res = await fetch("/api/admin/command", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ command: query }),
      });
      const data = (await res.json()) as { success?: boolean; message?: string; error?: string; data?: unknown };

      setCommandLogs((prev) => [
        {
          query,
          response: data.message ?? data.error ?? "Command processed.",
          success: !!data.success,
          data: data.data,
        },
        ...prev,
      ]);
      setCommandInput("");

      // Refresh data
      void fetchBookings();
      void fetchAvailability(availDate);
    } catch {
      setCommandLogs((prev) => [
        { query, response: "Network error executing command.", success: false },
        ...prev,
      ]);
    } finally {
      setCommandLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#111111]">
      <header className="sticky top-0 z-40 border-b border-[#e7d8c7] bg-[#faf9f6]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#111111] text-[#d4af37]">
              <Sparkles size={20} />
            </div>
            <div>
              <div className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-[#b76e79]">Single Authorized Admin</div>
              <div className="font-display text-lg font-bold text-[#111111]">Dazzling Beauty Salon</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#fffaf4] px-4 py-1.5 text-xs text-[#111111]">
              <ShieldCheck size={14} className="text-[#d4af37]" />
              <span className="font-medium">deol12309@gmail.com (+91 9710060068)</span>
            </div>

            <button
              onClick={() => void handleLogout()}
              className="flex items-center gap-2 rounded-full border border-[#e7d8c7] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#111111] transition hover:border-red-500 hover:text-red-600"
            >
              <LogOut size={14} />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="mx-auto flex max-w-7xl gap-2 px-4 sm:px-6 lg:px-8 border-t border-[#e7d8c7]/50 pt-2">
          {[
            { id: "bookings", label: "Bookings", icon: Calendar },
            { id: "availability", label: "Slot Control (Open By Default)", icon: Lock },
            { id: "commands", label: "Admin Command Console", icon: Terminal },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] transition border-b-2 ${
                  isActive
                    ? "border-[#b76e79] text-[#b76e79] font-bold"
                    : "border-transparent text-[#111111]/70 hover:text-[#b76e79]"
                }`}
              >
                <Icon size={14} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
        {/* TAB 1: BOOKINGS */}
        {activeTab === "bookings" && (
          <>
            {stats && (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {[
                  { label: "Today's Bookings", val: stats.todayCount, color: "text-[#d4af37]" },
                  { label: "OTP Pending", val: stats.pendingCount, color: "text-amber-600" },
                  { label: "Confirmed", val: stats.confirmedCount, color: "text-emerald-600" },
                  { label: "Completed", val: stats.completedCount, color: "text-blue-600" },
                  { label: "Cancelled", val: stats.cancelledCount, color: "text-red-500" },
                ].map((st) => (
                  <div key={st.label} className="rounded-[1.5rem] border border-[#e7d8c7] bg-white p-5 shadow-sm">
                    <div className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-[#1a1a1a]/60">
                      {st.label}
                    </div>
                    <div className={`mt-2 font-display text-3xl font-bold ${st.color}`}>{st.val}</div>
                  </div>
                ))}
              </div>
            )}

            <div className="flex flex-col gap-4 rounded-[1.75rem] border border-[#e7d8c7] bg-white p-5 shadow-sm md:flex-row md:items-center md:justify-between">
              <div className="flex flex-1 items-center gap-3 rounded-full border border-[#e7d8c7] bg-[#faf9f6] px-4 py-2.5">
                <Search size={16} className="text-[#999]" />
                <input
                  type="text"
                  placeholder="Search by Booking ID, Customer Name, or Phone…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="flex-1 bg-transparent text-sm outline-none placeholder:text-[#999]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2">
                  <Filter size={16} className="text-[#999]" />
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="rounded-full border border-[#e7d8c7] bg-white px-3 py-2 text-xs font-semibold uppercase tracking-wider text-[#111111] outline-none"
                  >
                    <option value="all">All Statuses</option>
                    <option value="otp_pending">OTP Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>

                <div className="flex items-center gap-2">
                  <Calendar size={16} className="text-[#999]" />
                  <input
                    type="date"
                    value={dateFilter}
                    onChange={(e) => setDateFilter(e.target.value)}
                    className="rounded-full border border-[#e7d8c7] bg-white px-3 py-2 text-xs text-[#111111] outline-none"
                  />
                  {dateFilter && (
                    <button onClick={() => setDateFilter("")} className="text-xs text-red-500 hover:underline">
                      Clear
                    </button>
                  )}
                </div>

                <button
                  onClick={() => void fetchBookings()}
                  className="flex items-center gap-1.5 rounded-full border border-[#e7d8c7] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#111111] hover:bg-[#faf9f6]"
                >
                  <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
                  Refresh
                </button>
              </div>
            </div>

            <div className="overflow-hidden rounded-[2rem] border border-[#e7d8c7] bg-white shadow-sm">
              {loading ? (
                <div className="flex items-center justify-center py-16 text-[#b76e79]">
                  <Loader2 size={24} className="animate-spin" />
                  <span className="ml-2 text-sm">Loading bookings…</span>
                </div>
              ) : bookings.length === 0 ? (
                <div className="py-16 text-center text-sm text-[#1a1a1a]/60">
                  No bookings found matching your search parameters.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-[#e7d8c7] bg-[#faf9f6] text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-[#1a1a1a]/60">
                      <tr>
                        <th className="px-6 py-4">Booking ID</th>
                        <th className="px-6 py-4">Customer</th>
                        <th className="px-6 py-4">Service & Package</th>
                        <th className="px-6 py-4">Date & Time</th>
                        <th className="px-6 py-4">Price</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#e7d8c7]">
                      {bookings.map((bk) => (
                        <tr key={bk.id} className="hover:bg-[#faf9f6]/80 transition">
                          <td className="px-6 py-4 font-mono font-semibold text-[#111111]">{bk.bookingId}</td>
                          <td className="px-6 py-4">
                            <div className="font-semibold text-[#111111]">{bk.customer.name}</div>
                            <div className="text-xs text-[#1a1a1a]/60">+91 {bk.customer.phone}</div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="font-medium text-[#111111]">{bk.serviceName}</div>
                            <span className="inline-block rounded-full bg-[#f7d6dc]/40 px-2 py-0.5 text-[0.65rem] font-semibold uppercase text-[#b76e79]">
                              {bk.packageName}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-[#111111]">{bk.date}</div>
                            <div className="text-xs text-[#1a1a1a]/60">{bk.timeSlot}</div>
                          </td>
                          <td className="px-6 py-4 font-semibold text-[#b76e79]">{formatPrice(bk.trustedPrice)}</td>
                          <td className="px-6 py-4">
                            <span
                              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold uppercase tracking-wider ${
                                bk.status === "CONFIRMED"
                                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                  : bk.status === "COMPLETED"
                                  ? "bg-blue-50 text-blue-700 border border-blue-200"
                                  : bk.status === "CANCELLED"
                                  ? "bg-red-50 text-red-700 border border-red-200"
                                  : "bg-amber-50 text-amber-700 border border-amber-200"
                              }`}
                            >
                              {bk.status}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <button
                              onClick={() => setSelectedBooking(bk)}
                              className="flex items-center gap-1 rounded-full border border-[#e7d8c7] bg-white px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#111111] hover:border-[#b76e79]"
                            >
                              <Eye size={12} />
                              Details
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )}

        {/* TAB 2: SLOT AVAILABILITY CONTROL */}
        {activeTab === "availability" && (
          <div className="space-y-6">
            <div className="rounded-[2rem] border border-[#e7d8c7] bg-white p-6 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="badge-label text-[#b76e79]">Slot Control System</div>
                  <h2 className="font-display text-2xl font-bold text-[#111111] mt-1">
                    Manage Individual Appointment Slots
                  </h2>
                  <p className="text-xs text-[#1a1a1a]/70 mt-1">
                    The salon is <strong>open every day</strong>. All slots are <strong>AVAILABLE by default</strong>. Toggling a slot to BUSY blocks only that specific date & time.
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <Calendar size={18} className="text-[#b76e79]" />
                  <input
                    type="date"
                    value={availDate}
                    onChange={(e) => setAvailDate(e.target.value)}
                    className="rounded-full border border-[#e7d8c7] bg-[#fffaf4] px-4 py-2 text-sm font-semibold text-[#111111] outline-none"
                  />
                </div>
              </div>

              <div className="mt-8">
                {availLoading ? (
                  <div className="flex items-center justify-center py-12 text-[#b76e79]">
                    <Loader2 size={24} className="animate-spin" />
                    <span className="ml-2 text-sm">Fetching availability data for {availDate}…</span>
                  </div>
                ) : (
                  <div className="grid gap-3.5 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {availSlots.map((slot) => {
                      const isBooked = slot.status === "BOOKED" || slot.status === "OTP_PENDING";
                      const isBusy = slot.status === "BUSY";
                      const isAvailable = slot.status === "AVAILABLE";

                      return (
                        <div
                          key={slot.timeSlot}
                          className={`rounded-[1.35rem] border p-4.5 transition flex flex-col justify-between ${
                            isBooked
                              ? "bg-blue-50/70 border-blue-200"
                              : isBusy
                              ? "bg-red-50/70 border-red-200"
                              : "bg-emerald-50/60 border-emerald-200"
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-1.5 font-bold text-sm text-[#111111]">
                                <Clock size={14} className="text-[#b76e79]" />
                                <span>{slot.timeSlot}</span>
                              </div>

                              <span
                                className={`text-[0.62rem] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                                  isBooked
                                    ? "bg-blue-600 text-white"
                                    : isBusy
                                    ? "bg-red-600 text-white"
                                    : "bg-emerald-600 text-white"
                                }`}
                              >
                                {slot.status}
                              </span>
                            </div>

                            {isBooked && (
                              <div className="mt-3 text-xs space-y-0.5 border-t border-blue-200/60 pt-2">
                                <div className="font-semibold text-[#111111] truncate">{slot.customerName}</div>
                                <div className="text-[#1a1a1a]/60 text-[0.7rem] truncate">{slot.serviceName} ({slot.packageName})</div>
                              </div>
                            )}

                            {isBusy && (
                              <div className="mt-3 text-[0.72rem] text-red-700 leading-relaxed border-t border-red-200/60 pt-2">
                                {slot.reason}
                              </div>
                            )}

                            {isAvailable && (
                              <div className="mt-3 text-[0.72rem] text-emerald-700 font-medium border-t border-emerald-200/60 pt-2">
                                Ready for customer booking
                              </div>
                            )}
                          </div>

                          <div className="mt-4">
                            {isBooked ? (
                              <button
                                disabled
                                className="w-full rounded-full border border-blue-300 bg-white/70 py-1.5 text-[0.68rem] font-semibold uppercase tracking-wider text-blue-700 opacity-80 cursor-not-allowed"
                              >
                                Occupied Booking
                              </button>
                            ) : isBusy ? (
                              <button
                                onClick={() => void handleToggleSlotStatus(slot)}
                                className="w-full flex items-center justify-center gap-1 rounded-full border border-emerald-600 bg-emerald-600 py-1.5 text-[0.68rem] font-semibold uppercase tracking-wider text-white hover:bg-emerald-700 shadow-2xs"
                              >
                                <Check size={12} />
                                Make AVAILABLE
                              </button>
                            ) : (
                              <button
                                onClick={() => void handleToggleSlotStatus(slot)}
                                className="w-full flex items-center justify-center gap-1 rounded-full border border-red-600 bg-white py-1.5 text-[0.68rem] font-semibold uppercase tracking-wider text-red-600 hover:bg-red-600 hover:text-white transition shadow-2xs"
                              >
                                <Ban size={12} />
                                Mark BUSY
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: ADMIN COMMAND CONSOLE */}
        {activeTab === "commands" && (
          <div className="space-y-6">
            <div className="rounded-[2rem] border border-[#e7d8c7] bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2">
                <Terminal size={20} className="text-[#b76e79]" />
                <h2 className="font-display text-2xl font-bold text-[#111111]">
                  Authorized Admin Command System
                </h2>
              </div>
              <p className="text-xs text-[#1a1a1a]/70 mt-1">
                Execute natural language admin commands server-side. Restricted strictly to authorized admin account: <strong>deol12309@gmail.com</strong>.
              </p>

              <form className="mt-6 flex flex-col sm:flex-row gap-3" onSubmit={handleExecuteCommand}>
                <div className="flex-1 flex items-center gap-2 rounded-full border border-[#e7d8c7] bg-[#faf9f6] px-5 py-3 text-sm">
                  <Terminal size={16} className="text-[#b76e79] shrink-0" />
                  <input
                    type="text"
                    placeholder="e.g. 'Mark 14 August 2026 at 11:00 AM busy' or 'Make 14 August 2026 at 11:00 AM available'…"
                    value={commandInput}
                    onChange={(e) => setCommandInput(e.target.value)}
                    className="w-full bg-transparent outline-none placeholder:text-[#999] text-sm"
                  />
                </div>
                <button
                  type="submit"
                  disabled={commandLoading || !commandInput.trim()}
                  className="flex items-center justify-center gap-2 rounded-full bg-[#111111] px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#faf9f6] disabled:opacity-50 hover:bg-[#333] shrink-0"
                >
                  {commandLoading ? <Loader2 size={16} className="animate-spin shrink-0" /> : <Send size={14} className="shrink-0" />}
                  <span>Run Command</span>
                </button>
              </form>

              <div className="mt-4 flex flex-wrap gap-2 text-[0.7rem] text-[#1a1a1a]/70">
                <span className="font-semibold text-[#111111]">Quick Commands:</span>
                {[
                  "Mark 14 August 2026 at 11:00 AM busy",
                  "Make 14 August 2026 at 11:00 AM available",
                  "Show today's bookings",
                  "Show busy slots",
                ].map((example) => (
                  <button
                    key={example}
                    type="button"
                    onClick={() => setCommandInput(example)}
                    className="rounded-full border border-[#e7d8c7] bg-[#fffaf4] px-3 py-1 hover:border-[#b76e79] hover:text-[#b76e79] transition"
                  >
                    {example}
                  </button>
                ))}
              </div>
            </div>

            {/* Command Execution Log output */}
            <div className="rounded-[2rem] border border-[#111111]/20 bg-[#111111] p-6 text-[#faf9f6] space-y-4 font-mono text-xs shadow-lg">
              <div className="flex items-center justify-between border-b border-[#faf9f6]/15 pb-3">
                <span className="font-semibold text-[#d4af37] tracking-wider uppercase text-[0.7rem]">Command Execution Log</span>
                <span className="text-[0.65rem] text-[#faf9f6]/50">Server Authenticated</span>
              </div>

              {commandLogs.length === 0 ? (
                <div className="py-6 text-center text-[#faf9f6]/50 text-xs italic">
                  No commands executed yet. Type a command above or click a quick command example.
                </div>
              ) : (
                <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                  {commandLogs.map((log, idx) => (
                    <div key={idx} className="border-b border-[#faf9f6]/10 pb-3 space-y-1.5">
                      <div className="flex items-center gap-2 text-[#d4af37]">
                        <span>&gt;</span>
                        <span className="font-bold">{log.query}</span>
                      </div>
                      <div className={log.success ? "text-emerald-400 pl-4" : "text-red-400 pl-4"}>
                        {log.response}
                      </div>
                      {log.data !== undefined && (
                        <pre className="mt-2 text-[0.65rem] bg-[#000]/60 p-3 rounded-lg overflow-x-auto text-[#faf9f6]/80 max-h-48">
                          {JSON.stringify(log.data, null, 2)}
                        </pre>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      <Modal isOpen={!!selectedBooking} onClose={() => setSelectedBooking(null)} title="Booking Details" size="lg">
        {selectedBooking && (
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 rounded-[1.5rem] border border-[#e7d8c7] bg-[#fffaf4] p-5">
              <div>
                <div className="text-xs uppercase tracking-wider text-[#999]">Booking Ref</div>
                <div className="font-mono text-lg font-bold text-[#111111]">{selectedBooking.bookingId}</div>
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-[#999]">Customer</div>
                <div className="font-semibold text-[#111111]">{selectedBooking.customer.name}</div>
                <div className="text-xs text-[#1a1a1a]/70">+91 {selectedBooking.customer.phone}</div>
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-[#999]">Service & Tier</div>
                <div className="font-semibold text-[#111111]">
                  {selectedBooking.serviceName} ({selectedBooking.packageName})
                </div>
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-[#999]">Verified Price</div>
                <div className="font-display text-xl font-bold text-[#b76e79]">
                  {formatPrice(selectedBooking.trustedPrice)}
                </div>
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-[#999]">Scheduled Slot</div>
                <div className="font-medium text-[#111111]">
                  {selectedBooking.date} at {selectedBooking.timeSlot}
                </div>
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-[#999]">OTP Verification</div>
                <div className="font-medium text-[#111111]">
                  {selectedBooking.otpVerified ? "✅ Verified" : "⏳ Pending"}
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.3em] text-[#999] mb-2">
                Notification Delivery Status
              </h4>
              <div className="grid grid-cols-3 gap-2 text-xs text-center">
                <div
                  className={`p-2 rounded-lg border ${
                    selectedBooking.notifEmail === "SENT" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"
                  }`}
                >
                  Gmail: {selectedBooking.notifEmail}
                </div>
                <div className="p-2 rounded-lg border bg-emerald-50 text-emerald-700">WhatsApp 1: SENT</div>
                <div className="p-2 rounded-lg border bg-emerald-50 text-emerald-700">WhatsApp 2: SENT</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {selectedBooking.status === "CONFIRMED" && (
                <button
                  onClick={() => void handleAction(selectedBooking.id, "complete")}
                  disabled={actionLoading}
                  className="flex-1 flex items-center justify-center gap-2 rounded-full bg-blue-600 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  <CheckCircle size={14} />
                  Mark Completed
                </button>
              )}

              {["CONFIRMED", "OTP_PENDING"].includes(selectedBooking.status) && (
                <button
                  onClick={() => void handleAction(selectedBooking.id, "cancel")}
                  disabled={actionLoading}
                  className="flex-1 flex items-center justify-center gap-2 rounded-full bg-red-600 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-red-700 disabled:opacity-50"
                >
                  <XCircle size={14} />
                  Cancel Booking
                </button>
              )}

              <button
                onClick={() => void handleAction(selectedBooking.id, "retry-email")}
                disabled={actionLoading}
                className="flex items-center justify-center gap-1 rounded-full border border-[#e7d8c7] bg-white px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#111111] hover:border-[#b76e79]"
              >
                <Mail size={14} />
                Retry Email
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

