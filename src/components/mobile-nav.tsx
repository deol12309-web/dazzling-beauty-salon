"use client";

import { Home, Sparkles, CalendarDays, Phone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function MobileNav() {
  const pathname = usePathname();

  // Hide on admin routes
  if (pathname?.startsWith("/admin")) return null;

  const navItems = [
    { label: "Home", href: "/", icon: Home },
    { label: "Services", href: "/#services", icon: Sparkles },
    { label: "Book", href: "/booking", icon: CalendarDays, highlight: true },
    { label: "Contact", href: "/#contact", icon: Phone },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-[#e7d8c7]/80 bg-[#faf9f6]/96 backdrop-blur-2xl md:hidden mobile-nav-safe no-print shadow-[0_-10px_30px_rgba(17,17,17,0.06)]">
      <div className="flex items-center justify-around px-3 py-2.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href));

          if (item.highlight) {
            return (
              <Link
                key={item.label}
                href={item.href}
                className="flex flex-col items-center gap-0.5 rounded-full border border-[#111111] bg-[#111111] px-5 py-2 text-[#faf9f6] shadow-md transition active:scale-95"
              >
                <Icon size={16} />
                <span className="text-[0.65rem] font-bold uppercase tracking-[0.18em]">{item.label}</span>
              </Link>
            );
          }

          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex flex-col items-center gap-1 p-2 text-xs transition ${
                isActive ? "text-[#b76e79] font-semibold" : "text-[#111111]/75 hover:text-[#b76e79]"
              }`}
            >
              <Icon size={18} />
              <span className="text-[0.65rem] font-medium uppercase tracking-[0.12em]">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

