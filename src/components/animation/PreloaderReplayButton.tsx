"use client";

import { RotateCcw } from "lucide-react";

export function PreloaderReplayButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("pt:replay-preloader"))}
      className="inline-flex items-center gap-2 rounded-full border border-[#17151D]/20 bg-white/65 px-4 py-2.5 font-display text-xs font-semibold uppercase tracking-[0.1em] text-[#17151D] transition-colors hover:bg-[#17151D] hover:text-[#F5F0E8]"
    >
      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
      Replay Preloader
    </button>
  );
}
