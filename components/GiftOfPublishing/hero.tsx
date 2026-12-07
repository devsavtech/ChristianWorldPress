"use client";

import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";
import { GP, GP_BONUSES } from "./config";
import { Countdown } from "./countdown";
import { BethlehemStar, Bow, Snowfall, SnowyHills, StarField } from "./decor";
import { LeadForm } from "./lead-form";

const ease = [0.22, 1, 0.36, 1] as const;

export function GpHero() {
  const pct = Math.round((GP.spotsClaimed / GP.spotsTotal) * 100);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#040b14_0%,#0a1a2a_38%,#0f2436_62%,#132b3c_100%)] pt-36 sm:pt-40 lg:pt-44 pb-40 sm:pb-48 lg:pb-56"
    >
      {/* Night sky */}
      <StarField count={110} />
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-[-10%] left-[-10%] h-[600px] w-[700px] rounded-full bg-[radial-gradient(closest-side,rgba(31,107,74,0.22),transparent)]" />
        <div className="absolute top-[20%] right-[-15%] h-[600px] w-[700px] rounded-full bg-[radial-gradient(closest-side,rgba(179,20,27,0.16),transparent)]" />
      </div>
      <BethlehemStar className="absolute pointer-events-none left-1/2 -translate-x-1/2 lg:left-[56%] top-2 sm:top-4 lg:-top-6 size-[260px] sm:size-[340px] lg:size-[380px] opacity-60 lg:opacity-85" />

      {/* Hills */}
      <SnowyHills className="absolute inset-x-0 bottom-0 w-full h-[180px] sm:h-[240px] lg:h-[300px] pointer-events-none" />
      <Snowfall />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Copy */}
        <div className="lg:col-span-7 text-center lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="gp-script text-4xl sm:text-5xl text-[#f6d58a] drop-shadow-[0_0_18px_rgba(246,213,138,0.45)]"
          >
            Merry Christmas
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease }}
            className="mt-3 inline-flex items-center gap-2.5 rounded-full border border-[#e0b356]/40 bg-[#e0b356]/10 backdrop-blur pl-2 pr-4 py-1.5"
          >
            <span className="relative flex size-2.5 ml-1">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#4ade80] opacity-75 animate-ping" />
              <span className="relative inline-flex size-2.5 rounded-full bg-[#4ade80]" />
            </span>
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#fdf8ee]">
              {GP.name} is live<span className="hidden sm:inline"> · up to {GP.discount}% off</span>
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease }}
            className="mt-6 font-serif text-[2.6rem] leading-[1.03] sm:text-6xl lg:text-[4.4rem] font-bold text-[#fdf8ee] tracking-tight"
          >
            This Christmas, share
            <br className="hidden sm:block" /> the message God
            <br className="hidden sm:block" /> placed on{" "}
            <span className="relative inline-block">
              <span className="italic gp-gold-text">your heart.</span>
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none" preserveAspectRatio="none" aria-hidden>
                <motion.path
                  d="M2 9 C 80 2, 200 2, 298 7"
                  stroke="#d42a2a"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 0.9, ease }}
                />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease }}
            className="mt-7 text-base sm:text-lg text-[#c8d3cc] leading-relaxed max-w-xl mx-auto lg:mx-0"
          >
            Our Christmas gift to Christian authors: up to {GP.discount}% off editing, cover design, publishing and marketing — plus three free
            author gifts. Publish your book, or give one to someone you love.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease }}
            className="mt-9 flex flex-col items-center lg:items-start gap-3"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#e0b356]">Offer ends {GP.endsLabel} in</p>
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
              <span className="text-[#fdf8ee] font-semibold">
                {GP.spotsClaimed} of {GP.spotsTotal} author spots claimed
              </span>
              <span className="text-[#f87171] font-bold">{GP.spotsTotal - GP.spotsClaimed} left</span>
            </div>
            <div className="h-2.5 rounded-full bg-white/10 overflow-hidden ring-1 ring-white/10">
              <motion.div
                className="gp-candy h-full rounded-full"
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
            className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3 text-sm text-[#c8d3cc]"
          >
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {["/clients/client1.jpg", "/clients/client2.jpg", "/clients/client3.jpg", "/clients/client4.jpg"].map((src) => (
                  <img key={src} src={src} alt="" className="size-8 rounded-full border-2 border-[#0f2436] object-cover" />
                ))}
              </div>
              <div>
                <div className="flex text-[#f6d58a]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-3.5 fill-current" />
                  ))}
                </div>
                <span className="text-xs">Loved by Christian authors</span>
              </div>
            </div>
            <span className="hidden sm:block h-8 w-px bg-white/15" />
            <span className="text-xs">
              <strong className="text-[#fdf8ee]">100+</strong> titles · <strong className="text-[#fdf8ee]">220+</strong> countries
            </span>
          </motion.div>
        </div>

        {/* Claim card — wrapped like a gift */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease }}
          className="lg:col-span-5 relative w-full max-w-md mx-auto lg:max-w-none pt-8"
          id="claim"
        >
          <Bow className="absolute left-1/2 -translate-x-1/2 -top-2 z-20 w-28 sm:w-32 drop-shadow-[0_8px_16px_rgba(0,0,0,0.45)]" />

          <div className="relative rounded-2xl p-px bg-gradient-to-b from-[#e0b356]/70 via-white/10 to-white/5 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.8),0_0_80px_-30px_rgba(246,213,138,0.45)]">
            <div className="relative rounded-[15px] bg-[#0b1c15]/95 backdrop-blur-xl overflow-hidden">
              {/* ribbon tail under the bow */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 h-7 w-5 bg-gradient-to-r from-[#8f0f15] via-[#d42a2a] to-[#8f0f15] pointer-events-none" aria-hidden />
              <div className="relative border-b border-white/10 px-6 sm:px-8 pt-9 pb-6 bg-[radial-gradient(ellipse_at_top,rgba(31,107,74,0.35),transparent_70%)]">
                <div className="relative">
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#f87171]">{GP.name}</p>
                  <p className="mt-2 font-serif text-3xl sm:text-[2.1rem] leading-tight text-[#fdf8ee]">
                    Unwrap <span className="gp-gold-text">up to {GP.discount}% off</span>
                  </p>
                  <ul className="mt-4 space-y-1.5">
                    {GP_BONUSES.map((b) => (
                      <li key={b} className="flex items-center gap-2 text-sm text-[#dfe6e1]">
                        <Check className="size-4 text-[#e0b356] shrink-0" /> {b}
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
