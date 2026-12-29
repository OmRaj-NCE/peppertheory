"use client";

import Link from "next/link";
import { useEffect } from "react";
import { ArrowUpRight, MessageCircle, X } from "lucide-react";
import { PRIMARY_NAV } from "@/data/navigation";
import { SITE_CONFIG } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { BrandMark } from "@/components/ui/BrandMark";

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  pathname: string;
}

export function MobileNavigation({
  isOpen,
  onClose,
  pathname,
}: MobileNavigationProps) {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, onClose]);

  return (
    <div
      id="mobile-navigation-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      aria-hidden={!isOpen}
      className={cn(
        "fixed inset-0 z-[70] flex flex-col justify-between bg-[#17151D] text-[#F5F0E8] px-6 py-6 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden",
        isOpen
          ? "pointer-events-auto opacity-100 translate-y-0"
          : "pointer-events-none opacity-0 -translate-y-4"
      )}
    >
      {/* Ambient studio colour glow */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#FF7357]/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-10 -left-20 h-64 w-64 rounded-full bg-[#5265F5]/20 blur-3xl"
        aria-hidden="true"
      />

      {/* Top Bar */}
      <div className="relative z-10 flex items-center justify-between">
        <Link href="/" onClick={onClose} aria-label="Pepper Theory home">
          <BrandMark tone="dark" size="sm" />
        </Link>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F5F0E8]/20 bg-[#F5F0E8]/8 text-[#F5F0E8] transition-colors hover:bg-[#FF7357] hover:text-[#17151D] hover:border-transparent"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Main Nav Links */}
      <nav className="relative z-10 my-auto py-8" aria-label="Mobile primary">
        <ul className="space-y-2">
          {PRIMARY_NAV.map((item, idx) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <li
                key={item.href}
                style={{
                  transitionDelay: isOpen ? `${60 + idx * 40}ms` : "0ms",
                }}
                className={cn(
                  "transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  isOpen
                    ? "translate-y-0 opacity-100"
                    : "translate-y-5 opacity-0"
                )}
              >
                <Link
                  href={item.href}
                  onClick={onClose}
                  className={cn(
                    "group flex items-baseline justify-between border-b border-[#F5F0E8]/10 py-3.5 font-display text-4xl font-bold tracking-[-0.03em] uppercase transition-colors",
                    active
                      ? "text-[#C7F36B]"
                      : "text-[#F5F0E8] hover:text-[#FF7357]"
                  )}
                >
                  <span className="flex items-baseline gap-3">
                    <span className="text-xs font-medium tracking-[0.14em] text-[#F5F0E8]/40">
                      0{idx + 1}
                    </span>
                    {item.label}
                  </span>
                  <ArrowUpRight className="h-6 w-6 opacity-50 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom CTAs */}
      <div className="relative z-10 space-y-3 border-t border-[#F5F0E8]/12 pt-5">
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <Link
            href="/contact"
            onClick={onClose}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF7357] px-5 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.1em] text-[#17151D] transition-colors hover:bg-[#ff856d]"
          >
            Let&apos;s Talk
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <a
            href={SITE_CONFIG.contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#F5F0E8]/20 bg-[#F5F0E8]/6 px-5 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.1em] text-[#F5F0E8] transition-colors hover:bg-[#C7F36B] hover:text-[#17151D] hover:border-transparent"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
        </div>
        <p className="text-center text-xs text-[#F5F0E8]/50">
          {SITE_CONFIG.location.display} · {SITE_CONFIG.positioning}
        </p>
      </div>
    </div>
  );
}
