"use client";

import dynamic from "next/dynamic";
import { LiquidFallback } from "./LiquidFallback";

export const LiquidGlassSceneLazy = dynamic(
  () => import("./LiquidGlassScene").then((m) => m.LiquidGlassScene),
  {
    ssr: false,
    loading: () => <LiquidFallback />,
  }
);
