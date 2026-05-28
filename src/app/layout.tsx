import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });

export const metadata: Metadata = {
  title: "GetYourHost | Premium Cloud Hosting Made Simple",
  description: "The fastest, most reliable way to get your business online. Ultra-fast hosting, bank-level security, and 24/7 support.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${jakarta.variable} antialiased bg-background text-slate-700 font-sans min-h-screen selection:bg-indigo-600 selection:text-white relative overflow-x-hidden`}>
        {/* Soft Tactile Paper Grain Overlay */}
        <div className="noise-overlay" />
        
        {/* Soft Ambient Floating SaaS Mesh Gradient Blobs */}
        <div className="absolute top-[-10vh] left-[-10vw] w-[50vw] h-[50vw] mesh-blob mesh-blob-primary" />
        <div className="absolute top-[30vh] right-[-10vw] w-[40vw] h-[40vw] mesh-blob mesh-blob-secondary" />
        <div className="absolute bottom-[10vh] left-[20vw] w-[45vw] h-[45vw] mesh-blob mesh-blob-tertiary" />

        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
