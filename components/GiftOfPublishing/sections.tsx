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
  Heart,
  MessageCircle,
  Phone,
  Quote,
  Sparkles,
  Star,
  Users,
  X,
} from "lucide-react";
import { useCountAnimation } from "@/hooks/useCountAnimation";
import { UP_TO, GP, GP_BUNDLE, GP_COVERS, GP_FAQ, GP_GIFTS, GP_SERVICES, GP_TESTIMONIALS } from "./config";
import { Countdown } from "./countdown";
import { Bow, Eyebrow, Flake, HollyDivider, PhotoBackdrop, Snowfall, StarField } from "./decor";
import { LeadForm } from "./lead-form";

const ease = [0.22, 1, 0.36, 1] as const;

export type ClaimFn = (service?: string, gift?: boolean) => void;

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
  else window.location.href = GP.phoneHref;
}

/** Tracks the cursor so a soft gold spotlight follows it across a card. */
function spotlight(e: React.MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

/* ───────────── Deals ───────────── */

type Service = (typeof GP_SERVICES)[number];

/** A hanging bauble with the discount on it. */
function OrnamentTag({ off }: { off: number }) {
  return (
    <div className="gp-sway relative flex flex-col items-center" aria-label={`Save ${off}%`}>
      <span className="h-5 w-px bg-[#e0b356]/70" aria-hidden />
      <span className="h-2 w-4 rounded-t-sm bg-gradient-to-b from-[#f6d58a] to-[#a77a26]" aria-hidden />
      <span className="relative grid place-items-center size-[62px] rounded-full bg-[radial-gradient(circle_at_32%_28%,#ff6b6b,#c21a21_45%,#7a0b10)] shadow-[0_10px_24px_-6px_rgba(194,26,33,0.8)] text-white leading-none">
        <span className="absolute top-2 left-3 h-3 w-2 rounded-full bg-white/40 rotate-[-30deg]" aria-hidden />
        <span className="text-[8px] font-bold uppercase tracking-[0.14em] opacity-90">Save</span>
        <span className="text-lg font-black -mt-3">{off}%</span>
      </span>
    </div>
  );
}

function DealCard({ s, onClaim, className = "" }: { s: Service; onClaim: ClaimFn; className?: string }) {
  const featured = !!s.featured;

  return (
    <article
      onMouseMove={spotlight}
      className={`gp-spot group relative isolate overflow-hidden rounded-2xl border border-white/10 bg-[#0b1c15] transition duration-500 hover:border-[#e0b356]/45 hover:shadow-[0_40px_90px_-40px_rgba(224,179,86,0.45)] ${className}`}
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
            ? "bg-gradient-to-t from-[#06130e] via-[#06130e]/75 to-[#06130e]/10"
            : "bg-gradient-to-t from-[#06130e] via-[#06130e]/65 to-[#06130e]/5"
        }`}
      />

      <div className={`relative z-[2] h-full flex flex-col ${featured ? "p-7 sm:p-10" : "p-6 sm:p-7"}`}>
        <div className="flex items-start justify-between gap-3">
          {featured ? (
            <span className="inline-flex items-center gap-2 rounded-full border border-[#e0b356]/40 bg-black/40 backdrop-blur px-3.5 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-[#f6d58a]">
              <Star className="size-3 fill-current" /> Most popular
            </span>
          ) : (
            <span />
          )}
          {!featured && (
            <div className="-mt-6 sm:-mt-7">
              <OrnamentTag off={s.off} />
            </div>
          )}
        </div>

        <div className="mt-auto pt-10">
          {featured && (
            <div className="flex items-end gap-3 mb-5">
              <span className="font-serif font-bold leading-[0.8] text-[5.5rem] sm:text-[7rem] gp-gold-text">{s.off}%</span>
              <span className="pb-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#fdf8ee]/85 leading-tight">
                Off this
                <br />
                Christmas
              </span>
            </div>
          )}

          <h3 className={`font-serif font-bold text-[#fdf8ee] leading-tight ${featured ? "text-3xl sm:text-4xl" : "text-2xl"}`}>{s.title}</h3>
          <p className={`mt-2 text-[#cfd8d2] leading-relaxed ${featured ? "text-base max-w-md" : "text-sm"}`}>{s.text}</p>

          {featured ? (
            <ul className="mt-6 grid sm:grid-cols-3 gap-2.5">
              {s.perks.map((p) => (
                <li key={p} className="flex items-start gap-2 text-sm text-[#fdf8ee]">
                  <Check className="size-4 mt-0.5 text-[#e0b356] shrink-0" /> {p}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#e0b356]/90">
              {s.perks.map((p, i) => (
                <span key={p} className="flex items-center gap-3">
                  {i > 0 && <span className="size-1 rounded-full bg-[#e0b356]/50" aria-hidden />}
                  {p}
                </span>
              ))}
            </p>
          )}

          {featured ? (
            <button
              onClick={() => onClaim(s.title)}
              className="contact_button group/btn relative mt-8 inline-flex items-center gap-2 overflow-hidden rounded-md bg-gradient-to-b from-[#e03b3b] to-[#b3141b] px-7 py-4 text-sm font-bold uppercase tracking-[0.14em] text-white transition cursor-pointer shadow-[0_12px_40px_-12px_rgba(212,42,42,0.8)]"
            >
              <span className="gp-shine" aria-hidden />
              <span className="relative">Claim this gift</span>
              <ArrowRight className="relative size-4 transition-transform group-hover/btn:translate-x-1" />
            </button>
          ) : (
            <button
              onClick={() => onClaim(s.title)}
              className="contact_button mt-5 inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[#fdf8ee] transition group-hover:border-[#d42a2a] group-hover:bg-[#d42a2a] cursor-pointer"
            >
              Claim deal <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export function GpDeals({ onClaim }: { onClaim: ClaimFn }) {
  const [featured, ...rest] = GP_SERVICES;

  return (
    <section id="deals" className="relative bg-[#06130e] py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[520px] w-[1000px] rounded-full bg-[radial-gradient(closest-side,rgba(31,107,74,0.3),transparent)]" />
        <div className="absolute inset-0 gp-flakes" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="grid lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <Eyebrow>Gifts under the tree</Eyebrow>
            <h2 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-[4rem] font-bold text-[#fdf8ee] leading-[1.02]">
              Every service, <br className="hidden sm:block" />
              <span className="italic gp-gold-text">wrapped in savings.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:justify-self-end">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur p-5 sm:p-6">
              <p className="text-sm text-[#b9c4bc] leading-relaxed">
                Pick one service or unwrap them all. Your Christmas price is locked in the moment you reserve — start whenever you&apos;re ready.
              </p>
              <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#e0b356]">Deals end in</span>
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

          {/* Bundle — wrapped with a ribbon */}
          <Reveal className="md:col-span-2 lg:col-span-12">
            <div onMouseMove={spotlight} className="gp-spot relative isolate overflow-hidden rounded-2xl border border-[#e0b356]/35 bg-[#0a1a13]">
              <img
                src={GP_BUNDLE.image}
                alt=""
                loading="lazy"
                className="absolute inset-y-0 right-0 -z-10 h-full w-full lg:w-[65%] object-cover object-center opacity-60 lg:opacity-100"
              />
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0a1a13] via-[#0a1a13]/90 to-[#0a1a13]/20 lg:via-[#0a1a13]/80 lg:to-transparent" />
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#e0b356]/70 to-transparent" aria-hidden />
              {/* ribbon */}
              <div className="hidden lg:block absolute inset-y-0 left-[46%] w-4 bg-gradient-to-r from-[#8f0f15] via-[#d42a2a] to-[#8f0f15] opacity-80" aria-hidden />
              <Bow className="hidden lg:block absolute left-[46%] -translate-x-[calc(50%-8px)] -top-1 w-24" />

              <div className="relative z-[2] grid lg:grid-cols-2 gap-8 p-7 sm:p-10 lg:p-14">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#e0b356] text-[#0b1c15] px-3.5 py-1.5 text-[10px] font-black uppercase tracking-[0.2em]">
                    <Gift className="size-3.5" /> Best value · {UP_TO} off
                  </span>
                  <h3 className="mt-5 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#fdf8ee] leading-tight">{GP_BUNDLE.title}</h3>
                  <p className="mt-3 text-[#cfd8d2] max-w-lg leading-relaxed">{GP_BUNDLE.text}</p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {GP_BUNDLE.includes.map((x) => (
                      <span key={x} className="rounded-full border border-white/15 bg-black/30 backdrop-blur px-3.5 py-1.5 text-xs text-[#fdf8ee]">
                        {x}
                      </span>
                    ))}
                  </div>
                  <ul className="mt-5 space-y-1.5">
                    {GP_GIFTS.map((b) => (
                      <li key={b.title} className="flex items-center gap-2 text-sm text-[#dfe6e1]">
                        <Check className="size-4 text-[#e0b356]" /> <span>Plus: {b.title.toLowerCase()}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={() => onClaim("Complete Publishing Package")}
                      className="contact_button group/btn relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-md bg-[#e0b356] hover:bg-[#ecc46e] text-[#0b1c15] px-7 py-4 text-sm font-black uppercase tracking-[0.14em] transition cursor-pointer"
                    >
                      <span className="gp-shine" aria-hidden />
                      <span className="relative whitespace-nowrap">Claim the bundle</span>
                      <ArrowRight className="relative size-4" />
                    </button>
                    <button
                      onClick={openChat}
                      className="chat_button inline-flex items-center justify-center gap-2 rounded-md border border-white/25 hover:border-white text-[#fdf8ee] px-6 py-4 text-sm font-bold uppercase tracking-[0.12em] transition cursor-pointer"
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

export function GpStats() {
  const ref = useRef<HTMLElement>(null);
  const titles = useCountAnimation(100, 2500, "+", ref);
  const retailers = useCountAnimation(40000, 2500, "+", ref);
  const countries = useCountAnimation(220, 2500, "+", ref);
  const items = [
    { v: titles.count, l: "Titles published" },
    { v: retailers.count, l: "Retailers reached" },
    { v: countries.count, l: "Countries" },
    { v: `${GP.discount}%`, l: "Off this Christmas", pre: "Up to" },
  ];
  return (
    <section ref={ref} className="relative overflow-hidden bg-gradient-to-r from-[#7a0b10] via-[#b3141b] to-[#7a0b10]">
      <div className="absolute inset-0 gp-flakes !opacity-[0.12]" aria-hidden />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#f6d58a]/70 to-transparent" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#f6d58a]/70 to-transparent" aria-hidden />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-2 lg:grid-cols-4 gap-y-10">
        {items.map((it, i) => (
          <div key={it.l} className={`text-center ${i > 0 ? "lg:border-l lg:border-white/15" : ""}`}>
            <div className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white tabular-nums drop-shadow-[0_4px_20px_rgba(0,0,0,0.25)]">
              {"pre" in it && it.pre && (
                <span className="align-middle mr-2 font-sans text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-white/85">{it.pre}</span>
              )}
              {it.v}
            </div>
            <div className="mt-2 text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#fbe7b0]/90">{it.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ───────────── Unwrap your gifts (interactive) ───────────── */

function GiftBox({
  gift,
  index,
  open,
  onOpen,
}: {
  gift: (typeof GP_GIFTS)[number];
  index: number;
  open: boolean;
  onOpen: () => void;
}) {
  return (
    <div className="relative flex flex-col items-center text-center">
      <button
        type="button"
        onClick={onOpen}
        disabled={open}
        aria-expanded={open}
        aria-label={open ? `Gift ${index + 1}: ${gift.title}` : `Unwrap gift ${index + 1}`}
        className={`gp-wiggle relative w-40 sm:w-44 h-40 sm:h-44 cursor-pointer disabled:cursor-default focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f6d58a] rounded-xl ${open ? "gp-open" : "gp-float"}`}
        style={{ animationDelay: `${index * 0.6}s` }}
      >
        {/* glow when open */}
        <span
          className={`absolute inset-0 rounded-full transition-opacity duration-700 bg-[radial-gradient(closest-side,rgba(246,213,138,0.55),transparent)] ${open ? "opacity-100" : "opacity-0"}`}
          aria-hidden
        />
        {/* box */}
        <span className="absolute bottom-0 inset-x-3 h-[62%] rounded-b-lg shadow-[0_20px_40px_-12px_rgba(0,0,0,0.7)]" style={{ background: gift.wrap }} aria-hidden>
          <span className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-5" style={{ background: gift.ribbon }} />
          <span className="absolute inset-0 rounded-b-lg bg-gradient-to-br from-white/15 via-transparent to-black/25" />
        </span>
        {/* sparkle revealed */}
        <span className={`absolute left-1/2 -translate-x-1/2 bottom-[48%] transition-all duration-700 ${open ? "opacity-100 -translate-y-3" : "opacity-0"}`} aria-hidden>
          <Sparkles className="size-10 text-[#fff4cf] drop-shadow-[0_0_12px_rgba(246,213,138,0.9)]" />
        </span>
        {/* lid */}
        <span className="gp-lid absolute left-1 right-1 top-[30%] h-[16%] rounded-md shadow-lg" style={{ background: gift.wrap }} aria-hidden>
          <span className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-5" style={{ background: gift.ribbon }} />
          <span className="absolute inset-0 rounded-md bg-gradient-to-b from-white/20 to-black/10" />
          <Bow className="absolute left-1/2 -translate-x-1/2 -top-9 w-20" color={gift.ribbon} shade="rgba(0,0,0,0.35)" />
        </span>
      </button>

      <div className="mt-6 min-h-[132px] max-w-[260px]">
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.div key="open" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }}>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#4ade80]">Gift {index + 1} · included free</p>
              <h3 className="mt-2 font-serif text-2xl font-bold text-[#fdf8ee] leading-tight">{gift.title}</h3>
              <p className="mt-2 text-sm text-[#b9c4bc] leading-relaxed">{gift.text}</p>
            </motion.div>
          ) : (
            <motion.div key="closed" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#e0b356]">Gift {index + 1}</p>
              <p className="mt-2 font-serif text-xl text-[#fdf8ee]/80">Tap to unwrap</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function GpGifts({ onClaim }: { onClaim: ClaimFn }) {
  const [opened, setOpened] = useState<boolean[]>(() => GP_GIFTS.map(() => false));
  const all = opened.every(Boolean);

  return (
    <section id="gifts" className="relative overflow-hidden bg-[linear-gradient(180deg,#06130e,#0b2219_50%,#06130e)] py-24 lg:py-32">
      <StarField count={50} seed={3} className="opacity-60" />
      <Snowfall density={0.00005} />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <Eyebrow center>Three free gifts</Eyebrow>
          <h2 className="mt-5 font-serif text-4xl sm:text-5xl font-bold text-[#fdf8ee] leading-tight">
            Unwrap what&apos;s waiting <span className="italic gp-gold-text">for you</span>
          </h2>
          <p className="mt-4 text-[#b9c4bc]">Every author who reserves this Christmas receives all three. Go on — open them.</p>
        </Reveal>

        <div className="grid sm:grid-cols-3 gap-10 sm:gap-6 pt-6">
          {GP_GIFTS.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.1}>
              <GiftBox gift={g} index={i} open={opened[i]} onOpen={() => setOpened((o) => o.map((v, k) => (k === i ? true : v)))} />
            </Reveal>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center gap-3">
          <AnimatePresence mode="wait" initial={false}>
            {all ? (
              <motion.button
                key="claim"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                onClick={() => onClaim()}
                className="contact_button group relative inline-flex items-center gap-2 overflow-hidden rounded-md bg-gradient-to-b from-[#e03b3b] to-[#b3141b] px-8 py-4 text-sm font-bold uppercase tracking-[0.14em] text-white cursor-pointer shadow-[0_12px_40px_-12px_rgba(212,42,42,0.8)]"
              >
                <span className="gp-shine" aria-hidden />
                <Gift className="relative size-4" />
                <span className="relative">Claim all 3 gifts + {UP_TO.toLowerCase()} off</span>
                <ArrowRight className="relative size-4 transition-transform group-hover:translate-x-1" />
              </motion.button>
            ) : (
              <motion.button
                key="all"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setOpened(GP_GIFTS.map(() => true))}
                className="text-xs font-bold uppercase tracking-[0.18em] text-[#e0b356] hover:text-[#f6d58a] underline underline-offset-4 cursor-pointer"
              >
                Unwrap all three
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Give a book ───────────── */

const GIFT_IDEAS = [
  "A parent's life story and testimony",
  "A pastor's sermon series as a devotional",
  "A grandparent's prayers and letters",
  "A friend's finished manuscript, finally published",
];

export function GpGiveABook({ onClaim }: { onClaim: ClaimFn }) {
  return (
    <section id="give" className="relative overflow-hidden bg-[#fbf6ec] text-[#14251d] py-24 lg:py-32">
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.5]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 12% 18%, rgba(212,42,42,0.08), transparent 30%), radial-gradient(circle at 88% 80%, rgba(31,107,74,0.10), transparent 35%)",
        }}
        aria-hidden
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-14 items-center">
        <Reveal className="relative order-2 lg:order-1">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="absolute -inset-4 rounded-[28px] bg-[repeating-linear-gradient(-45deg,#b3141b_0_14px,#fbf6ec_14px_28px)] opacity-90" aria-hidden />
            <div className="relative rounded-2xl overflow-hidden border-4 border-[#fbf6ec] shadow-[0_40px_80px_-30px_rgba(20,37,29,0.6)]">
              <img src="/gift-of-publishing/ghostwriting.webp" alt="A writer at a candlelit desk beside a wrapped gift and Christmas holly" loading="lazy" className="w-full aspect-[4/3] object-cover" />
            </div>
            {/* gift tag */}
            <div className="absolute -bottom-8 -right-2 sm:-right-6 rotate-[-6deg] gp-sway">
              <div className="relative bg-[#fffdf7] border border-[#e0b356] rounded-md pl-8 pr-5 py-4 shadow-xl [clip-path:polygon(18px_0,100%_0,100%_100%,18px_100%,0_50%)]">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 size-2.5 rounded-full border border-[#e0b356]" aria-hidden />
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#b3141b]">To: Mom</p>
                <p className="gp-script text-2xl text-[#14251d] leading-none mt-1">Your story, in print</p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="order-1 lg:order-2 text-center lg:text-left">
          <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.26em] text-[#b3141b]">
            <Heart className="size-3.5 fill-current" /> The gift they&apos;ll never forget
          </p>
          <h2 className="mt-5 font-serif text-4xl sm:text-5xl font-bold leading-[1.05]">
            Give someone you love <span className="italic text-[#b3141b]">their published book.</span>
          </h2>
          <p className="mt-5 text-lg text-[#3c4b43] leading-relaxed max-w-xl mx-auto lg:mx-0">
            Some gifts are unwrapped and forgotten. A published book is held, shared and passed down. Give a loved one the gift of seeing their faith
            story in print — at our Christmas price.
          </p>
          <ul className="mt-7 grid sm:grid-cols-2 gap-3 text-left max-w-xl mx-auto lg:mx-0">
            {GIFT_IDEAS.map((g) => (
              <li key={g} className="flex items-start gap-2.5 rounded-lg bg-white/70 border border-[#14251d]/10 px-4 py-3 text-sm">
                <Gift className="size-4 mt-0.5 text-[#b3141b] shrink-0" /> {g}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
            <button
              onClick={() => onClaim("", true)}
              className="contact_button group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-md bg-[#b3141b] hover:bg-[#9a1017] text-white px-7 py-4 text-sm font-bold uppercase tracking-[0.14em] transition cursor-pointer shadow-[0_12px_30px_-12px_rgba(179,20,27,0.8)]"
            >
              <span className="gp-shine" aria-hidden />
              <Gift className="relative size-4" /> <span className="relative">Give a book this Christmas</span>
            </button>
            <a
              href={GP.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-[#14251d]/25 hover:border-[#14251d] px-6 py-4 text-sm font-bold uppercase tracking-[0.12em] transition"
            >
              <Phone className="size-4" /> Talk it through
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────── Covers on a shelf ───────────── */

export function GpCovers() {
  const row = (
    <div className="flex shrink-0 items-end gap-6 pr-6">
      {GP_COVERS.map((src) => (
        <img
          key={src}
          src={src}
          alt=""
          loading="lazy"
          className="gp-reflect h-44 sm:h-56 w-auto rounded-[3px] shadow-[0_24px_40px_-18px_rgba(0,0,0,1)] ring-1 ring-white/10 transition duration-500 hover:-translate-y-2"
        />
      ))}
    </div>
  );
  return (
    <section className="relative bg-[#06130e] pt-20 pb-28 overflow-hidden" aria-label="Books on our shelves">
      <div className="absolute inset-x-0 bottom-16 h-40 bg-[radial-gradient(ellipse_at_center,rgba(224,179,86,0.12),transparent_70%)] pointer-events-none" aria-hidden />
      <Reveal className="text-center px-4 mb-12">
        <HollyDivider />
        <p className="mt-5 font-serif text-2xl sm:text-3xl text-[#fdf8ee]">
          Faith-filled titles under our tree — <span className="italic text-[#e0b356]">yours could be next.</span>
        </p>
      </Reveal>
      <div className="relative">
        <div className="gp-marquee-slow flex w-max hover:[animation-play-state:paused]">
          {row}
          {row}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 sm:w-56 bg-gradient-to-r from-[#06130e] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 sm:w-56 bg-gradient-to-l from-[#06130e] to-transparent" />
      </div>
    </section>
  );
}

/* ───────────── How it works ───────────── */

const STEPS = [
  {
    n: "01",
    icon: ClipboardCheck,
    t: "Reserve your gift",
    d: `Fill in the short form before ${GP.endsLabel}. Your Christmas price (up to ${GP.discount}% off) is locked in, with no payment needed.`,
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

export function GpProcess() {
  return (
    <section id="how" className="relative bg-[#081a13] py-24 lg:py-32 overflow-hidden">
      <PhotoBackdrop src="/img/Our Books Section.jpg" opacity={0.1} />
      <div className="absolute inset-0 bg-gradient-to-b from-[#06130e] via-transparent to-[#06130e]" aria-hidden />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-16">
          <Eyebrow center>How it works</Eyebrow>
          <h2 className="mt-5 font-serif text-4xl sm:text-5xl font-bold text-[#fdf8ee] leading-tight">
            From manuscript to bookshelf <span className="italic text-[#e0b356]">in three steps</span>
          </h2>
        </Reveal>

        <div className="relative grid md:grid-cols-3 gap-6">
          <div className="hidden md:block absolute top-[52px] left-[18%] right-[18%] border-t border-dashed border-[#e0b356]/35" aria-hidden />
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.12}>
              <div className="group relative h-full rounded-2xl border border-white/10 bg-[#0b1c15]/80 backdrop-blur-md px-7 pb-8 text-center transition hover:border-[#e0b356]/40">
                <div className="relative pt-6 flex justify-center">
                  <div className="relative grid place-items-center size-[60px] rounded-full bg-[radial-gradient(circle_at_32%_28%,#ff6b6b,#c21a21_45%,#7a0b10)] shadow-[0_0_0_8px_rgba(11,28,21,0.9),0_0_40px_-6px_rgba(212,42,42,0.6)]">
                    <span className="absolute -top-2 left-1/2 -translate-x-1/2 h-2.5 w-4 rounded-t-sm bg-gradient-to-b from-[#f6d58a] to-[#a77a26]" aria-hidden />
                    <s.icon className="size-6 text-white" />
                  </div>
                </div>
                <p className="mt-6 text-[11px] font-bold tracking-[0.24em] text-[#e0b356]">STEP {s.n}</p>
                <h3 className="mt-2 font-serif text-2xl font-bold text-[#fdf8ee]">{s.t}</h3>
                <p className="mt-3 text-[#b9c4bc] leading-relaxed text-[15px]">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────── Testimonials ───────────── */

export function GpTestimonials() {
  return (
    <section id="reviews" className="relative bg-[#06130e] py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[900px] rounded-full bg-[radial-gradient(closest-side,rgba(224,179,86,0.08),transparent)]" />
        <div className="absolute inset-0 gp-flakes" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-16">
          <HollyDivider />
          <h2 className="mt-6 font-serif text-4xl sm:text-5xl font-bold text-[#fdf8ee] leading-tight">Authors who took the leap</h2>
          <p className="mt-4 text-[#b9c4bc]">Real words from writers who trusted us with their message.</p>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-5 md:items-center">
          {GP_TESTIMONIALS.map((t, i) => {
            const mid = i === 1;
            const initials = t.name.split(" ").map((x) => x[0]).join("");
            return (
              <Reveal key={t.name} delay={i * 0.1}>
                <figure
                  className={`relative h-full rounded-2xl p-8 flex flex-col ${
                    mid
                      ? "border border-[#e0b356]/40 bg-gradient-to-b from-[#3a0d10] to-[#0b1c15] md:py-12 shadow-[0_40px_80px_-40px_rgba(212,42,42,0.5)]"
                      : "border border-white/10 bg-gradient-to-b from-white/[0.05] to-transparent"
                  }`}
                >
                  <Quote className="absolute top-6 right-6 size-12 text-[#e0b356]/15 fill-[#e0b356]/10" aria-hidden />
                  <div className="flex text-[#f6d58a]">
                    {Array.from({ length: 5 }).map((_, k) => (
                      <Star key={k} className="size-4 fill-current" />
                    ))}
                  </div>
                  <blockquote className="mt-5 font-serif text-xl leading-relaxed text-[#fdf8ee] flex-1">“{t.text}”</blockquote>
                  <figcaption className="mt-7 pt-5 border-t border-white/10 flex items-center gap-3 text-sm">
                    <span className="grid place-items-center size-10 rounded-full bg-[#e0b356]/15 border border-[#e0b356]/30 font-serif font-bold text-[#e0b356]">
                      {initials}
                    </span>
                    <span>
                      <span className="block font-bold text-[#fdf8ee]">{t.name}</span>
                      <span className="text-xs text-[#b9c4bc]">Published author</span>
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

export function GpFaq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative bg-[#081a13] py-24 lg:py-32 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <div className="lg:sticky lg:top-36 text-center lg:text-left">
            <Eyebrow>Questions</Eyebrow>
            <h2 className="mt-5 font-serif text-4xl sm:text-5xl font-bold text-[#fdf8ee] leading-tight">
              Before you <span className="italic text-[#e0b356]">unwrap</span>
            </h2>
            <p className="mt-4 text-[#b9c4bc] max-w-md mx-auto lg:mx-0">
              Everything you need to know about The Gift of Publishing. Still unsure? Talk to a real person.
            </p>
            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-left max-w-md mx-auto lg:mx-0">
              <p className="font-serif text-xl text-[#fdf8ee]">Speak with a publishing consultant</p>
              <div className="mt-5 grid sm:grid-cols-2 gap-3">
                <button
                  onClick={openChat}
                  className="chat_button inline-flex items-center justify-center gap-2 rounded-md bg-[#b3141b] hover:bg-[#c21a21] text-white px-4 py-3 text-xs font-bold uppercase tracking-[0.12em] transition cursor-pointer"
                >
                  <MessageCircle className="size-4" /> Live chat
                </button>
                <a
                  href={GP.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-white/20 hover:border-white text-[#fdf8ee] px-4 py-3 text-xs font-bold uppercase tracking-[0.12em] transition"
                >
                  <Phone className="size-4" /> Call us
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="space-y-3">
            {GP_FAQ.map((f, i) => {
              const isOpen = open === i;
              const id = `gp-faq-${i}`;
              return (
                <div
                  key={f.q}
                  className={`rounded-xl border transition ${
                    isOpen ? "border-[#e0b356]/40 bg-gradient-to-b from-[#132b20] to-[#0b1c15]" : "border-white/10 bg-[#0b1c15]/60 hover:border-white/20"
                  }`}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={id}
                    className="w-full flex items-center justify-between gap-6 px-6 py-5 text-left cursor-pointer"
                  >
                    <span className="font-serif text-lg sm:text-xl text-[#fdf8ee]">{f.q}</span>
                    <span
                      className={`shrink-0 grid place-items-center size-8 rounded-full border transition ${
                        isOpen ? "bg-[#b3141b] border-[#b3141b] rotate-180" : "border-white/20"
                      }`}
                    >
                      <ChevronDown className="size-4 text-white" />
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
                        <p className="px-6 pb-6 pr-14 text-[#b9c4bc] leading-relaxed">{f.a}</p>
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

export function GpFinalCta() {
  return (
    <section id="contact" className="relative overflow-hidden bg-[linear-gradient(180deg,#081a13,#0a1a2a)] py-24 lg:py-32">
      <PhotoBackdrop src="/gift-of-publishing/bundle.webp" opacity={0.28} position="right center" />
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute inset-0 bg-gradient-to-r from-[#06130e]/50 via-[#06130e]/75 to-[#06130e]/90" />
        <div className="absolute top-1/2 left-0 -translate-y-1/2 h-[600px] w-[800px] rounded-full bg-[radial-gradient(closest-side,rgba(212,42,42,0.16),transparent)]" />
        <div className="absolute inset-0 gp-grain" />
      </div>
      <StarField count={40} seed={11} className="opacity-50" />
      <Snowfall density={0.00006} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-14 items-center">
        <Reveal className="text-center lg:text-left">
          <Eyebrow>Last call before Christmas</Eyebrow>
          <h2 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#fdf8ee] leading-[1.05]">
            Start the new year with your book <span className="italic gp-gold-text">on its way.</span>
          </h2>
          <figure className="mt-7 max-w-lg mx-auto lg:mx-0 border-l-2 border-[#e0b356]/60 pl-5 text-left">
            <blockquote className="font-serif italic text-xl text-[#e6ece8]">
              “For unto us a child is born, unto us a son is given… and his name shall be called Wonderful, Counsellor.”
            </blockquote>
            <figcaption className="mt-2 text-xs font-bold uppercase tracking-[0.2em] text-[#e0b356]">Isaiah 9:6</figcaption>
          </figure>
          <p className="mt-6 text-lg text-[#cfd8d2] max-w-lg mx-auto lg:mx-0">
            When the clock reaches {GP.endsLabel}, Christmas pricing is gone. Reserve up to {GP.discount}% off now — it takes under a minute.
          </p>
          <div className="mt-8 flex justify-center lg:justify-start">
            <Countdown />
          </div>
          <a href={GP.phoneHref} className="mt-8 inline-flex items-center gap-3 text-[#fdf8ee] hover:text-[#f6d58a] transition">
            <span className="grid place-items-center size-11 rounded-full border border-white/15 bg-black/30">
              <Phone className="size-4" />
            </span>
            <span className="text-left">
              <span className="block text-[11px] uppercase tracking-[0.2em] text-[#b9c4bc]">Prefer to talk?</span>
              <span className="font-bold">{GP.phoneDisplay}</span>
            </span>
          </a>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="relative pt-6">
            <Bow className="absolute left-1/2 -translate-x-1/2 -top-3 z-10 w-28 drop-shadow-[0_8px_16px_rgba(0,0,0,0.45)]" />
            <div className="rounded-2xl p-px bg-gradient-to-br from-[#e0b356]/60 via-white/10 to-[#d42a2a]/60 shadow-[0_40px_120px_-40px_rgba(212,42,42,0.55)]">
              <div className="rounded-[15px] bg-[#0b1c15]/95 backdrop-blur-xl p-6 sm:p-9 pt-10">
                <p className="font-serif text-3xl text-[#fdf8ee]">Claim your Christmas price</p>
                <p className="mt-1 mb-6 text-sm text-[#b9c4bc]">Tell us a little about the book and we&apos;ll reach out within one business day.</p>
                <LeadForm />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────── Claim modal ───────────── */

export function GpClaimModal({
  open,
  service,
  gift,
  onClose,
}: {
  open: boolean;
  service: string;
  gift: boolean;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);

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
    const t = setTimeout(() => dialogRef.current?.querySelector<HTMLElement>("input[name=name]")?.focus(), 80);
    return () => {
      clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      prevFocus?.focus?.();
    };
  }, [open, onClose]);

  // Fit the whole popup on screen: if it would scroll, step through gp-t1…gp-t4 (see gift-of-publishing.css)
  // until it fits. Re-runs whenever the content or the window changes size (gift field, errors, rotation).
  useEffect(() => {
    if (!open) return;
    let ro: ResizeObserver | undefined;
    const fit = () => {
      const el = dialogRef.current;
      if (!el) return;
      const steps = ["gp-t1", "gp-t2", "gp-t3", "gp-t4"];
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

  const heading = gift ? "Give a book this Christmas" : service ? `Claim: ${service}` : "Reserve your Christmas price";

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
          aria-labelledby="gp-modal-title"
        >
          <div className="absolute inset-0 bg-[#020806]/80 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            ref={dialogRef}
            initial={{ y: 30, scale: 0.97 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 20, scale: 0.98 }}
            transition={{ duration: 0.4, ease }}
            className="relative w-full max-w-lg max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden rounded-2xl border border-[#e0b356]/25 bg-[#0b1c15] shadow-2xl"
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute top-4 right-4 z-10 grid place-items-center size-9 rounded-full bg-white/10 hover:bg-white/20 text-white transition cursor-pointer"
            >
              <X className="size-4" />
            </button>
            <div className="relative overflow-hidden border-b border-white/10 px-6 sm:px-7 pt-6 pb-5 bg-[linear-gradient(160deg,#7a0b10,#b3141b_55%,#7a0b10)]">
              <div className="absolute inset-0 gp-flakes !opacity-[0.15]" aria-hidden />
              <Flake className="absolute -right-6 -bottom-8 size-32 text-white/10" />
              <p className="gp-fit-eyebrow relative text-[11px] font-bold uppercase tracking-[0.22em] text-[#fbe7b0]">{GP.name} · {UP_TO} off + 3 free gifts</p>
              <p id="gp-modal-title" className="relative mt-1.5 font-serif text-[1.65rem] sm:text-3xl leading-tight text-white pr-10">
                {heading}
              </p>
              <div className="gp-fit-timer relative mt-3">
                <Countdown size="sm" />
              </div>
            </div>
            <div className="px-6 sm:px-7 py-5 sm:py-6">
              <LeadForm key={`${service}-${gift}`} dense defaultService={service} defaultGift={gift} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ───────────── Mobile sticky bar ───────────── */

export function GpStickyBar({ onClaim }: { onClaim: () => void }) {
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
          className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-[#e0b356]/25 bg-[#06130e]/95 backdrop-blur-md px-4 py-3 flex items-center justify-between gap-3"
        >
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#f87171]">{GP.name}</p>
            <p className="font-serif text-lg text-[#fdf8ee] leading-tight">{UP_TO} off publishing</p>
          </div>
          <button
            onClick={onClaim}
            className="contact_button inline-flex items-center gap-1.5 rounded-md bg-gradient-to-b from-[#e03b3b] to-[#b3141b] text-white px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] cursor-pointer"
          >
            <Gift className="size-3.5" /> Claim now
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
