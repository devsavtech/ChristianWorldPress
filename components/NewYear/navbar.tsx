"use client";

import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { UP_TO, NY } from "./config";
import { Spark } from "./decor";

const TICKER = [
  `${NY.name} · ${UP_TO} off publishing`,
  "3 free author bonuses",
  `Make ${NY.year} the year you publish`,
  `Ends ${NY.endsLabel}`,
  "Distribution in 220+ countries",
];

export function NyNavbar({ onClaim }: { onClaim: () => void }) {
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
          <Spark className="size-2.5 text-[#8f0f15]" />
        </span>
      ))}
    </div>
  );

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      {/* Ticker */}
      <div
        className="bg-[linear-gradient(90deg,#a9822e,#e9c979_20%,#f8e7b5_50%,#e9c979_80%,#a9822e)] text-[#17120a] h-8 sm:h-9 flex items-center overflow-hidden"
        aria-label={`${NY.name}: ${UP_TO} off`}
      >
        <div className="ny-marquee flex" aria-hidden>
          {tickerRow}
          {tickerRow}
          {tickerRow}
          {tickerRow}
        </div>
      </div>

      {/* Nav — logo, phone and CTA only */}
      <nav
        className={`relative transition-all duration-300 border-b ${
          scrolled ? "bg-[#060914]/90 backdrop-blur-md border-white/10" : "bg-transparent border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <img src="/logo/Chrisitan World Press Logo.png" alt="Christian World Press" className="h-10 sm:h-11 w-auto shrink-0" />

          <div className="flex items-center gap-2.5 sm:gap-5">
            <a
              href={NY.phoneHref}
              aria-label={`Call ${NY.phoneDisplay}`}
              className="flex items-center gap-2 text-sm text-[#fbf6ea]/85 hover:text-white transition"
            >
              <span className="grid place-items-center size-9 sm:size-auto rounded-full border border-white/15 sm:border-0">
                <Phone className="size-4 text-[#e9c979]" />
              </span>
              <span className="hidden sm:inline">{NY.phoneDisplay}</span>
            </a>
            <button
              onClick={onClaim}
              className="contact_button rounded-md bg-gradient-to-b from-[#e03b3b] to-[#b3141b] hover:from-[#ea4a4a] hover:to-[#c21a21] text-white px-3.5 sm:px-5 py-2.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em] sm:tracking-[0.14em] transition cursor-pointer whitespace-nowrap shadow-[0_0_24px_-6px_rgba(212,42,42,0.7)] ring-1 ring-inset ring-white/15"
            >
              Claim {UP_TO} Off
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
