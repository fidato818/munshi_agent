import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Munshi-Agent — The Chief of Staff That Works While You Sleep",
  description:
    "A five-agent AI system that runs your life overnight: pays bills, drafts replies, preps taxes, watches prices — and parks only the irreversible decisions for your one-tap approval.",
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="grain antialiased">
        <div className="aurora" />
        <div className="relative z-10 flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <footer className="border-t border-night-700/60 py-8 text-sm text-slate-400">
            <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-6 md:flex-row md:justify-between">
              <div>
                <span className="font-display text-base text-slate-200">
                  Munshi-Agent
                </span>
                <span className="ml-2">· Built for DevFest 2026 </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-night-800 px-3 py-1 text-xs">
                  <span className="h-2 w-2 rounded-full bg-sage-400 pulse-dot" />
                  Agents: real Gemini calls when a key is set
                </span>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
