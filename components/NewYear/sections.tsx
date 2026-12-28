"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BookOpenCheck,
  CalendarCheck,
  Check,
  ChevronDown,
  ClipboardCheck,
  FileSearch,
  MessageCircle,
  MessagesSquare,
  Phone,
  Quote,
  Star,
  Users,
  X,
} from "lucide-react";
import { useCountAnimation } from "@/hooks/useCountAnimation";
import { UP_TO, NY, NY_BONUSES, NY_BUNDLE, NY_CARRY, NY_COVERS, NY_FAQ, NY_LEAVE, NY_SERVICES, NY_TESTIMONIALS } from "./config";
import { Countdown } from "./countdown";
import { Eyebrow, Fireworks, PhotoBackdrop, Seal, Spark, SparkDivider, StarField } from "./decor";
import { LeadForm } from "./lead-form";

const ease = [0.22, 1, 0.36, 1] as const;

/** Details a visitor already typed into the resolution card, carried into the claim popup. */
export type Prefill = { name?: string; title?: string };
export type ClaimFn = (service?: string, prefill?: Prefill) => void;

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

/** Opens the LiveChat widget if it has loaded; otherwise falls back to a phone call so the button never does nothing. */
function openChat() {
  const w = window as unknown as { LiveChatWidget?: { call: (a: string) => void } };
  if (w.LiveChatWidget) w.LiveChatWidget.call("maximize");
  else window.location.href = NY.phoneHref;
}

