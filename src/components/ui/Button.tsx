import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "coral" | "dark" | "cream" | "lime" | "blue" | "outline" | "outline-light";
type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  showArrow?: boolean;
  className?: string;
}

type ButtonAsLink = BaseProps & {
  href: string;
  external?: boolean;
  onClick?: never;
  type?: never;
  disabled?: never;
};

type ButtonAsNative = BaseProps & {
  href?: never;
  external?: never;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  ariaLabel?: string;
};

const variantClasses: Record<ButtonVariant, string> = {
  coral:
    "bg-[#FF7357] text-[#17151D] hover:bg-[#ff856d] border border-transparent shadow-[0_10px_30px_-14px_rgba(255,115,87,0.75)]",
  dark:
    "bg-[#17151D] text-[#F5F0E8] hover:bg-[#2a2635] border border-transparent shadow-[0_12px_28px_-14px_rgba(23,21,29,0.65)]",
  cream:
    "bg-[#F5F0E8] text-[#17151D] hover:bg-white border border-transparent shadow-[0_12px_28px_-14px_rgba(0,0,0,0.4)]",
  lime:
    "bg-[#C7F36B] text-[#17151D] hover:bg-[#d5f88a] border border-transparent shadow-[0_10px_28px_-14px_rgba(199,243,107,0.65)]",
  blue:
    "bg-[#5265F5] text-[#F5F0E8] hover:bg-[#6476f7] border border-transparent shadow-[0_12px_28px_-14px_rgba(82,101,245,0.65)]",
  outline:
    "bg-transparent text-[#17151D] border border-[#17151D]/25 hover:border-[#17151D] hover:bg-[#17151D] hover:text-[#F5F0E8]",
  "outline-light":
    "bg-transparent text-[#F5F0E8] border border-[#F5F0E8]/30 hover:border-[#F5F0E8] hover:bg-[#F5F0E8] hover:text-[#17151D]",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-xs gap-1.5",
  md: "px-5.5 py-3 text-xs sm:text-[0.8rem] gap-2",
  lg: "px-7 py-4 text-sm gap-2.5",
};

export function Button(props: ButtonAsLink | ButtonAsNative) {
  const {
    children,
    variant = "dark",
    size = "md",
    showArrow = false,
    className,
  } = props;

  const classes = cn(
    "group inline-flex items-center justify-center rounded-full font-display font-semibold uppercase tracking-[0.08em] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap",
    variantClasses[variant],
    sizeClasses[size],
    className
  );

  const inner = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowUpRight
          className="h-4 w-4 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (props.href !== undefined) {
    if (props.external) {
      return (
        <a
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
        >
          {inner}
        </a>
      );
    }
    return (
      <Link href={props.href} className={classes}>
        {inner}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      onClick={props.onClick}
      disabled={props.disabled}
      aria-label={props.ariaLabel}
      className={classes}
    >
      {inner}
    </button>
  );
}
