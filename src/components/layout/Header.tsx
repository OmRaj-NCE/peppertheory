"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu } from "lucide-react";
import { PRIMARY_NAV } from "@/data/navigation";
import { cn } from "@/lib/utils";
import { BrandMark } from "@/components/ui/BrandMark";
import { MobileNavigation } from "./MobileNavigation";

export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDarkZone, setIsDarkZone] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /**
   * Automatically adapts the liquid-glass capsule between light and dark themes
   * when any section marked with data-nav-theme="dark" sits beneath the header.
   */
  useEffect(() => {
    const checkHeaderTheme = () => {
      const probeY = 44;
      const darkSections = document.querySelectorAll<HTMLElement>(
        '[data-nav-theme="dark"]'
      );
      let overDark = false;
      darkSections.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          overDark = true;
        }
      });
      setIsDarkZone(overDark);
    };

    checkHeaderTheme();
    window.addEventListener("scroll", checkHeaderTheme, { passive: true });
    window.addEventListener("resize", checkHeaderTheme);
    return () => {
      window.removeEventListener("scroll", checkHeaderTheme);
      window.removeEventListener("resize", checkHeaderTheme);
    };
  }, [pathname]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    e.currentTarget.style.setProperty("--glass-mx", `${x.toFixed(1)}%`);
    e.currentTarget.style.setProperty("--glass-my", `${y.toFixed(1)}%`);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4 pointer-events-none">
        <div
          onPointerMove={handlePointerMove}
          style={
            {
              "--glass-mx": "50%",
              "--glass-my": "50%",
            } as React.CSSProperties
          }
          className={cn(
            "pointer-events-auto relative mx-auto flex items-center justify-between overflow-hidden rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] pt-glass-sheen",
            isScrolled ? "max-w-[1160px] px-3.5 py-2 sm:px-4.5" : "max-w-[1320px] px-4 py-2.5 sm:px-6",
            isDarkZone ? "pt-glass-dark text-[#F5F0E8]" : "pt-glass-light text-[#17151D]"
          )}
        >
          {/* Pointer-tracking liquid refraction highlight */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full opacity-75 transition-opacity duration-300"
            style={{
              background: isDarkZone
                ? "radial-gradient(240px circle at var(--glass-mx) var(--glass-my), rgba(255,115,87,0.16), rgba(82,101,245,0.08) 45%, transparent 72%)"
                : "radial-gradient(240px circle at var(--glass-mx) var(--glass-my), rgba(255,255,255,0.72), rgba(255,115,87,0.09) 42%, transparent 72%)",
            }}
          />
          {/* Brand Logo */}
          <Link
            href="/"
            aria-label="Pepper Theory — Home"
            className="relative z-10 inline-flex items-center rounded-full py-1 pl-1 pr-2 transition-transform duration-300 hover:scale-[1.02]"
          >
            <BrandMark tone={isDarkZone ? "dark" : "light"} size="sm" />
          </Link>

          {/* Desktop Navigation Pills */}
          <nav
            aria-label="Primary navigation"
            className="relative z-10 hidden md:flex items-center gap-1"
          >
            {PRIMARY_NAV.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 font-display text-[0.72rem] font-semibold uppercase tracking-[0.11em] transition-all duration-300",
                    active
                      ? isDarkZone
                        ? "bg-[#F5F0E8] text-[#17151D]"
                        : "bg-[#17151D] text-[#F5F0E8]"
                      : isDarkZone
                        ? "text-[#F5F0E8]/80 hover:text-[#F5F0E8] hover:bg-[#F5F0E8]/10"
                        : "text-[#17151D]/75 hover:text-[#17151D] hover:bg-[#17151D]/[0.06]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Cluster */}
          <div className="relative z-10 flex items-center gap-2">
            <Link
              href="/contact"
              className={cn(
                "group hidden sm:inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-display text-[0.72rem] font-semibold uppercase tracking-[0.1em] transition-all duration-300 active:scale-[0.97]",
                isDarkZone
                  ? "bg-[#C7F36B] text-[#17151D] hover:bg-[#d7f98d]"
                  : "bg-[#FF7357] text-[#17151D] hover:bg-[#ff856c]"
              )}
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              className={cn(
                "inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors md:hidden",
                isDarkZone
                  ? "border-[#F5F0E8]/20 bg-[#F5F0E8]/10 text-[#F5F0E8] hover:bg-[#F5F0E8] hover:text-[#17151D]"
                  : "border-[#17151D]/15 bg-[#17151D]/[0.05] text-[#17151D] hover:bg-[#17151D] hover:text-[#F5F0E8]"
              )}
            >
              <Menu className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>
      </header>

      <MobileNavigation
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        pathname={pathname}
      />
    </>
  );
}
