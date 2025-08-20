import "./globals.css";
import type { Metadata } from "next";
import { inter, sora } from "./fonts";

export const metadata: Metadata = {
  title: "Beauty & Anti-Aging AI Agent — MVP",
  description: "Minimal • Clean • Modern AI dashboard for clinics",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body>
        <header className="container-wide py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-brand-500"></div>
            <div className="font-display text-xl">Beauty AI</div>
          </div>
          <nav className="flex gap-2">
            <a className="btn btn-ghost" href="/scan">Scan</a>
            <a className="btn btn-ghost" href="/ads">Ads</a>
            <a className="btn btn-ghost" href="/offer-builder">Offers</a>
          </nav>
        </header>
        {children}
        <footer className="container-wide py-10 text-sm text-[var(--text-muted)]">
          © {new Date().getFullYear()} Beauty AI — MVP
        </footer>
      </body>
    </html>
  );
}
