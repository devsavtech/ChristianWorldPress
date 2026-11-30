"use client";

import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { BF, UP_TO } from "./config";

const TICKER = [
  `Black Friday · ${UP_TO} off publishing`,
  "Free manuscript review",
  "Limited author spots",
  "Distribution in 220+ countries",
  "Biggest sale of the year",
];

export function BFNavbar({ onClaim }: { onClaim: () => void }) {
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
          <span className="text-black/40">✦</span>
        </span>
      ))}
    </div>
  );

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      {/* Ticker */}
      <div className="bg-[#dc2626] text-white h-8 sm:h-9 flex items-center overflow-hidden" aria-label={`Black Friday sale: ${UP_TO} off`}>
        <div className="bf-marquee flex" aria-hidden>
          {tickerRow}
          {tickerRow}
          {tickerRow}
          {tickerRow}
        </div>
      </div>

      {/* Nav — logo, phone and CTA only */}
      <nav
        className={`transition-all duration-300 border-b ${
          scrolled ? "bg-[#0b0908]/90 backdrop-blur-md border-white/10" : "bg-transparent border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <img src="/logo/Chrisitan World Press Logo.png" alt="Christian World Press" className="h-10 sm:h-11 w-auto shrink-0" />

          <div className="flex items-center gap-2.5 sm:gap-5">
            <a
              href={BF.phoneHref}
              aria-label={`Call ${BF.phoneDisplay}`}
              className="flex items-center gap-2 text-sm text-[#f5f1e8]/85 hover:text-white transition"
            >
              <span className="grid place-items-center size-9 sm:size-auto rounded-full border border-white/15 sm:border-0">
                <Phone className="size-4 text-[#d4a24c]" />
              </span>
              <span className="hidden sm:inline">{BF.phoneDisplay}</span>
            </a>
            <button
              onClick={onClaim}
              className="contact_button rounded-md bg-white text-black hover:bg-[#f5f1e8] px-3.5 sm:px-5 py-2.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em] sm:tracking-[0.14em] transition cursor-pointer whitespace-nowrap"
            >
              Claim {UP_TO} Off
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
