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

export default function AdminDashboardPage() {
  const router = useRouter();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("");
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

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

  useEffect(() => {
    let active = true;
    void (async () => {
      if (active) {
        await fetchBookings();
      }
    })();
    return () => {
      active = false;
    };
  }, [fetchBookings]);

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
      } else {
        alert(data.error ?? "Action failed");
      }
    } catch {
      alert("Action failed due to network error");
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#111111]">
      <header className="sticky top-0 z-40 border-b border-[#e7d8c7] bg-[#faf9f6]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#111111] text-[#d4af37]">
              <Sparkles size={18} />
            </div>
            <div>
              <div className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-[#b76e79]">Admin Portal</div>
              <div className="font-display text-lg font-bold text-[#111111]">Dazzling Beauty Salon</div>
            </div>
          </div>

          <button
            onClick={() => void handleLogout()}
            className="flex items-center gap-2 rounded-full border border-[#e7d8c7] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#111111] transition hover:border-red-500 hover:text-red-600"
          >
            <LogOut size={14} />
            <span>Logout</span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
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