/** Tracks the cursor so a soft gold spotlight follows it across a card. */
function spotlight(e: React.MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

const RED_BTN =
  "relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-md bg-gradient-to-b from-[#e03b3b] to-[#b3141b] hover:from-[#ea4a4a] hover:to-[#c21a21] text-white font-bold uppercase tracking-[0.14em] transition cursor-pointer shadow-[0_12px_40px_-12px_rgba(212,42,42,0.8)] ring-1 ring-inset ring-white/15";

/* ───────────── Deals ───────────── */

type Service = (typeof NY_SERVICES)[number];

function DealCard({ s, onClaim, className = "" }: { s: Service; onClaim: ClaimFn; className?: string }) {
  const featured = !!s.featured;

  return (
    <article
      onMouseMove={spotlight}
      className={`ny-spot group relative isolate overflow-hidden rounded-2xl border border-white/10 bg-[#0b1022] transition duration-500 hover:border-[#e9c979]/45 hover:shadow-[0_40px_90px_-40px_rgba(233,201,121,0.45)] ${className}`}
    >
      <img
        src={s.image}
        alt=""
        loading="lazy"
        className="absolute inset-0 -z-10 size-full object-cover transition duration-[1.2s] ease-out group-hover:scale-105"
      />
      <div
        className={`absolute inset-0 -z-10 ${
          featured
            ? "bg-gradient-to-t from-[#060914] via-[#060914]/75 to-[#060914]/10"
            : "bg-gradient-to-t from-[#060914] via-[#060914]/70 to-[#060914]/10"
        }`}
      />

      <div className={`relative z-[2] h-full flex flex-col ${featured ? "p-7 sm:p-10" : "p-6 sm:p-7"}`}>
        <div className="flex items-start justify-between gap-3">
          {featured ? (
            <span className="inline-flex items-center gap-2 rounded-full border border-[#e9c979]/40 bg-black/40 backdrop-blur px-3.5 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-[#f8e7b5]">
              <Star className="size-3 fill-current" /> Most popular
            </span>
          ) : (
            <span />
          )}
          {!featured && <Seal off={s.off} className="-mt-2 -mr-2 transition duration-500 group-hover:rotate-12" />}
        </div>

        <div className="mt-auto pt-10">
          {featured && (
            <div className="flex items-end gap-3 mb-5">
              <span className="ny-display font-bold leading-[0.8] text-[5rem] sm:text-[6.5rem] ny-gold-text">{s.off}%</span>
              <span className="pb-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#fbf6ea]/85 leading-tight">
                Off to start
                <br />
                {NY.year}
              </span>
            </div>
          )}

          <h3 className={`font-serif font-bold text-[#fbf6ea] leading-tight ${featured ? "text-3xl sm:text-4xl" : "text-2xl"}`}>{s.title}</h3>
          <p className={`mt-2 text-[#cfd5e4] leading-relaxed ${featured ? "text-base max-w-md" : "text-sm"}`}>{s.text}</p>

          {featured ? (
            <ul className="mt-6 grid sm:grid-cols-3 gap-2.5">
              {s.perks.map((p) => (
                <li key={p} className="flex items-start gap-2 text-sm text-[#fbf6ea]">
                  <Check className="size-4 mt-0.5 text-[#e9c979] shrink-0" /> {p}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#e9c979]/90">
              {s.perks.map((p, i) => (
                <span key={p} className="flex items-center gap-3">
                  {i > 0 && <span className="size-1 rounded-full bg-[#e9c979]/50" aria-hidden />}
                  {p}
                </span>
              ))}
            </p>
          )}

          {featured ? (
            <button onClick={() => onClaim(s.title)} className={`contact_button group/btn mt-8 px-7 py-4 text-sm ${RED_BTN}`}>
              <span className="ny-shine" aria-hidden />
              <span className="relative">Claim {s.off}% off</span>
              <ArrowRight className="relative size-4 transition-transform group-hover/btn:translate-x-1" />
            </button>
          ) : (
            <button
              onClick={() => onClaim(s.title)}
              className="contact_button mt-5 inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[#fbf6ea] transition group-hover:border-[#d42a2a] group-hover:bg-[#d42a2a] cursor-pointer"
            >
              Claim deal <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export function NyDeals({ onClaim }: { onClaim: ClaimFn }) {
  const [featured, ...rest] = NY_SERVICES;

  return (
    <section id="deals" className="relative bg-[#060914] py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[520px] w-[1000px] rounded-full bg-[radial-gradient(closest-side,rgba(38,54,128,0.45),transparent)]" />
        <div className="absolute inset-0 ny-sparks" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="grid lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <Eyebrow>The New Year offer</Eyebrow>
            <h2 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-[4rem] font-bold text-[#fbf6ea] leading-[1.02]">
              New year prices <br className="hidden sm:block" />
              <span className="italic ny-gold-text pr-1">on every service.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:justify-self-end">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur p-5 sm:p-6">
              <p className="text-sm text-[#aab3c9] leading-relaxed">
                Pick one service or take them all. Your New Year price is locked in the moment you reserve — start whenever you&apos;re ready.
              </p>
              <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#e9c979]">Prices end in</span>
                <Countdown size="sm" />
              </div>
            </div>
          </div>
        </Reveal>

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
            <div onMouseMove={spotlight} className="ny-spot relative isolate overflow-hidden rounded-2xl border border-[#e9c979]/35 bg-[#0a1024]">
              <img
                src={NY_BUNDLE.image}
                alt=""
                loading="lazy"
                className="absolute inset-y-0 right-0 -z-10 h-full w-full lg:w-[62%] object-cover object-[82%_center] opacity-50 lg:opacity-100"
              />
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0a1024] via-[#0a1024]/90 to-[#0a1024]/30 lg:via-[#0a1024]/70 lg:to-transparent" />
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#e9c979]/70 to-transparent" aria-hidden />

              <div className="relative z-[2] grid lg:grid-cols-2 gap-8 p-7 sm:p-10 lg:p-14">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#e9c979] text-[#17120a] px-3.5 py-1.5 text-[10px] font-black uppercase tracking-[0.2em]">
                    <Spark className="size-3" /> Best value · {UP_TO} off
                  </span>
                  <h3 className="mt-5 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#fbf6ea] leading-tight">{NY_BUNDLE.title}</h3>
                  <p className="mt-3 text-[#cfd5e4] max-w-lg leading-relaxed">{NY_BUNDLE.text}</p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {NY_BUNDLE.includes.map((x) => (
                      <span key={x} className="rounded-full border border-white/15 bg-black/30 backdrop-blur px-3.5 py-1.5 text-xs text-[#fbf6ea]">
                        {x}
                      </span>
                    ))}
                  </div>
                  <ul className="mt-5 space-y-1.5">
                    {NY_BONUSES.map((b) => (
                      <li key={b.title} className="flex items-center gap-2 text-sm text-[#dde2ee]">
                        <Check className="size-4 text-[#e9c979]" /> <span>Plus: {b.title.toLowerCase()}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={() => onClaim("Complete Publishing Package")}
                      className="contact_button group/btn relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-md bg-[#e9c979] hover:bg-[#f3d78e] text-[#17120a] px-7 py-4 text-sm font-black uppercase tracking-[0.14em] transition cursor-pointer"
                    >
                      <span className="ny-shine" aria-hidden />
                      <span className="relative whitespace-nowrap">Claim the package</span>
                      <ArrowRight className="relative size-4" />
                    </button>
                    <button
                      onClick={openChat}
                      className="chat_button inline-flex items-center justify-center gap-2 rounded-md border border-white/25 hover:border-white text-[#fbf6ea] px-6 py-4 text-sm font-bold uppercase tracking-[0.12em] transition cursor-pointer"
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

export function NyStats() {
  const ref = useRef<HTMLElement>(null);
  const titles = useCountAnimation(100, 2500, "+", ref);
  const retailers = useCountAnimation(40000, 2500, "+", ref);
  const countries = useCountAnimation(220, 2500, "+", ref);
  const items = [
    { v: titles.count, l: "Titles published" },
    { v: retailers.count, l: "Retailers reached" },
    { v: countries.count, l: "Countries" },
    { v: `${NY.discount}%`, l: `Off to start ${NY.year}`, pre: "Up to" },
  ];
  return (
    <section ref={ref} className="relative overflow-hidden bg-gradient-to-r from-[#7a0b10] via-[#b3141b] to-[#7a0b10]">
      <div className="absolute inset-0 ny-sparks !opacity-[0.12]" aria-hidden />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#f8e7b5]/70 to-transparent" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#f8e7b5]/70 to-transparent" aria-hidden />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-2 lg:grid-cols-4 gap-y-10">
        {items.map((it, i) => (
          <div key={it.l} className={`text-center ${i > 0 ? "lg:border-l lg:border-white/15" : ""}`}>
            <div className="ny-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tabular-nums drop-shadow-[0_4px_20px_rgba(0,0,0,0.25)]">
              {"pre" in it && it.pre && (
                <span className="align-middle mr-2 font-sans text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-white/85">{it.pre}</span>
              )}
              {it.v}
            </div>
            <div className="mt-2.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#fbeec4]/90">{it.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ───────────── Three free bonuses (tickets) ───────────── */

const BONUS_ICONS = [FileSearch, MessagesSquare, CalendarCheck];

export function NyBonuses({ onClaim }: { onClaim: ClaimFn }) {
  return (
    <section id="bonuses" className="relative overflow-hidden bg-[linear-gradient(180deg,#060914,#0c1330_50%,#060914)] py-24 lg:py-32">
      <StarField count={50} seed={3} className="opacity-60" />
      <Fireworks every={3400} className="opacity-70" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <Eyebrow center>Three free bonuses</Eyebrow>
          <h2 className="mt-5 font-serif text-4xl sm:text-5xl font-bold text-[#fbf6ea] leading-tight">
            Start the year <span className="italic ny-gold-text pr-1">a step ahead</span>
          </h2>
          <p className="mt-4 text-[#aab3c9]">Every author who reserves before {NY.endsLabel} receives all three, at no cost.</p>
        </Reveal>

        <div className="grid lg:grid-cols-3 gap-6">
          {NY_BONUSES.map((b, i) => {
            const Icon = BONUS_ICONS[i % BONUS_ICONS.length];
            return (
              <Reveal key={b.title} delay={i * 0.1}>
                <div className="h-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)] transition duration-500 hover:-translate-y-1.5">
                  <article
                    className="ny-ticket relative h-full flex rounded-2xl bg-[linear-gradient(135deg,#fdf6e3,#f1dfae)] text-[#1a1f36]"
                    style={{ "--tear": "76px" } as React.CSSProperties}
                  >
                    {/* stub */}
                    <div className="relative w-[76px] shrink-0 flex flex-col items-center justify-between py-6 border-r-2 border-dashed border-[#1a1f36]/25">
                      <span className="ny-display text-3xl font-bold text-[#b3141b] leading-none">0{i + 1}</span>
                      <span className="[writing-mode:vertical-rl] rotate-180 text-[10px] font-black uppercase tracking-[0.34em] text-[#1a1f36]/70">
                        Admit one author
                      </span>
                      <Spark className="size-3.5 text-[#a9822e]" />
                    </div>
                    {/* body */}
                    <div className="relative flex-1 p-6 sm:p-7">
                      <div className="flex items-center justify-between gap-3">
                        <span className="grid place-items-center size-11 rounded-full bg-[#1a1f36] text-[#e9c979]">
                          <Icon className="size-5" />
                        </span>
                        <span className="-rotate-6 rounded-sm border-2 border-[#b3141b] px-2.5 py-1 text-[11px] font-black uppercase tracking-[0.2em] text-[#b3141b]">
                          Free
                        </span>
                      </div>
                      <h3 className="mt-5 font-serif text-2xl font-bold leading-tight">{b.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#3d4460]">{b.text}</p>
                      <p className="mt-5 pt-4 border-t border-[#1a1f36]/15 text-[10px] font-bold uppercase tracking-[0.2em] text-[#8a6a1f]">
                        Included with every {NY.year} reservation
                      </p>
                    </div>
                  </article>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-12 flex justify-center">
          <button onClick={() => onClaim()} className={`contact_button group px-8 py-4 text-sm ${RED_BTN}`}>
            <span className="ny-shine" aria-hidden />
            <span className="relative">Claim all 3 bonuses + {UP_TO.toLowerCase()} off</span>
            <ArrowRight className="relative size-4 transition-transform group-hover:translate-x-1" />
          </button>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────── The resolution (interactive) ───────────── */

export function NyResolution({ onClaim }: { onClaim: ClaimFn }) {
  const [title, setTitle] = useState("");
  const [name, setName] = useState("");
  const ready = title.trim().length > 0 || name.trim().length > 0;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    onClaim("", { name: name.trim(), title: title.trim() });
  };

  return (
    <section id="resolution" className="relative overflow-hidden bg-[#fbf6ea] text-[#1a1f36] py-24 lg:py-32">
      <div
        className="absolute inset-0 pointer-events-none opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(circle at 10% 15%, rgba(233,201,121,0.28), transparent 32%), radial-gradient(circle at 92% 85%, rgba(179,20,27,0.08), transparent 36%)",
        }}
        aria-hidden
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 lg:gap-14 items-center">
        <Reveal className="text-center lg:text-left">
          <Eyebrow tone="red">The resolution worth keeping</Eyebrow>
          <h2 className="mt-5 font-serif text-4xl sm:text-5xl font-bold leading-[1.05]">
            Most resolutions fade by February. <span className="italic text-[#b3141b]">This one ends up on a bookshelf.</span>
          </h2>
          <p className="mt-5 text-lg text-[#3d4460] leading-relaxed max-w-xl mx-auto lg:mx-0">
            You have carried this book long enough. This year, hand the manuscript to a team that will edit it, design it, publish it and place it in
            front of readers.
          </p>

          <div className="mt-9 grid sm:grid-cols-2 gap-5 text-left max-w-xl mx-auto lg:mx-0">
            <div className="rounded-xl border border-[#1a1f36]/12 bg-white/60 p-5">
              <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#1a1f36]/55">Leave in {NY.year - 1}</p>
              <ul className="mt-3.5 space-y-2.5">
                {NY_LEAVE.map((x) => (
                  <li key={x} className="flex items-start gap-2.5 text-sm text-[#1a1f36]/60">
                    <X className="size-4 mt-0.5 shrink-0 text-[#1a1f36]/35" />
                    <span className="line-through decoration-[#1a1f36]/30">{x}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-[#c9a24a]/60 bg-[linear-gradient(160deg,#fffdf6,#f7ecd0)] p-5 shadow-[0_20px_40px_-24px_rgba(169,130,46,0.7)]">
              <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#b3141b]">Carry into {NY.year}</p>
              <ul className="mt-3.5 space-y-2.5">
                {NY_CARRY.map((x) => (
                  <li key={x} className="flex items-start gap-2.5 text-sm font-semibold text-[#1a1f36]">
                    <Check className="size-4 mt-0.5 shrink-0 text-[#b3141b]" /> {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        {/* Resolution card */}
        <Reveal delay={0.1}>
          <div className="relative mx-auto max-w-md lg:max-w-lg">
            <div className="absolute -inset-3 sm:-inset-4 rounded-[26px] bg-[#1a1f36] rotate-[-2.5deg] shadow-[0_40px_80px_-30px_rgba(26,31,54,0.7)]" aria-hidden />
            <form
              onSubmit={submit}
              className="relative rounded-2xl bg-[#fffdf7] border border-[#c9a24a] px-6 sm:px-10 pt-9 pb-8 shadow-[0_30px_60px_-30px_rgba(26,31,54,0.55)]"
            >
              <span className="absolute inset-2 rounded-xl border border-[#c9a24a]/45 pointer-events-none" aria-hidden />
              <div className="relative text-center">
                <p className="ny-display text-[11px] font-bold uppercase tracking-[0.34em] text-[#8a6a1f]">My {NY.year} resolution</p>
                <SparkDivider className="mt-3 !text-[#c9a24a] [&>span]:!w-12" />
                <p className="mt-6 font-serif text-2xl sm:text-[1.75rem] leading-snug">This year, I will finally publish</p>
                <label htmlFor="ny-res-title" className="sr-only">
                  The working title of your book
                </label>
                <input
                  id="ny-res-title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  maxLength={80}
                  placeholder="the working title of your book"
                  className="ny-ink mt-3 text-center text-2xl sm:text-[1.75rem] py-1.5 text-[#b3141b]"
                />
                <p className="mt-6 font-serif text-lg text-[#3d4460]">and share the message God placed on my heart.</p>

                <div className="mt-8 grid grid-cols-5 gap-5 items-end text-left">
                  <div className="col-span-3">
                    <input
                      id="ny-res-name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      maxLength={60}
                      autoComplete="name"
                      placeholder="Your name"
                      className="ny-ink text-xl py-1"
                    />
                    <label htmlFor="ny-res-name" className="mt-1.5 block text-[10px] font-bold uppercase tracking-[0.2em] text-[#1a1f36]/55">
                      Signed
                    </label>
                  </div>
                  <div className="col-span-2">
                    <p className="font-serif italic text-xl py-1 border-b-[1.5px] border-[#1a1f36]/35 whitespace-nowrap">Jan 1, {NY.year}</p>
                    <p className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#1a1f36]/55">Dated</p>
                  </div>
                </div>

                <button type="submit" className={`contact_button group mt-9 w-full px-6 py-4 text-sm ${RED_BTN}`}>
                  <span className="ny-shine" aria-hidden />
                  <span className="relative">{ready ? "Make it official" : "Make this my resolution"}</span>
                  <ArrowRight className="relative size-4 transition-transform group-hover:translate-x-1" />
                </button>
                <p className="mt-3 text-xs text-[#3d4460]">
                  We&apos;ll hold {UP_TO.toLowerCase()} off for your book. No payment needed to reserve.
                </p>
              </div>
              {/* gold seal */}
              <div className="absolute -top-7 -right-3 sm:-right-7 rotate-12 ny-float">
                <Seal off={NY.discount} className="!size-[84px]" />
              </div>
            </form>
          </div>
          <figure className="mt-12 text-center max-w-md mx-auto">
            <blockquote className="font-serif italic text-lg text-[#3d4460]">“Write the vision, and make it plain upon tables, that he may run that readeth it.”</blockquote>
            <figcaption className="mt-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#8a6a1f]">Habakkuk 2:2</figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────── Covers on a shelf ───────────── */

export function NyCovers() {
  const row = (
    <div className="flex shrink-0 items-end gap-6 pr-6">
      {NY_COVERS.map((src) => (
        <img
          key={src}
          src={src}
          alt=""
          loading="lazy"
          className="ny-reflect h-44 sm:h-56 w-auto rounded-[3px] shadow-[0_24px_40px_-18px_rgba(0,0,0,1)] ring-1 ring-white/10 transition duration-500 hover:-translate-y-2"
        />
      ))}
    </div>
  );
  return (
    <section className="relative bg-[#060914] pt-20 pb-28 overflow-hidden" aria-label="Books on our shelves">
      <div className="absolute inset-x-0 bottom-16 h-40 bg-[radial-gradient(ellipse_at_center,rgba(233,201,121,0.12),transparent_70%)] pointer-events-none" aria-hidden />
      <Reveal className="text-center px-4 mb-12">
        <SparkDivider />
        <p className="mt-5 font-serif text-2xl sm:text-3xl text-[#fbf6ea]">
          Faith-filled titles already on the shelf — <span className="italic text-[#e9c979]">yours could join them in {NY.year}.</span>
        </p>
      </Reveal>
      <div className="relative">
        <div className="ny-marquee-slow flex w-max hover:[animation-play-state:paused]">
          {row}
          {row}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 sm:w-56 bg-gradient-to-r from-[#060914] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 sm:w-56 bg-gradient-to-l from-[#060914] to-transparent" />
      </div>
    </section>
  );
}

/* ───────────── How it works ───────────── */

const STEPS = [
  {
    n: "01",
    icon: ClipboardCheck,
    t: "Reserve your price",
    d: `Fill in the short form before ${NY.endsLabel}. Your New Year price (up to ${NY.discount}% off) is locked in, with no payment needed.`,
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

export function NyProcess() {
  return (
    <section id="how" className="relative bg-[#080c1e] py-24 lg:py-32 overflow-hidden">
      <PhotoBackdrop src="/img/Our Books Section.jpg" opacity={0.08} />
      <div className="absolute inset-0 bg-gradient-to-b from-[#060914] via-transparent to-[#060914]" aria-hidden />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-16">
          <Eyebrow center>How it works</Eyebrow>
          <h2 className="mt-5 font-serif text-4xl sm:text-5xl font-bold text-[#fbf6ea] leading-tight">
            From resolution to bookshelf <span className="italic text-[#e9c979]">in three steps</span>
          </h2>
        </Reveal>

        <div className="relative grid md:grid-cols-3 gap-6">
          <div className="hidden md:block absolute top-[54px] left-[18%] right-[18%] border-t border-dashed border-[#e9c979]/35" aria-hidden />
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.12}>
              <div className="group relative h-full rounded-2xl border border-white/10 bg-[#0b1022]/85 backdrop-blur-md px-7 pb-8 text-center transition hover:border-[#e9c979]/40 overflow-hidden">
                <span className="ny-display absolute -right-2 -bottom-6 text-[7rem] font-bold leading-none text-white/[0.04] select-none" aria-hidden>
                  {s.n}
                </span>
                <div className="relative pt-6 flex justify-center">
                  <div className="grid place-items-center size-[60px] rounded-full bg-[radial-gradient(circle_at_32%_28%,#fff3cf,#e9c979_45%,#a9822e)] shadow-[0_0_0_8px_rgba(11,16,34,0.95),0_0_40px_-6px_rgba(233,201,121,0.6)]">
                    <s.icon className="size-6 text-[#17120a]" />
                  </div>
                </div>
                <p className="relative mt-6 text-[11px] font-bold tracking-[0.24em] text-[#e9c979]">STEP {s.n}</p>
                <h3 className="relative mt-2 font-serif text-2xl font-bold text-[#fbf6ea]">{s.t}</h3>
                <p className="relative mt-3 text-[#aab3c9] leading-relaxed text-[15px]">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────── Testimonials ───────────── */

export function NyTestimonials() {
  return (
    <section id="reviews" className="relative bg-[#060914] py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[900px] rounded-full bg-[radial-gradient(closest-side,rgba(233,201,121,0.08),transparent)]" />
        <div className="absolute inset-0 ny-sparks" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-16">
          <SparkDivider />
          <h2 className="mt-6 font-serif text-4xl sm:text-5xl font-bold text-[#fbf6ea] leading-tight">Authors who turned the page</h2>
          <p className="mt-4 text-[#aab3c9]">Real words from writers who trusted us with their message.</p>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-5 md:items-center">
          {NY_TESTIMONIALS.map((t, i) => {
            const mid = i === 1;
            const initials = t.name.split(" ").map((x) => x[0]).join("");
            return (
              <Reveal key={t.name} delay={i * 0.1}>
                <figure
                  className={`relative h-full rounded-2xl p-8 flex flex-col ${
                    mid
                      ? "border border-[#e9c979]/45 bg-gradient-to-b from-[#1b2452] to-[#0b1022] md:py-12 shadow-[0_40px_80px_-40px_rgba(233,201,121,0.45)]"
                      : "border border-white/10 bg-gradient-to-b from-white/[0.05] to-transparent"
                  }`}
                >
                  <Quote className="absolute top-6 right-6 size-12 text-[#e9c979]/15 fill-[#e9c979]/10" aria-hidden />
                  <div className="flex text-[#f8e7b5]">
                    {Array.from({ length: 5 }).map((_, k) => (
                      <Star key={k} className="size-4 fill-current" />
                    ))}
                  </div>
                  <blockquote className="mt-5 font-serif text-xl leading-relaxed text-[#fbf6ea] flex-1">“{t.text}”</blockquote>
                  <figcaption className="mt-7 pt-5 border-t border-white/10 flex items-center gap-3 text-sm">
                    <span className="grid place-items-center size-10 rounded-full bg-[#e9c979]/15 border border-[#e9c979]/30 font-serif font-bold text-[#e9c979]">
                      {initials}
                    </span>
                    <span>
                      <span className="block font-bold text-[#fbf6ea]">{t.name}</span>
                      <span className="text-xs text-[#aab3c9]">Published author</span>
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

export function NyFaq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative bg-[#080c1e] py-24 lg:py-32 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <div className="lg:sticky lg:top-36 text-center lg:text-left">
            <Eyebrow>Questions</Eyebrow>
            <h2 className="mt-5 font-serif text-4xl sm:text-5xl font-bold text-[#fbf6ea] leading-tight">
              Before you <span className="italic text-[#e9c979]">begin</span>
            </h2>
            <p className="mt-4 text-[#aab3c9] max-w-md mx-auto lg:mx-0">
              Everything you need to know about the New Year offer. Still unsure? Talk to a real person.
            </p>
            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-left max-w-md mx-auto lg:mx-0">
              <p className="font-serif text-xl text-[#fbf6ea]">Speak with a publishing consultant</p>
              <div className="mt-5 grid sm:grid-cols-2 gap-3">
                <button
                  onClick={openChat}
                  className="chat_button inline-flex items-center justify-center gap-2 rounded-md bg-[#b3141b] hover:bg-[#c21a21] text-white px-4 py-3 text-xs font-bold uppercase tracking-[0.12em] transition cursor-pointer"
                >
                  <MessageCircle className="size-4" /> Live chat
                </button>
                <a
                  href={NY.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-white/20 hover:border-white text-[#fbf6ea] px-4 py-3 text-xs font-bold uppercase tracking-[0.12em] transition"
                >
                  <Phone className="size-4" /> Call us
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="space-y-3">
            {NY_FAQ.map((f, i) => {
              const isOpen = open === i;
              const id = `ny-faq-${i}`;
              return (
                <div
                  key={f.q}
                  className={`rounded-xl border transition ${
                    isOpen ? "border-[#e9c979]/40 bg-gradient-to-b from-[#151d44] to-[#0b1022]" : "border-white/10 bg-[#0b1022]/60 hover:border-white/20"
                  }`}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={id}
                    className="w-full flex items-center justify-between gap-6 px-6 py-5 text-left cursor-pointer"
                  >
                    <span className="font-serif text-lg sm:text-xl text-[#fbf6ea]">{f.q}</span>
                    <span
                      className={`shrink-0 grid place-items-center size-8 rounded-full border transition ${
                        isOpen ? "bg-[#e9c979] border-[#e9c979] text-[#17120a] rotate-180" : "border-white/20 text-white"
                      }`}
                    >
                      <ChevronDown className="size-4" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={id}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 pr-14 text-[#aab3c9] leading-relaxed">{f.a}</p>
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

export function NyFinalCta() {
  return (
    <section id="contact" className="relative overflow-hidden bg-[linear-gradient(180deg,#080c1e,#0b1230)] py-24 lg:py-32">
      <PhotoBackdrop src="/new-year/chapter.webp" opacity={0.3} position="center" />
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute inset-0 bg-gradient-to-r from-[#060914]/80 via-[#060914]/70 to-[#060914]/85" />
        <div className="absolute top-1/2 left-0 -translate-y-1/2 h-[600px] w-[800px] rounded-full bg-[radial-gradient(closest-side,rgba(233,201,121,0.12),transparent)]" />
        <div className="absolute inset-0 ny-grain" />
      </div>
      <Fireworks every={3000} className="opacity-70" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-14 items-center">
        <Reveal className="text-center lg:text-left">
          <Eyebrow>Before the offer ends</Eyebrow>
          <h2 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#fbf6ea] leading-[1.05]">
            Don&apos;t let another year close with your book <span className="italic ny-gold-text pr-1">unpublished.</span>
          </h2>
          <figure className="mt-7 max-w-lg mx-auto lg:mx-0 border-l-2 border-[#e9c979]/60 pl-5 text-left">
            <blockquote className="font-serif italic text-xl text-[#e6eaf4]">“Behold, I will do a new thing; now it shall spring forth; shall ye not know it?”</blockquote>
            <figcaption className="mt-2 text-xs font-bold uppercase tracking-[0.2em] text-[#e9c979]">Isaiah 43:19</figcaption>
          </figure>
          <p className="mt-6 text-lg text-[#cfd5e4] max-w-lg mx-auto lg:mx-0">
            When the clock runs out on {NY.endsLabel}, New Year pricing is gone. Reserve up to {NY.discount}% off now — it takes under a minute.
          </p>
          <div className="mt-8 flex justify-center lg:justify-start">
            <Countdown />
          </div>
          <a href={NY.phoneHref} className="mt-8 inline-flex items-center gap-3 text-[#fbf6ea] hover:text-[#f8e7b5] transition">
            <span className="grid place-items-center size-11 rounded-full border border-white/15 bg-black/30">
              <Phone className="size-4" />
            </span>
            <span className="text-left">
              <span className="block text-[11px] uppercase tracking-[0.2em] text-[#aab3c9]">Prefer to talk?</span>
              <span className="font-bold">{NY.phoneDisplay}</span>
            </span>
          </a>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="rounded-2xl p-px bg-gradient-to-br from-[#e9c979]/70 via-white/10 to-[#d42a2a]/60 shadow-[0_40px_120px_-40px_rgba(233,201,121,0.45)]">
            <div className="rounded-[15px] bg-[#0b1022]/95 backdrop-blur-xl p-6 sm:p-9">
              <p className="font-serif text-3xl text-[#fbf6ea]">Claim your New Year price</p>
              <p className="mt-1 mb-6 text-sm text-[#aab3c9]">Tell us a little about the book and we&apos;ll reach out within one business day.</p>
              <LeadForm />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────── Claim modal ───────────── */

export function NyClaimModal({
  open,
  service,
  prefill,
  onClose,
}: {
  open: boolean;
  service: string;
  prefill: Prefill;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const name = prefill.name ?? "";
  const title = prefill.title ?? "";

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      // Keep keyboard focus inside the dialog
      if (e.key === "Tab" && dialogRef.current) {
        const els = dialogRef.current.querySelectorAll<HTMLElement>("button, input, select, textarea, a[href]");
        if (!els.length) return;
        const first = els[0];
        const last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // Start on the first field the visitor still has to fill in
    const t = setTimeout(() => {
      const fields = dialogRef.current?.querySelectorAll<HTMLInputElement>("input[name=name], input[name=email]");
      const target = Array.from(fields ?? []).find((f) => !f.value) ?? fields?.[0];
      target?.focus();
    }, 80);
    return () => {
      clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      prevFocus?.focus?.();
    };
  }, [open, onClose]);

  // Fit the whole popup on screen: if it would scroll, step through ny-t1…ny-t4 (see new-year.css)
  // until it fits. Re-runs whenever the content or the window changes size (errors, rotation).
  useEffect(() => {
    if (!open) return;
    let ro: ResizeObserver | undefined;
    const fit = () => {
      const el = dialogRef.current;
      if (!el) return;
      const steps = ["ny-t1", "ny-t2", "ny-t3", "ny-t4"];
      el.classList.remove(...steps);
      for (const step of steps) {
        if (el.scrollHeight <= el.clientHeight + 1) break;
        el.classList.add(step);
      }
    };
    const raf = requestAnimationFrame(() => {
      fit();
      const el = dialogRef.current;
      if (!el) return;
      ro = new ResizeObserver(fit);
      el.querySelectorAll(":scope > div").forEach((c) => ro!.observe(c));
    });
    window.addEventListener("resize", fit);
    return () => {
      cancelAnimationFrame(raf);
      ro?.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, [open]);

  const heading = title ? `Let’s publish “${title}”` : service ? `Claim: ${service}` : "Reserve your New Year price";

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
          aria-labelledby="ny-modal-title"
        >
          <div className="absolute inset-0 bg-[#02030a]/80 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            ref={dialogRef}
            initial={{ y: 30, scale: 0.97 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 20, scale: 0.98 }}
            transition={{ duration: 0.4, ease }}
            className="relative w-full max-w-lg max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden rounded-2xl border border-[#e9c979]/30 bg-[#0b1022] shadow-2xl"
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute top-4 right-4 z-10 grid place-items-center size-9 rounded-full bg-white/10 hover:bg-white/20 text-white transition cursor-pointer"
            >
              <X className="size-4" />
            </button>
            <div className="relative overflow-hidden border-b border-[#e9c979]/20 px-6 sm:px-7 pt-6 pb-5 bg-[linear-gradient(160deg,#141c44,#0b1022_60%)]">
              <span className="ny-display absolute -right-2 -bottom-7 text-[6.5rem] font-bold leading-none text-white/[0.05] select-none" aria-hidden>
                {NY.year}
              </span>
              <p className="ny-fit-eyebrow relative text-[11px] font-bold uppercase tracking-[0.22em] text-[#e9c979]">{NY.name} · {UP_TO} off + 3 free bonuses</p>
              <p id="ny-modal-title" className="relative mt-1.5 font-serif text-[1.65rem] sm:text-3xl leading-tight text-white pr-10 break-words">
                {heading}
              </p>
              <div className="ny-fit-timer relative mt-3">
                <Countdown size="sm" />
              </div>
            </div>
            <div className="px-6 sm:px-7 py-5 sm:py-6">
              <LeadForm key={`${service}|${name}|${title}`} dense defaultService={service} defaultName={name} defaultTitle={title} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ───────────── Mobile sticky bar ───────────── */

export function NyStickyBar({ onClaim }: { onClaim: () => void }) {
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
          className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-[#e9c979]/30 bg-[#060914]/95 backdrop-blur-md px-4 py-3 flex items-center justify-between gap-3"
        >
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#e9c979]">Ends {NY.endsLabel}</p>
            <p className="font-serif text-lg text-[#fbf6ea] leading-tight">{UP_TO} off publishing</p>
          </div>
          <button
            onClick={onClaim}
            className="contact_button inline-flex items-center gap-1.5 rounded-md bg-gradient-to-b from-[#e03b3b] to-[#b3141b] text-white px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] cursor-pointer"
          >
            Claim now <ArrowRight className="size-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
