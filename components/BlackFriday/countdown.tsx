"use client";

import { useEffect, useState } from "react";
import { BF } from "./config";

const END = new Date(BF.endsAt).getTime();

function split(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return {
    Days: Math.floor(s / 86400),
    Hours: Math.floor((s % 86400) / 3600),
    Mins: Math.floor((s % 3600) / 60),
    Secs: s % 60,
  };
}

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
    <div className={`flex items-stretch ${lg ? "gap-2 sm:gap-3" : "gap-1.5"}`} role="timer" aria-label="Time left in the Black Friday sale">
      {Object.entries(units).map(([label, v], i) => (
        <div key={label} className="flex items-stretch">
          <div
            className={`relative flex flex-col items-center justify-center rounded-md border border-white/10 bg-gradient-to-b from-white/[0.08] to-white/[0.02] ${
              lg ? "w-[64px] sm:w-[76px] py-2.5 sm:py-3" : "w-[46px] py-1.5"
            }`}
          >
            <span className="absolute inset-x-0 top-1/2 h-px bg-black/50" aria-hidden />
            <span
              className={`font-bold tabular-nums text-[#f5f1e8] leading-none ${
                lg ? "text-3xl sm:text-4xl" : "text-lg"
              }`}
            >
              {v === null ? "--" : String(v).padStart(2, "0")}
            </span>
            <span className={`uppercase tracking-[0.18em] text-[#a8a39a] ${lg ? "text-[10px] mt-1.5" : "text-[8px] mt-1"}`}>
              {label}
            </span>
          </div>
          {i < 3 && (
            <span className={`self-center font-bold text-[#dc2626] ${lg ? "px-0.5 sm:px-1 text-2xl" : "px-0.5 text-sm"}`} aria-hidden>
              :
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
