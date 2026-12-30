import type { Metadata } from "next";
import {
  Alfa_Slab_One,
  Caveat,
  Cinzel_Decorative,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PhoenixLoader } from "@/components/PhoenixLoader";
import { CustomCursor } from "@/components/CustomCursor";
import { CinemaAmbienceToggle } from "@/components/CinemaAmbienceToggle";
import { ScrollProgressReel } from "@/components/ScrollProgressReel";
import { PageTransition } from "@/components/PageTransition";
import { GlobalFilmFrameHud } from "@/components/cinema/CinemaLightSystem";
import { LoadingProvider } from "@/context/LoadingContext";
import { Agentation } from "agentation";

const alfaSlab = Alfa_Slab_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-alfa-slab",
  display: "swap",
});

const cinzelDecorative = Cinzel_Decorative({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-cinzel-decorative",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ABHISARGA 2027 — Retro & Indian Cinema | IIIT Sri City",
  description:
    "ABHISARGA 2027, the annual techno-cultural fest of IIIT Sri City. March 11–13, 2027. Three days of retro Indian cinema, hackathons, culture, concerts, and timeless stories.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${alfaSlab.variable} ${cinzelDecorative.variable} ${playfair.variable} ${caveat.variable} ${jakarta.variable}`}
    >
      <body className="antialiased selection:bg-gold selection:text-charcoal">
        <LoadingProvider>
          <div className="film-grain" aria-hidden="true" />
          <ScrollProgressReel />
          <GlobalFilmFrameHud />
          <PhoenixLoader />
          <CustomCursor />
          <Navbar />
          <main className="min-h-screen">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
          <CinemaAmbienceToggle />
          {process.env.NODE_ENV === "development" && <Agentation />}
        </LoadingProvider>
      </body>
    </html>
  );
}
