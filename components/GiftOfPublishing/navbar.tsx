"use client";

import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { UP_TO, GP } from "./config";
import { StringLights } from "./decor";

const TICKER = [
  `${GP.name} · ${UP_TO} off publishing`,
  "3 free author gifts",
  "Give a published book this Christmas",
  `Ends ${GP.endsLabel}`,
  "Distribution in 220+ countries",
];

export function GpNavbar({ onClaim }: { onClaim: () => void }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const tickerRow = (
    <div className="flex shrink-0 items-center">
      {TICKER.map((t) => (
        <span key={t} className="flex items-center gap-6 px-6 text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] whitespace-nowrap">
          {t}
          <span className="text-[#f6d58a]">✶</span>
        </span>
      ))}
    </div>
  );

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      {/* Ticker */}
      <div
        className="bg-gradient-to-r from-[#8f0f15] via-[#c21a21] to-[#8f0f15] text-white h-8 sm:h-9 flex items-center overflow-hidden"
        aria-label={`${GP.name}: ${UP_TO} off`}
      >
        <div className="gp-marquee flex" aria-hidden>
          {tickerRow}
          {tickerRow}
          {tickerRow}
          {tickerRow}
        </div>
      </div>

      {/* Nav — logo, phone and CTA only */}
      <nav
        className={`relative transition-all duration-300 border-b ${
          scrolled ? "bg-[#06130e]/90 backdrop-blur-md border-white/10" : "bg-transparent border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <img src="/logo/Chrisitan World Press Logo.png" alt="Christian World Press" className="h-10 sm:h-11 w-auto shrink-0" />

          <div className="flex items-center gap-2.5 sm:gap-5">
            <a
              href={GP.phoneHref}
              aria-label={`Call ${GP.phoneDisplay}`}
              className="flex items-center gap-2 text-sm text-[#fdf8ee]/85 hover:text-white transition"
            >
              <span className="grid place-items-center size-9 sm:size-auto rounded-full border border-white/15 sm:border-0">
                <Phone className="size-4 text-[#e0b356]" />
              </span>
              <span className="hidden sm:inline">{GP.phoneDisplay}</span>
            </a>
            <button
              onClick={onClaim}
              className="contact_button rounded-md bg-[#fdf8ee] text-[#0b1c15] hover:bg-white px-3.5 sm:px-5 py-2.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em] sm:tracking-[0.14em] transition cursor-pointer whitespace-nowrap shadow-[0_0_24px_-6px_rgba(246,213,138,0.6)]"
            >
              Claim {UP_TO} Off
            </button>
          </div>
        </div>

        {/* Lights hang from the bottom edge of the nav */}
        <div
          className={`absolute inset-x-0 top-full pointer-events-none transition-opacity duration-300 ${scrolled ? "opacity-100" : "opacity-90"}`}
          aria-hidden
        >
          <StringLights count={26} className="hidden md:block -mt-1" />
          <StringLights count={12} className="md:hidden -mt-1" />
        </div>
      </nav>
    </header>
  );
}
