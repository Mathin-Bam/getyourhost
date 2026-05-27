import type { Metadata } from "next";
import { Inter, Syncopate, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const syncopate = Syncopate({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-syncopate" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "GetYourHost | Premium Cloud Infrastructure",
  description: "The fastest localized SSD cloud hosting in Bangladesh. Ultra-low latency pings, 24/7 support, BDIX local peering.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${syncopate.variable} ${jetbrains.variable} antialiased bg-background text-foreground font-sans min-h-screen selection:bg-accent selection:text-background relative overflow-x-hidden`}>
        {/* Tactile High-Frequency Grain */}
        <div className="noise-overlay" />
        
        {/* Floating Ambient Glowing SaaS Blobs */}
        <div className="absolute top-[10vh] left-[-10vw] w-[50vw] h-[50vw] bg-accent glow-blob" />
        <div className="absolute top-[60vh] right-[-10vw] w-[40vw] h-[40vw] bg-accent-secondary glow-blob" />
        <div className="absolute bottom-[20vh] left-[20vw] w-[45vw] h-[45vw] bg-accent glow-blob" />

        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
