import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter, Space_Grotesk } from "next/font/google";
import "@/styles/globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Preloader } from "@/components/animation/Preloader";
import { PageTransition } from "@/components/animation/PageTransition";
import { buildMetadata } from "@/lib/seo";
import { BRAND_ASSETS } from "@/lib/assets";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://peppertheory.in"),
  ...buildMetadata({ path: "/" }),
  icons: {
    icon: [{ url: BRAND_ASSETS.favicon, type: "image/png" }],
    apple: [{ url: BRAND_ASSETS.favicon, type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#17151D",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${instrumentSerif.variable}`}
    >
      <body className="flex min-h-svh flex-col bg-[#F5F0E8] text-[#17151D] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#17151D] focus:px-5 focus:py-2.5 focus:font-display focus:text-xs focus:font-semibold focus:uppercase focus:tracking-[0.12em] focus:text-[#C7F36B]"
        >
          Skip to main content
        </a>
        <Preloader />
        <Header />
        <main id="main-content" className="flex-1">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
      </body>
    </html>
  );
}
