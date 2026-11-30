"use client";

import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";
import { BF, BF_BONUSES } from "./config";
import { Countdown } from "./countdown";
import { Particles } from "./decor";
import { LeadForm } from "./lead-form";

const ease = [0.22, 1, 0.36, 1] as const;

export function BFHero() {
  const pct = Math.round((BF.spotsClaimed / BF.spotsTotal) * 100);

  return (
    <section id="home" className="relative overflow-hidden bg-[#0b0908] pt-32 sm:pt-36 lg:pt-40 pb-20 lg:pb-28">
      {/* Atmosphere */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div
          className="absolute inset-y-0 right-0 w-full lg:w-[60%] bg-cover bg-right opacity-[0.22]"
          style={{
            backgroundImage: 'url("/img/The Cover  Hero Section 2.jpg")',
            maskImage: "linear-gradient(to right, transparent, black 55%)",
            WebkitMaskImage: "linear-gradient(to right, transparent, black 55%)",
          }}
        />
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[700px] w-[1100px] rounded-full bg-[radial-gradient(closest-side,rgba(220,38,38,0.28),transparent)]" />
        <div className="absolute bottom-0 right-[-10%] h-[500px] w-[600px] rounded-full bg-[radial-gradient(closest-side,rgba(212,162,76,0.10),transparent)]" />
        <div className="absolute inset-0 bf-grid opacity-[0.35]" />
        <div className="absolute inset-0 bf-grain" />
      </div>
      <Particles />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-[#0b0908] pointer-events-none" aria-hidden />

      {/* Watermark */}
      <div className="absolute inset-x-0 bottom-[-0.18em] text-center pointer-events-none select-none" aria-hidden>
        <span className="bf-outline font-black uppercase leading-none tracking-tighter text-[22vw] lg:text-[17vw] whitespace-nowrap">
          Black Friday
        </span>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Copy */}
        <div className="lg:col-span-7 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#dc2626]/40 bg-[#dc2626]/10 pl-2 pr-4 py-1.5"
          >
            <span className="relative flex size-2.5 ml-1">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#dc2626] opacity-75 animate-ping" />
              <span className="relative inline-flex size-2.5 rounded-full bg-[#dc2626]" />
            </span>
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#f5f1e8]">
              Black Friday sale is live
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="mt-6 font-serif text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-[4.6rem] font-bold text-[#f5f1e8] tracking-tight"
          >
            Publish the book
            <br className="hidden sm:block" /> God put on your heart,
            <br />
            <span className="relative inline-block">
              <span className="italic text-[#dc2626]">for up to {BF.discount}% less.</span>
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none" preserveAspectRatio="none" aria-hidden>
                <motion.path
                  d="M2 9 C 80 2, 200 2, 298 7"
                  stroke="#d4a24c"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 0.8, ease }}
                />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease }}
            className="mt-7 text-base sm:text-lg text-[#a8a39a] leading-relaxed max-w-xl mx-auto lg:mx-0"
          >
            Our biggest sale of the year. Editing, cover design, publishing and marketing from Christian World Press — at our lowest price ever, for a limited number of authors.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease }}
            className="mt-9 flex flex-col items-center lg:items-start gap-3"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#d4a24c]">Offer ends in</p>
            <Countdown />
          </motion.div>

          {/* Scarcity */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="mt-8 max-w-md mx-auto lg:mx-0"
          >
            <div className="flex justify-between text-xs mb-2">
              <span className="text-[#f5f1e8] font-semibold">{BF.spotsClaimed} of {BF.spotsTotal} author spots claimed</span>
              <span className="text-[#dc2626] font-bold">{BF.spotsTotal - BF.spotsClaimed} left</span>
            </div>
            <div className="h-2 rounded-full bg-white/10 overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#8b0000] via-[#dc2626] to-[#f87171]"
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 1.4, delay: 0.7, ease }}
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3 text-sm text-[#a8a39a]"
          >
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {["/clients/client1.jpg", "/clients/client2.jpg", "/clients/client3.jpg", "/clients/client4.jpg"].map((src) => (
                  <img key={src} src={src} alt="" className="size-8 rounded-full border-2 border-[#0b0908] object-cover" />
                ))}
              </div>
              <div>
                <div className="flex text-[#d4a24c]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-3.5 fill-current" />
                  ))}
                </div>
                <span className="text-xs">Loved by Christian authors</span>
              </div>
            </div>
            <span className="hidden sm:block h-8 w-px bg-white/10" />
            <span className="text-xs">
              <strong className="text-[#f5f1e8]">100+</strong> titles · <strong className="text-[#f5f1e8]">220+</strong> countries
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
          {/* Rotating stamp */}
          <div className="absolute -top-10 -right-3 sm:-right-8 z-20 size-28 sm:size-32" aria-hidden>
            <svg viewBox="0 0 120 120" className="absolute inset-0 bf-spin">
              <defs>
                <path id="bf-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
              </defs>
              <circle cx="60" cy="60" r="58" fill="#d4a24c" />
              <text fontSize="10.5" fontWeight="800" letterSpacing="3.2" fill="#0b0908">
                <textPath href="#bf-circle">BLACK FRIDAY • LIMITED OFFER • </textPath>
              </text>
            </svg>
            <div className="absolute inset-0 grid place-items-center text-[#0b0908] text-center leading-none">
              <div>
                <div className="text-[9px] font-black uppercase tracking-wider">Save up to</div>
                <div className="text-3xl font-black">{BF.discount}%</div>
              </div>
            </div>
          </div>

          <div className="relative rounded-2xl p-px bg-gradient-to-b from-[#dc2626]/70 via-white/10 to-white/5 shadow-[0_40px_120px_-30px_rgba(220,38,38,0.55)]">
            <div className="rounded-[15px] bg-[#120f0d]/95 backdrop-blur-xl overflow-hidden">
              <div className="bg-[repeating-linear-gradient(-45deg,#0b0908_0_10px,#151110_10px_20px)] border-b border-white/10 px-6 sm:px-8 pt-7 pb-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#dc2626]">Black Friday exclusive</p>
                <p className="mt-2 font-serif text-3xl sm:text-[2.1rem] leading-tight text-[#f5f1e8] pr-16">
                  Lock in <span className="text-[#d4a24c]">up to {BF.discount}% off</span> today
                </p>
                <ul className="mt-4 space-y-1.5">
                  {BF_BONUSES.map((b) => (
                    <li key={b} className="flex items-center gap-2 text-sm text-[#d6d0c4]">
                      <Check className="size-4 text-[#d4a24c] shrink-0" /> {b}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="px-6 sm:px-8 py-6">
                <LeadForm compact />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
