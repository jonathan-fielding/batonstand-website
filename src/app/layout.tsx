import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

const description =
  "Run Claude Code and GitHub Copilot side by side on your Mac, each in its own git worktree, then review and merge their work in one app.";

export const metadata: Metadata = {
  title: "Batonstand: conduct your coding agents",
  description,
  openGraph: {
    title: "Batonstand",
    description,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#07061a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${sans.variable} ${mono.variable}`}>
      <body className="min-h-screen font-sans text-slate-300 antialiased">{children}</body>
    </html>
  );
}
