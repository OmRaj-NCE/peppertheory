import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  headline: string;
  editorialAccent?: string;
  description?: string;
  tone?: "light" | "dark";
  accentColor?: "coral" | "lime" | "blue" | "pink";
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
}

const dotColorMap = {
  coral: "bg-[#FF7357]",
  lime: "bg-[#C7F36B]",
  blue: "bg-[#5265F5]",
  pink: "bg-[#E9B8D0]",
};

const accentTextMap = {
  coral: "text-[#FF7357]",
  lime: "text-[#C7F36B]",
  blue: "text-[#5265F5]",
  pink: "text-[#E9B8D0]",
};

export function SectionHeading({
  eyebrow,
  headline,
  editorialAccent,
  description,
  tone = "light",
  accentColor = "coral",
  align = "left",
  as = "h2",
  className,
}: SectionHeadingProps) {
  const HeadingTag = as;
  return (
    <div
      className={cn(
        "max-w-4xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "mb-4 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5",
            tone === "dark"
              ? "border-[#F5F0E8]/15 bg-[#F5F0E8]/6 text-[#F5F0E8]/85"
              : "border-[#17151D]/12 bg-[#17151D]/[0.04] text-[#17151D]/80"
          )}
        >
          <span
            className={cn("h-1.5 w-1.5 rounded-full", dotColorMap[accentColor])}
            aria-hidden="true"
          />
          <span className="eyebrow">{eyebrow}</span>
        </div>
      )}

      <HeadingTag
        className={cn(
          "text-display-lg uppercase",
          tone === "dark" ? "text-[#F5F0E8]" : "text-[#17151D]"
        )}
      >
        {headline}{" "}
        {editorialAccent && (
          <span
            className={cn(
              "text-editorial-accent normal-case tracking-normal text-[1.12em]",
              tone === "dark"
                ? accentTextMap[accentColor]
                : accentColor === "lime"
                  ? "text-[#17151D] underline decoration-[#C7F36B] decoration-[6px] underline-offset-4"
                  : accentTextMap[accentColor]
            )}
          >
            {editorialAccent}
          </span>
        )}
      </HeadingTag>

      {description && (
        <p
          className={cn(
            "mt-5 max-w-2xl text-base sm:text-lg leading-relaxed",
            align === "center" && "mx-auto",
            tone === "dark" ? "text-[#F5F0E8]/72" : "text-[#524E5D]"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
