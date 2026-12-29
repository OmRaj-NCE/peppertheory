export type BrandColorName =
  | "cream"
  | "black"
  | "coral"
  | "lime"
  | "blue"
  | "pink";

export interface NavLinkItem {
  label: string;
  href: string;
  description?: string;
}

export interface FounderProfile {
  id: "om" | "vivek";
  name: string;
  role: string;
  shortTitle: string;
  focus: string[];
  accent: BrandColorName;
  videoPath?: string;
  videoAspect?: "9/16" | "16/9";
  bio: string;
}

export interface ContactChannel {
  label: string;
  value: string;
  href: string;
  verified: boolean;
  publicVisible: boolean;
}

export interface AssetVideoMeta {
  id: string;
  src: string;
  label: string;
  aspect: "16/9" | "9/16";
  width: number;
  height: number;
  durationSec: number;
  sizeMB: number;
  hasAudio: boolean;
  note?: string;
}

export interface ScrollFrameConfig {
  basePath: string;
  prefix: string;
  ext: string;
  digits: number;
  totalLogicalFrames: number;
  missingFrames: number[];
  width: number;
  height: number;
  fps: number;
}
