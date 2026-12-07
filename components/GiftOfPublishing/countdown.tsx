"use client";

import { useEffect, useState } from "react";
import { GP } from "./config";

const END = new Date(GP.endsAt).getTime();

function split(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return {
    Days: Math.floor(s / 86400),
    Hours: Math.floor((s % 86400) / 3600),
    Mins: Math.floor((s % 3600) / 60),
    Secs: s % 60,
  };
}

/** Countdown to the end of The Gift of Publishing offer. Each unit sits in a small "gift box" tile with a ribbon. */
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
    <div className={`flex items-stretch ${lg ? "gap-2 sm:gap-3" : "gap-1.5"}`} role="timer" aria-label={`Time left in ${GP.name}`}>
      {Object.entries(units).map(([label, v], i) => (
        <div key={label} className="flex items-stretch">
          <div
            className={`relative overflow-hidden flex flex-col items-center justify-center rounded-md border border-[#e0b356]/25 bg-gradient-to-b from-[#1c3a2e] to-[#0f241c] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] ${
              lg ? "w-[64px] sm:w-[76px] py-2.5 sm:py-3" : "w-[46px] py-1.5"
            }`}
          >
            {/* ribbon */}
            <span className={`absolute inset-y-0 left-1/2 -translate-x-1/2 bg-[#b3141b]/35 ${lg ? "w-2" : "w-1"}`} aria-hidden />
            <span
              className={`relative font-bold tabular-nums text-[#fdf8ee] leading-none ${lg ? "text-3xl sm:text-4xl" : "text-lg"}`}
              suppressHydrationWarning
            >
              {v === null ? "--" : String(v).padStart(2, "0")}
            </span>
            <span className={`relative uppercase tracking-[0.18em] text-[#e0b356]/90 ${lg ? "text-[10px] mt-1.5" : "text-[8px] mt-1"}`}>
              {label}
            </span>
          </div>
          {i < 3 && (
            <span className={`self-center font-bold text-[#e0b356] ${lg ? "px-0.5 sm:px-1 text-2xl" : "px-0.5 text-sm"}`} aria-hidden>
              :
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
