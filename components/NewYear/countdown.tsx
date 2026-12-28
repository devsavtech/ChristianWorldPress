"use client";

import { useEffect, useState } from "react";
import { NY } from "./config";

const END = new Date(NY.endsAt).getTime();

function split(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return {
    Days: Math.floor(s / 86400),
    Hours: Math.floor((s % 86400) / 3600),
    Mins: Math.floor((s % 3600) / 60),
    Secs: s % 60,
  };
}

/** Countdown to the end of the New Year offer. Each unit sits in a split "flip clock" tile. */
export function Countdown({ size = "lg" }: { size?: "lg" | "sm" }) {
  const [left, setLeft] = useState<ReturnType<typeof split> | null>(null);

  useEffect(() => {
    let id: ReturnType<typeof setInterval> | undefined;
    const tick = () => {
      const ms = END - Date.now();
      setLeft(split(ms)); // split() clamps at zero
      if (ms <= 0 && id) clearInterval(id);
    };
    tick();
    id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const units = left ?? { Days: null, Hours: null, Mins: null, Secs: null };
  const lg = size === "lg";

  return (
    <div className={`flex items-stretch ${lg ? "gap-2 sm:gap-3" : "gap-1.5"}`} role="timer" aria-label={`Time left in the ${NY.name} offer`}>
      {Object.entries(units).map(([label, v], i) => (
        <div key={label} className="flex items-stretch">
          <div className="flex flex-col items-center">
            <div
              className={`relative overflow-hidden grid place-items-center rounded-md border border-[#e9c979]/30 bg-gradient-to-b from-[#1a2244] to-[#0b1022] shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_10px_24px_-12px_rgba(0,0,0,0.9)] ${
                lg ? "w-[62px] sm:w-[76px] h-[58px] sm:h-[70px]" : "w-[44px] h-[38px]"
              }`}
            >
              {/* flip-clock split */}
              <span className="absolute inset-x-0 top-1/2 h-px bg-black/60" aria-hidden />
              <span className="absolute inset-x-0 top-0 h-1/2 bg-white/[0.04]" aria-hidden />
              <span
                className={`ny-display relative font-bold tabular-nums text-[#fbf6ea] leading-none ${lg ? "text-[1.7rem] sm:text-[2.1rem]" : "text-base"}`}
                suppressHydrationWarning
              >
                {v === null ? "--" : String(v).padStart(2, "0")}
              </span>
            </div>
            <span className={`uppercase tracking-[0.18em] text-[#e9c979]/90 ${lg ? "text-[10px] mt-1.5" : "text-[8px] mt-1"}`}>{label}</span>
          </div>
          {i < 3 && (
            <span className={`font-bold text-[#e9c979] ${lg ? "px-0.5 sm:px-1 text-2xl pt-3 sm:pt-4" : "px-0.5 text-sm pt-2"}`} aria-hidden>
              :
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
