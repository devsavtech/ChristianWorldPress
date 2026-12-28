"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Check, Star } from "lucide-react";
import { NY, NY_BONUSES } from "./config";
import { Countdown } from "./countdown";
import { Fireworks, Spark, StarField, TownSkyline } from "./decor";
import { LeadForm } from "./lead-form";

const ease = [0.22, 1, 0.36, 1] as const;

/** The year in gold foil. Its last digit rolls over from the old year to the new one, like a clock at midnight. */
function YearRoll() {
  const reduce = useReducedMotion();
  const y = String(NY.year);
  const head = y.slice(0, -1);
  const last = y.slice(-1);
  const prev = String(NY.year - 1).slice(-1);
  return (
    <span className="ny-display inline-flex leading-none font-bold tracking-tight" role="text" aria-label={y}>
      <span className="ny-gold-text" aria-hidden>
        {head}
      </span>
      <span className="relative block h-[1em] overflow-hidden" aria-hidden>
        <motion.span
          className="flex flex-col"
          initial={{ y: reduce ? "-50%" : "0%" }}
          animate={{ y: "-50%" }}
          transition={{ duration: 1.1, delay: 1.1, ease }}
        >
          <span className="ny-gold-text block h-[1em]">{prev}</span>
          <span className="ny-gold-text block h-[1em]">{last}</span>
        </motion.span>
      </span>
    </span>
  );
}

export function NyHero() {
  const pct = Math.round((NY.spotsClaimed / NY.spotsTotal) * 100);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#03050d_0%,#080d22_40%,#0e1636_78%,#141b3d_100%)] pt-32 sm:pt-36 lg:pt-40 pb-36 sm:pb-44 lg:pb-52"
    >
      {/* Midnight sky */}
      <StarField count={120} />
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-[-12%] left-[-10%] h-[620px] w-[720px] rounded-full bg-[radial-gradient(closest-side,rgba(233,201,121,0.13),transparent)]" />
        <div className="absolute top-[18%] right-[-15%] h-[620px] w-[720px] rounded-full bg-[radial-gradient(closest-side,rgba(179,20,27,0.16),transparent)]" />
      </div>
      <Fireworks />

      {/* Town at midnight */}
      <TownSkyline className="absolute inset-x-0 bottom-0 w-full h-[130px] sm:h-[170px] lg:h-[210px] pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#e9c979]/50 to-transparent" aria-hidden />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Copy */}
        <div className="lg:col-span-7 text-center lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="ny-display inline-flex items-center gap-3 text-sm sm:text-base font-bold uppercase tracking-[0.42em] text-[#f8e7b5] drop-shadow-[0_0_18px_rgba(233,201,121,0.45)]"
          >
            <Spark className="size-3.5 text-[#e9c979]" /> Happy New Year <Spark className="size-3.5 text-[#e9c979]" />
          </motion.p>
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease }}
              className="mt-4 inline-flex items-center gap-2.5 rounded-full border border-[#e9c979]/40 bg-[#e9c979]/10 backdrop-blur pl-2 pr-4 py-1.5"
            >
              <span className="relative flex size-2.5 ml-1">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[#4ade80] opacity-75 animate-ping" />
                <span className="relative inline-flex size-2.5 rounded-full bg-[#4ade80]" />
              </span>
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#fbf6ea]">
                New Year offer is live<span className="hidden sm:inline"> · up to {NY.discount}% off</span>
              </span>
            </motion.div>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease }}
            className="mt-6 font-serif text-[2.7rem] leading-[1.04] sm:text-6xl lg:text-[4.5rem] font-bold text-[#fbf6ea] tracking-tight"
          >
            Make <YearRoll /> the year
            <br className="hidden sm:block" /> your book is finally{" "}
            <span className="relative inline-block">
              <span className="italic ny-gold-text pr-1">published.</span>
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none" preserveAspectRatio="none" aria-hidden>
                <motion.path
                  d="M2 9 C 80 2, 200 2, 298 7"
                  stroke="#d42a2a"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 1.6, ease }}
                />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease }}
            className="mt-7 text-base sm:text-lg text-[#cfd5e4] leading-relaxed max-w-xl mx-auto lg:mx-0"
          >
            A new year is a blank first page. Start yours with up to {NY.discount}% off editing, cover design, publishing and marketing — plus three
            free author bonuses — and share the message God placed on your heart.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease }}
            className="mt-9 flex flex-col items-center lg:items-start gap-3"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#e9c979]">Offer ends {NY.endsLabel} in</p>
            <Countdown />
          </motion.div>

          {/* Scarcity */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-8 max-w-md mx-auto lg:mx-0"
          >
            <div className="flex justify-between text-xs mb-2">
              <span className="text-[#fbf6ea] font-semibold">
                {NY.spotsClaimed} of {NY.spotsTotal} New Year author spots claimed
              </span>
              <span className="text-[#f87171] font-bold">{NY.spotsTotal - NY.spotsClaimed} left</span>
            </div>
            <div className="h-2.5 rounded-full bg-white/10 overflow-hidden ring-1 ring-white/10">
              <motion.div
                className="ny-foil h-full rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 1.4, delay: 0.8, ease }}
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.75 }}
            className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3 text-sm text-[#cfd5e4]"
          >
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {["/clients/client1.jpg", "/clients/client2.jpg", "/clients/client3.jpg", "/clients/client4.jpg"].map((src) => (
                  <img key={src} src={src} alt="" className="size-8 rounded-full border-2 border-[#0e1636] object-cover" />
                ))}
              </div>
              <div className="text-left">
                <div className="flex text-[#f8e7b5]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-3.5 fill-current" />
                  ))}
                </div>
                <span className="text-xs">Loved by Christian authors</span>
              </div>
            </div>
            <span className="hidden sm:block h-8 w-px bg-white/15" />
            <span className="text-xs">
              <strong className="text-[#fbf6ea]">100+</strong> titles · <strong className="text-[#fbf6ea]">220+</strong> countries
            </span>
          </motion.div>
        </div>

        {/* Claim card */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease }}
          className="lg:col-span-5 relative w-full max-w-md mx-auto lg:max-w-none"
          id="claim"
        >
          <div className="relative rounded-2xl p-px bg-gradient-to-b from-[#e9c979]/80 via-white/10 to-white/5 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.85),0_0_80px_-30px_rgba(233,201,121,0.5)]">
            <div className="relative rounded-[15px] bg-[#0b1022]/95 backdrop-blur-xl overflow-hidden">
              <div className="relative border-b border-white/10 px-6 sm:px-8 pt-7 pb-6 bg-[radial-gradient(ellipse_at_top,rgba(233,201,121,0.2),transparent_70%)]">
                {/* the year as a watermark */}
                <span className="ny-display absolute -right-3 -top-4 text-[7rem] font-bold leading-none text-white/[0.045] select-none pointer-events-none" aria-hidden>
                  {NY.year}
                </span>
                <div className="relative">
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#f87171]">{NY.name}</p>
                  <p className="mt-2 font-serif text-3xl sm:text-[2.1rem] leading-tight text-[#fbf6ea]">
                    Begin with <span className="ny-gold-text">up to {NY.discount}% off</span>
                  </p>
                  <ul className="mt-4 space-y-1.5">
                    {NY_BONUSES.map((b) => (
                      <li key={b.title} className="flex items-center gap-2 text-sm text-[#dde2ee]">
                        <Check className="size-4 text-[#e9c979] shrink-0" /> {b.title}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="relative px-6 sm:px-8 py-6">
                <LeadForm compact />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
