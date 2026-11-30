"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BookOpenCheck,
  Check,
  ChevronDown,
  ClipboardCheck,
  Gift,
  MessageCircle,
  Phone,
  Quote,
  Star,
  Users,
  X,
} from "lucide-react";
import { useCountAnimation } from "@/hooks/useCountAnimation";
import { BF, BF_BONUSES, BF_BUNDLE, BF_COVERS, BF_FAQ, BF_SERVICES, BF_TESTIMONIALS, UP_TO } from "./config";
import { Countdown } from "./countdown";
import { Eyebrow, Ornament, Particles, PhotoBackdrop } from "./decor";
import { LeadForm } from "./lead-form";

const ease = [0.22, 1, 0.36, 1] as const;

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function openChat() {
  const w = window as unknown as { LiveChatWidget?: { call: (a: string) => void } };
  w.LiveChatWidget?.call("maximize");
}

/** Tracks the cursor so a soft gold spotlight follows it across a card. */
function useSpotlight() {
  return (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
}

/* ───────────── Deals ───────────── */

type Service = (typeof BF_SERVICES)[number];

function DiscountTicket({ off }: { off: number }) {
  return (
    <div className="bf-tag relative inline-flex items-baseline gap-1 bg-[#dc2626] text-white pl-6 pr-3.5 py-1.5 leading-none shadow-[0_8px_24px_-6px_rgba(220,38,38,0.7)]">
      <span className="absolute left-2 top-1/2 -translate-y-1/2 size-1.5 rounded-full bg-[#0b0908]" aria-hidden />
      <span className="text-[10px] font-bold uppercase tracking-[0.14em] opacity-90">Save</span>
      <span className="text-lg font-black">{off}%</span>
    </div>
  );
}

function DealCard({ s, onClaim, className = "" }: { s: Service; onClaim: (x?: string) => void; className?: string }) {
  const spot = useSpotlight();
  const featured = !!s.featured;

  return (
    <article
      onMouseMove={spot}
      className={`bf-spot group relative isolate overflow-hidden rounded-2xl border border-white/10 bg-[#120f0d] transition duration-500 hover:border-[#d4a24c]/40 hover:shadow-[0_40px_90px_-40px_rgba(220,38,38,0.6)] ${className}`}
    >
      {/* Photo */}
      <img
        src={s.image}
        alt=""
        loading="lazy"
        className="absolute inset-0 -z-10 size-full object-cover transition duration-[1.2s] ease-out group-hover:scale-105"
      />
      <div
        className={`absolute inset-0 -z-10 ${
          featured
            ? "bg-gradient-to-t from-[#0b0908] via-[#0b0908]/75 to-[#0b0908]/10"
            : "bg-gradient-to-t from-[#0b0908] via-[#0b0908]/65 to-[#0b0908]/5"
        }`}
      />

      <div className={`relative z-[2] h-full flex flex-col ${featured ? "p-7 sm:p-10" : "p-6 sm:p-7"}`}>
        <div className="flex items-start justify-between gap-3">
          {featured ? (
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d4a24c]/40 bg-black/40 backdrop-blur px-3.5 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-[#d4a24c]">
              <Star className="size-3 fill-current" /> Most popular
            </span>
          ) : (
            <DiscountTicket off={s.off} />
          )}
        </div>

        <div className="mt-auto pt-16">
          {featured && (
            <div className="flex items-end gap-3 mb-5">
              <span className="font-serif font-bold leading-[0.8] text-[5.5rem] sm:text-[7rem] bf-gold-text">{s.off}%</span>
              <span className="pb-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#f5f1e8]/80 leading-tight">
                Off
                <br />
                this week
              </span>
            </div>
          )}

          <h3 className={`font-serif font-bold text-[#f5f1e8] leading-tight ${featured ? "text-3xl sm:text-4xl" : "text-2xl"}`}>{s.title}</h3>
          <p className={`mt-2 text-[#c9c2b5] leading-relaxed ${featured ? "text-base max-w-md" : "text-sm"}`}>{s.text}</p>

          {featured ? (
            <ul className="mt-6 grid sm:grid-cols-3 gap-2.5">
              {s.perks.map((p) => (
                <li key={p} className="flex items-start gap-2 text-sm text-[#f5f1e8]">
                  <Check className="size-4 mt-0.5 text-[#d4a24c] shrink-0" /> {p}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#d4a24c]/90">
              {s.perks.map((p, i) => (
                <span key={p} className="flex items-center gap-3">
                  {i > 0 && <span className="size-1 rounded-full bg-[#d4a24c]/50" aria-hidden />}
                  {p}
                </span>
              ))}
            </p>
          )}

          {featured ? (
            <button
              onClick={() => onClaim(s.title)}
              className="group/btn relative mt-8 inline-flex items-center gap-2 overflow-hidden rounded-md bg-[#dc2626] hover:bg-[#b91c1c] px-7 py-4 text-sm font-bold uppercase tracking-[0.14em] text-white transition cursor-pointer shadow-[0_12px_40px_-12px_rgba(220,38,38,0.8)]"
            >
              <span className="bf-shine" aria-hidden />
              <span className="relative">Claim this deal</span>
              <ArrowRight className="relative size-4 transition-transform group-hover/btn:translate-x-1" />
            </button>
          ) : (
            <button
              onClick={() => onClaim(s.title)}
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[#f5f1e8] transition group-hover:border-[#dc2626] group-hover:bg-[#dc2626] cursor-pointer"
            >
              Claim deal <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export function BFDeals({ onClaim }: { onClaim: (service?: string) => void }) {
  const [featured, ...rest] = BF_SERVICES;
  const spot = useSpotlight();

  return (
    <section id="deals" className="relative bg-[#0b0908] py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[520px] w-[1000px] rounded-full bg-[radial-gradient(closest-side,rgba(220,38,38,0.14),transparent)]" />
        <div className="absolute inset-0 bf-grid opacity-20" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <Reveal className="grid lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <Eyebrow>Doorbuster deals</Eyebrow>
            <h2 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-[4rem] font-bold text-[#f5f1e8] leading-[1.02]">
              Every service. <br className="hidden sm:block" />
              <span className="italic bf-gold-text">Marked down.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:justify-self-end">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur p-5 sm:p-6">
              <p className="text-sm text-[#a8a39a] leading-relaxed">
                Pick one service or bundle them all. Your Black Friday price is locked in the moment you reserve.
              </p>
              <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#d4a24c]">Deals end in</span>
                <Countdown size="sm" />
              </div>
            </div>
          </div>
        </Reveal>

        {/* Bento */}
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-5">
          <Reveal className="md:col-span-2 lg:col-span-7 lg:row-span-2">
            <DealCard s={featured} onClaim={onClaim} className="h-full min-h-[520px] lg:min-h-[600px]" />
          </Reveal>
          {rest.slice(0, 2).map((s, i) => (
            <Reveal key={s.title} delay={0.08 * (i + 1)} className="lg:col-span-5">
              <DealCard s={s} onClaim={onClaim} className="h-full min-h-[290px]" />
            </Reveal>
          ))}
          {rest.slice(2).map((s, i) => (
            <Reveal key={s.title} delay={0.08 * i} className="lg:col-span-6">
              <DealCard s={s} onClaim={onClaim} className="h-full min-h-[290px]" />
            </Reveal>
          ))}

          {/* Bundle */}
          <Reveal className="md:col-span-2 lg:col-span-12">
            <div
              onMouseMove={spot}
              className="bf-spot relative isolate overflow-hidden rounded-2xl border border-[#d4a24c]/30 bg-[#0e0b09]"
            >
              <img
                src={BF_BUNDLE.image}
                alt=""
                loading="lazy"
                className="absolute inset-y-0 right-0 -z-10 h-full w-full lg:w-[65%] object-cover object-center opacity-60 lg:opacity-100"
              />
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0e0b09] via-[#0e0b09]/90 to-[#0e0b09]/20 lg:via-[#0e0b09]/80 lg:to-transparent" />
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d4a24c]/70 to-transparent" aria-hidden />

              <div className="relative z-[2] grid lg:grid-cols-2 gap-8 p-7 sm:p-10 lg:p-14">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#d4a24c] text-[#0b0908] px-3.5 py-1.5 text-[10px] font-black uppercase tracking-[0.2em]">
                    <Gift className="size-3.5" /> Best value · {UP_TO} off
                  </span>
                  <h3 className="mt-5 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#f5f1e8] leading-tight">
                    {BF_BUNDLE.title}
                  </h3>
                  <p className="mt-3 text-[#c9c2b5] max-w-lg leading-relaxed">{BF_BUNDLE.text}</p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {BF_BUNDLE.includes.map((x) => (
                      <span key={x} className="rounded-full border border-white/15 bg-black/30 backdrop-blur px-3.5 py-1.5 text-xs text-[#f5f1e8]">
                        {x}
                      </span>
                    ))}
                  </div>
                  <ul className="mt-5 space-y-1.5">
                    {BF_BONUSES.map((b) => (
                      <li key={b} className="flex items-center gap-2 text-sm text-[#d6d0c4]">
                        <Check className="size-4 text-[#d4a24c]" /> <span>Plus: {b.toLowerCase()}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={() => onClaim("Complete Publishing Package")}
                      className="group/btn relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-md bg-[#d4a24c] hover:bg-[#e2b360] text-[#0b0908] px-7 py-4 text-sm font-black uppercase tracking-[0.14em] transition cursor-pointer"
                    >
                      <span className="bf-shine" aria-hidden />
                      <span className="relative whitespace-nowrap">Claim the bundle</span>
                      <ArrowRight className="relative size-4" />
                    </button>
                    <button
                      onClick={openChat}
                      className="chat_button inline-flex items-center justify-center gap-2 rounded-md border border-white/20 hover:border-white text-[#f5f1e8] px-6 py-4 text-sm font-bold uppercase tracking-[0.12em] transition cursor-pointer"
                    >
                      <MessageCircle className="size-4" /> <span className="whitespace-nowrap">Ask a consultant</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Stats band ───────────── */

export function BFStats() {
  const ref = useRef<HTMLElement>(null);
  const titles = useCountAnimation(100, 2500, "+", ref);
  const retailers = useCountAnimation(40000, 2500, "+", ref);
  const countries = useCountAnimation(220, 2500, "+", ref);
  const items = [
    { v: titles.count, l: "Titles published" },
    { v: retailers.count, l: "Retailers reached" },
    { v: countries.count, l: "Countries" },
    { v: `${BF.discount}%`, l: "Off this week only", pre: "Up to" },
  ];
  return (
    <section ref={ref} className="relative overflow-hidden bg-gradient-to-r from-[#7f0f0f] via-[#c81e1e] to-[#7f0f0f]">
      <div className="absolute inset-0 bg-[repeating-linear-gradient(-45deg,transparent_0_14px,rgba(0,0,0,0.07)_14px_28px)]" aria-hidden />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#f5d08a]/60 to-transparent" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#f5d08a]/60 to-transparent" aria-hidden />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-2 lg:grid-cols-4 gap-y-10">
        {items.map((it, i) => (
          <div key={it.l} className={`text-center ${i > 0 ? "lg:border-l lg:border-white/15" : ""}`}>
            <div className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white tabular-nums drop-shadow-[0_4px_20px_rgba(0,0,0,0.25)]">
              {"pre" in it && it.pre && (
                <span className="align-middle mr-2 font-sans text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-white/85">{it.pre}</span>
              )}
              {it.v}
            </div>
            <div className="mt-2 text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-white/80">{it.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ───────────── Covers on a shelf ───────────── */

export function BFCovers() {
  const row = (
    <div className="flex shrink-0 items-end gap-6 pr-6">
      {BF_COVERS.map((src) => (
        <img
          key={src}
          src={src}
          alt=""
          loading="lazy"
          className="bf-reflect h-44 sm:h-56 w-auto rounded-[3px] shadow-[0_24px_40px_-18px_rgba(0,0,0,1)] ring-1 ring-white/10 transition duration-500 hover:-translate-y-2"
        />
      ))}
    </div>
  );
  return (
    <section className="relative bg-[#0b0908] pt-20 pb-28 overflow-hidden" aria-label="Books on our shelves">
      <div className="absolute inset-x-0 bottom-16 h-40 bg-[radial-gradient(ellipse_at_center,rgba(212,162,76,0.10),transparent_70%)] pointer-events-none" aria-hidden />
      <Reveal className="text-center px-4 mb-12">
        <Ornament />
        <p className="mt-5 font-serif text-2xl sm:text-3xl text-[#f5f1e8]">
          Faith-filled titles on our shelves — <span className="italic text-[#d4a24c]">yours could be next.</span>
        </p>
      </Reveal>
      <div className="relative">
        <div className="bf-marquee-slow flex w-max hover:[animation-play-state:paused]">
          {row}
          {row}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 sm:w-56 bg-gradient-to-r from-[#0b0908] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 sm:w-56 bg-gradient-to-l from-[#0b0908] to-transparent" />
      </div>
    </section>
  );
}

/* ───────────── How it works ───────────── */

const STEPS = [
  {
    n: "01",
    icon: ClipboardCheck,
    t: "Reserve your deal",
    d: `Fill in the short form before the countdown ends. Your Black Friday price (up to ${BF.discount}% off) is locked in, with no payment needed.`,
  },
  {
    n: "02",
    icon: Users,
    t: "Meet your team",
    d: "A publishing consultant reviews your manuscript for free and builds a plan around your goals and timeline.",
  },
  {
    n: "03",
    icon: BookOpenCheck,
    t: "Share your message",
    d: "We edit, design, publish and distribute your book to readers in 220+ countries. You keep your rights.",
  },
];

export function BFProcess() {
  return (
    <section id="how" className="relative bg-[#0e0b0a] py-24 lg:py-32 overflow-hidden">
      <PhotoBackdrop src="/img/Our Books Section.jpg" opacity={0.12} />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0b0908] via-transparent to-[#0b0908]" aria-hidden />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-16">
          <Eyebrow center>How it works</Eyebrow>
          <h2 className="mt-5 font-serif text-4xl sm:text-5xl font-bold text-[#f5f1e8] leading-tight">
            From manuscript to bookshelf <span className="italic text-[#d4a24c]">in three steps</span>
          </h2>
        </Reveal>

        <div className="relative grid md:grid-cols-3 gap-6">
          <div className="hidden md:block absolute top-[52px] left-[18%] right-[18%] border-t border-dashed border-[#d4a24c]/35" aria-hidden />
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.12}>
              <div className="group relative h-full rounded-2xl border border-white/10 bg-[#120f0d]/80 backdrop-blur-md px-7 pb-8 pt-0 text-center transition hover:border-[#dc2626]/40">
                <div className="relative -mt-0 pt-6 flex justify-center">
                  <div className="relative grid place-items-center size-[60px] rounded-full bg-[#0b0908] border border-[#dc2626]/50 shadow-[0_0_0_8px_rgba(18,15,13,0.9),0_0_40px_-6px_rgba(220,38,38,0.5)]">
                    <s.icon className="size-6 text-[#dc2626]" />
                  </div>
                </div>
                <p className="mt-6 text-[11px] font-bold tracking-[0.24em] text-[#d4a24c]">STEP {s.n}</p>
                <h3 className="mt-2 font-serif text-2xl font-bold text-[#f5f1e8]">{s.t}</h3>
                <p className="mt-3 text-[#a8a39a] leading-relaxed text-[15px]">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────── Testimonials ───────────── */

export function BFTestimonials() {
  return (
    <section id="reviews" className="relative bg-[#0b0908] py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[900px] rounded-full bg-[radial-gradient(closest-side,rgba(212,162,76,0.07),transparent)]" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-16">
          <Ornament />
          <h2 className="mt-6 font-serif text-4xl sm:text-5xl font-bold text-[#f5f1e8] leading-tight">Authors who took the leap</h2>
          <p className="mt-4 text-[#a8a39a]">Real words from writers who trusted us with their message.</p>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-5 md:items-center">
          {BF_TESTIMONIALS.map((t, i) => {
            const mid = i === 1;
            const initials = t.name.split(" ").map((x) => x[0]).join("");
            return (
              <Reveal key={t.name} delay={i * 0.1}>
                <figure
                  className={`relative h-full rounded-2xl p-8 flex flex-col ${
                    mid
                      ? "border border-[#dc2626]/40 bg-gradient-to-b from-[#2a0c0c] to-[#120f0d] md:py-12 shadow-[0_40px_80px_-40px_rgba(220,38,38,0.5)]"
                      : "border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent"
                  }`}
                >
                  <Quote className="absolute top-6 right-6 size-12 text-[#dc2626]/15 fill-[#dc2626]/10" aria-hidden />
                  <div className="flex text-[#d4a24c]">
                    {Array.from({ length: 5 }).map((_, k) => <Star key={k} className="size-4 fill-current" />)}
                  </div>
                  <blockquote className="mt-5 font-serif text-xl leading-relaxed text-[#f5f1e8] flex-1">“{t.text}”</blockquote>
                  <figcaption className="mt-7 pt-5 border-t border-white/10 flex items-center gap-3 text-sm">
                    <span className="grid place-items-center size-10 rounded-full bg-[#d4a24c]/15 border border-[#d4a24c]/30 font-serif font-bold text-[#d4a24c]">
                      {initials}
                    </span>
                    <span>
                      <span className="block font-bold text-[#f5f1e8]">{t.name}</span>
                      <span className="text-xs text-[#a8a39a]">Published author</span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ───────────── FAQ ───────────── */

export function BFFaq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative bg-[#0e0b0a] py-24 lg:py-32 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <div className="lg:sticky lg:top-32 text-center lg:text-left">
            <Eyebrow>Questions</Eyebrow>
            <h2 className="mt-5 font-serif text-4xl sm:text-5xl font-bold text-[#f5f1e8] leading-tight">
              Before you <span className="italic text-[#d4a24c]">claim</span>
            </h2>
            <p className="mt-4 text-[#a8a39a] max-w-md mx-auto lg:mx-0">
              Everything you need to know about the Black Friday offer. Still unsure? Talk to a real person.
            </p>
            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-left max-w-md mx-auto lg:mx-0">
              <p className="font-serif text-xl text-[#f5f1e8]">Speak with a publishing consultant</p>
              <div className="mt-5 grid sm:grid-cols-2 gap-3">
                <button
                  onClick={openChat}
                  className="chat_button inline-flex items-center justify-center gap-2 rounded-md bg-[#dc2626] hover:bg-[#b91c1c] text-white px-4 py-3 text-xs font-bold uppercase tracking-[0.12em] transition cursor-pointer"
                >
                  <MessageCircle className="size-4" /> Live chat
                </button>
                <a
                  href={BF.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-white/20 hover:border-white text-[#f5f1e8] px-4 py-3 text-xs font-bold uppercase tracking-[0.12em] transition"
                >
                  <Phone className="size-4" /> Call us
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="space-y-3">
            {BF_FAQ.map((f, i) => {
              const isOpen = open === i;
              return (
                <div
                  key={f.q}
                  className={`rounded-xl border transition ${
                    isOpen ? "border-[#dc2626]/40 bg-gradient-to-b from-[#1c0e0c] to-[#120f0d]" : "border-white/10 bg-[#120f0d]/60 hover:border-white/20"
                  }`}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-6 px-6 py-5 text-left cursor-pointer"
                  >
                    <span className="font-serif text-lg sm:text-xl text-[#f5f1e8]">{f.q}</span>
                    <span className={`shrink-0 grid place-items-center size-8 rounded-full border transition ${isOpen ? "bg-[#dc2626] border-[#dc2626] rotate-180" : "border-white/20"}`}>
                      <ChevronDown className="size-4 text-white" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 pr-14 text-[#a8a39a] leading-relaxed">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────── Final CTA ───────────── */

export function BFFinalCta() {
  return (
    <section id="contact" className="relative overflow-hidden bg-[#0b0908] py-24 lg:py-32">
      <PhotoBackdrop src="/img/Get In Touch  Contact Section.jpg" opacity={0.3} position="left center" />
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b0908]/40 via-[#0b0908]/70 to-[#0b0908]" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#0e0b0a] to-transparent" />
        <div className="absolute top-1/2 left-0 -translate-y-1/2 h-[600px] w-[800px] rounded-full bg-[radial-gradient(closest-side,rgba(220,38,38,0.18),transparent)]" />
        <div className="absolute inset-0 bf-grain" />
      </div>
      <Particles density={0.00004} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-14 items-center">
        <Reveal className="text-center lg:text-left">
          <Eyebrow>Last call</Eyebrow>
          <h2 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#f5f1e8] leading-[1.05]">
            Don't let another year pass with your book <span className="italic text-[#dc2626]">still on the shelf.</span>
          </h2>
          <p className="mt-6 text-lg text-[#c9c2b5] max-w-lg mx-auto lg:mx-0">
            When the timer hits zero, Black Friday pricing is gone. Reserve up to {BF.discount}% off now — it takes under a minute.
          </p>
          <div className="mt-8 flex justify-center lg:justify-start"><Countdown /></div>
          <a href={BF.phoneHref} className="mt-8 inline-flex items-center gap-3 text-[#f5f1e8] hover:text-[#d4a24c] transition">
            <span className="grid place-items-center size-11 rounded-full border border-white/15 bg-black/30"><Phone className="size-4" /></span>
            <span className="text-left">
              <span className="block text-[11px] uppercase tracking-[0.2em] text-[#a8a39a]">Prefer to talk?</span>
              <span className="font-bold">{BF.phoneDisplay}</span>
            </span>
          </a>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="rounded-2xl p-px bg-gradient-to-br from-[#d4a24c]/60 via-white/10 to-[#dc2626]/60 shadow-[0_40px_120px_-40px_rgba(220,38,38,0.6)]">
            <div className="rounded-[15px] bg-[#120f0d]/95 backdrop-blur-xl p-6 sm:p-9">
              <p className="font-serif text-3xl text-[#f5f1e8]">Claim your Black Friday price</p>
              <p className="mt-1 mb-6 text-sm text-[#a8a39a]">Tell us a little about your book and we'll reach out within one business day.</p>
              <LeadForm />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────── Claim modal ───────────── */

export function BFClaimModal({ open, service, onClose }: { open: boolean; service: string; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label="Claim your Black Friday deal"
        >
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            initial={{ y: 30, scale: 0.97 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 20, scale: 0.98 }}
            transition={{ duration: 0.4, ease }}
            className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#120f0d] shadow-2xl"
          >
            <button onClick={onClose} aria-label="Close" className="absolute top-4 right-4 z-10 grid place-items-center size-9 rounded-full bg-white/10 hover:bg-white/20 text-white transition cursor-pointer">
              <X className="size-4" />
            </button>
            <div className="bg-[repeating-linear-gradient(-45deg,#0b0908_0_10px,#151110_10px_20px)] border-b border-white/10 px-7 pt-8 pb-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#dc2626]">Black Friday · {UP_TO} off</p>
              <p className="mt-2 font-serif text-3xl text-[#f5f1e8] pr-10">{service ? `Claim: ${service}` : "Reserve your discount"}</p>
              <div className="mt-4"><Countdown size="sm" /></div>
            </div>
            <div className="p-7">
              <LeadForm key={service} defaultService={service} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ───────────── Mobile sticky bar ───────────── */

export function BFStickyBar({ onClaim }: { onClaim: () => void }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const nearEnd = window.innerHeight + window.scrollY > document.body.scrollHeight - 900;
      setShow(window.scrollY > 700 && !nearEnd);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          transition={{ duration: 0.35, ease }}
          className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-white/10 bg-[#0b0908]/95 backdrop-blur-md px-4 py-3 flex items-center justify-between gap-3"
        >
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#dc2626]">Black Friday</p>
            <p className="font-serif text-lg text-[#f5f1e8] leading-tight">{UP_TO} off publishing</p>
          </div>
          <button onClick={onClaim} className="contact_button rounded-md bg-[#dc2626] text-white px-5 py-3 text-xs font-bold uppercase tracking-[0.14em]">
            Claim now
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
