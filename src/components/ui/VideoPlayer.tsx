"use client";

import { useState } from "react";
import { AlertCircle, Play } from "lucide-react";
import { cn } from "@/lib/utils";

interface VideoPlayerProps {
  src: string;
  title: string;
  aspect?: "16/9" | "9/16";
  poster?: string;
  objectFit?: "cover" | "contain";
  preload?: "none" | "metadata" | "auto";
  autoPlayMuted?: boolean;
  loop?: boolean;
  className?: string;
}

/**
 * Reusable responsive video container built for both 16:9 landscape and 9:16 vertical reels.
 * Defaults to `preload="none"` + click-to-load playback so large supplied masters
 * never block initial page performance, with an honest error state if a video fails to load.
 */
export function VideoPlayer({
  src,
  title,
  aspect = "9/16",
  poster,
  objectFit = "cover",
  preload = "none",
  autoPlayMuted = false,
  loop = false,
  className,
}: VideoPlayerProps) {
  const [activated, setActivated] = useState(autoPlayMuted);
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[1.5rem] bg-[#17151D]",
        aspect === "16/9" ? "aspect-video" : "aspect-[9/16]",
        className
      )}
    >
      {failed ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#17151D] p-5 text-center text-[#F5F0E8]">
          <AlertCircle className="h-7 w-7 text-[#FF7357]" aria-hidden="true" />
          <p className="font-display text-xs font-semibold uppercase tracking-[0.12em]">
            Video unavailable
          </p>
          <p className="text-[0.7rem] leading-relaxed text-[#F5F0E8]/60">
            This clip is not hosted on the current deployment yet.
          </p>
        </div>
      ) : activated ? (
        <video
          src={src}
          title={title}
          poster={poster}
          preload={autoPlayMuted ? "metadata" : preload}
          autoPlay={autoPlayMuted}
          muted={autoPlayMuted}
          loop={loop}
          playsInline
          controls={!autoPlayMuted}
          onError={() => setFailed(true)}
          className={cn(
            "h-full w-full",
            objectFit === "cover" ? "object-cover" : "object-contain"
          )}
        />
      ) : (
        <button
          type="button"
          onClick={() => setActivated(true)}
          aria-label={`Play ${title}`}
          className="group relative flex h-full w-full flex-col items-center justify-center bg-[#17151D] text-[#F5F0E8] transition-colors hover:bg-[#211E29]"
        >
          {poster && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={poster}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-500 group-hover:scale-[1.03]"
            />
          )}
          <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-[#FF7357] text-[#17151D] shadow-[0_14px_34px_-10px_rgba(255,115,87,0.8)] transition-transform duration-300 group-hover:scale-110">
            <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
          </div>
          <span className="relative z-10 mt-4 px-4 text-center font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#F5F0E8]/90">
            {title}
          </span>
        </button>
      )}
    </div>
  );
}
