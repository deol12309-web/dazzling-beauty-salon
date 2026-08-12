"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Sparkles, Lock, User, Loader2 } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json() as { success?: boolean; error?: string };

      if (!res.ok || !data.success) {
        setError(data.error ?? "Invalid username or password.");
        return;
      }

      router.push("/admin/dashboard");
    } catch {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[linear-gradient(135deg,_#111111_0%,_#2a1a1a_100%)] p-4 text-[#faf9f6]">
      <div className="w-full max-w-md rounded-[2.5rem] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-2xl">
        <div className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 text-[#d4af37]">
            <Sparkles size={24} />
          </div>
          <div className="mt-6 text-[0.65rem] font-semibold uppercase tracking-[0.4em] text-[#d4af37]">
            Concierge Management
          </div>
          <h1 className="mt-2 font-display text-3xl text-white">Salon Admin</h1>
          <p className="mt-2 text-xs text-white/60">Secure authentication required</p>
        </div>

        <form onSubmit={handleLogin} className="mt-8 space-y-4">
          <div className="flex items-center gap-3 rounded-[1.25rem] border border-white/15 bg-white/5 px-4 py-3 text-white">
            <User size={18} className="text-[#d4af37]" />
            <input
              type="text"
              placeholder="Authorized Admin (deol12309@gmail.com)"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="flex-1 bg-transparent text-sm outline-none placeholder:text-white/40"
              required
            />
          </div>

          <div className="flex items-center gap-3 rounded-[1.25rem] border border-white/15 bg-white/5 px-4 py-3 text-white">
            <Lock size={18} className="text-[#d4af37]" />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="flex-1 bg-transparent text-sm outline-none placeholder:text-white/40"
              required
            />
          </div>

          {error && (
            <p className="rounded-[1rem] bg-red-500/10 border border-red-500/20 p-3 text-center text-xs text-red-400">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 rounded-full bg-[#d4af37] py-3.5 text-sm font-semibold uppercase tracking-[0.25em] text-[#111111] transition hover:bg-[#e5c158] disabled:opacity-50"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : null}
            {loading ? "Authenticating…" : "Sign In to Dashboard"}
          </button>
        </form>

        <div className="mt-8 text-center text-[0.7rem] text-white/40">
          Dazzling Beauty Salon Admin Console
        </div>
      </div>
    </div>
  );
}
