"use client";

import dynamic from "next/dynamic";
import { SceneFallback } from "./SceneFallback";

export const BrandSculptureLazy = dynamic(
  () => import("./BrandSculpture").then((m) => m.BrandSculpture),
  {
    ssr: false,
    loading: () => <SceneFallback />,
  }
);
