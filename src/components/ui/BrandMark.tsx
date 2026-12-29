import Image from "next/image";
import { BRAND_ASSETS } from "@/lib/assets";
import { cn } from "@/lib/utils";

interface BrandMarkProps {
  tone?: "dark" | "light";
  variant?: "lockup" | "wordmark-stack" | "icon";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const iconSizes = {
  sm: 26,
  md: 32,
  lg: 44,
};

/**
 * Uses transparent supplied assets cleanly:
 * - Symbol mark: `/assets/brand/favicons/favicon.png` (1254x1254 RGBA transparent)
 * - Full transparent dark-surface logo: `/assets/brand/Logo.png` (1254x1254 RGBA transparent)
 * Avoids `logo-white.png` bare on cream because it has an opaque #FEFEFE background.
 */
export function BrandMark({
  tone = "light",
  variant = "lockup",
  size = "md",
  className,
}: BrandMarkProps) {
  const px = iconSizes[size];

  if (variant === "icon") {
    return (
      <span className={cn("inline-flex shrink-0 items-center", className)}>
        <Image
          src={BRAND_ASSETS.favicon}
          alt="Pepper Theory emblem"
          width={px}
          height={px}
          className="h-auto w-auto object-contain"
          style={{ width: px, height: px }}
          priority
        />
      </span>
    );
  }

  if (variant === "wordmark-stack" && tone === "dark") {
    return (
      <span className={cn("inline-flex items-center gap-3", className)}>
        <Image
          src={BRAND_ASSETS.logoTransparent}
          alt="Pepper Theory"
          width={size === "lg" ? 132 : 96}
          height={size === "lg" ? 132 : 96}
          className="h-auto w-auto object-contain"
          style={{
            width: size === "lg" ? 132 : 96,
            height: size === "lg" ? 132 : 96,
          }}
        />
      </span>
    );
  }

  return (
    <span className={cn("inline-flex shrink-0 items-center gap-2.5", className)}>
      <Image
        src={BRAND_ASSETS.favicon}
        alt=""
        width={px}
        height={px}
        aria-hidden="true"
        className="shrink-0 object-contain"
        style={{ width: px, height: px }}
        priority
      />
      <span
        className={cn(
          "font-display font-bold tracking-[-0.04em] uppercase leading-none whitespace-nowrap",
          size === "sm" && "text-[0.9rem]",
          size === "md" && "text-[1.02rem]",
          size === "lg" && "text-[1.35rem]",
          tone === "dark" ? "text-[#F5F0E8]" : "text-[#17151D]"
        )}
      >
        Pepper<span className="text-[#FF7357]">.</span>Theory
      </span>
    </span>
  );
}
