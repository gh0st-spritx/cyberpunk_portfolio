import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import InteractiveBackground from "@/components/InteractiveBackground";
import CRTOverlay from "@/components/CRTOverlay";
import Navigation from "@/components/Navigation";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Soumik Halder - Cyberpunk Portfolio",
  description:
    "A highly animated cyberpunk-themed portfolio for Soumik Halder, AI Prompt Engineer.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable}`}
    >
      <body
        className="font-sans antialiased selection:bg-magenta-500/30 selection:text-magenta-500"
        suppressHydrationWarning
      >
        <CustomCursor />
        <InteractiveBackground />
        <CRTOverlay />
        <Navigation />
        <main className="relative z-10 min-h-screen pr-16 sm:pr-24">
          {children}
        </main>
      </body>
    </html>
  );
}
