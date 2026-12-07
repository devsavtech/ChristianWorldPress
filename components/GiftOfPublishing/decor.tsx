"use client";

import { useEffect, useRef } from "react";

/** Small seeded RNG so server and client render identical "random" decor (no hydration mismatch). */
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * Falling snow. Flakes drift and sway at different depths; bigger flakes fall faster.
 * Pauses when off-screen and is disabled for reduced-motion users.
 */
export function Snowfall({ density = 0.00012, className = "" }: { density?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    type F = { x: number; y: number; r: number; vy: number; sway: number; phase: number; a: number };
    let flakes: F[] = [];
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    let t = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const spawn = (anyY: boolean): F => {
      const depth = Math.random();
      return {
        x: Math.random() * w,
        y: anyY ? Math.random() * h : -10,
        r: 0.8 + depth * 2.6,
        vy: 0.25 + depth * 0.9,
        sway: 0.3 + Math.random() * 0.9,
        phase: Math.random() * Math.PI * 2,
        a: 0.35 + depth * 0.55,
      };
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.max(25, Math.min(180, Math.round(w * h * density)));
      flakes = Array.from({ length: n }, () => spawn(true));
    };

    const draw = () => {
      t += 0.01;
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.y += f.vy;
        f.x += Math.sin(t * f.sway + f.phase) * 0.35;
        if (f.y > h + 10) Object.assign(f, spawn(false));
        if (f.x > w + 10) f.x = -10;
        if (f.x < -10) f.x = w + 10;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${f.a})`;
        ctx.fill();
      }
      if (visible) raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(draw);
    });
    io.observe(canvas);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [density]);

  return <canvas ref={ref} className={`absolute inset-0 size-full pointer-events-none ${className}`} aria-hidden />;
}

const BULB_COLORS = ["#ff4d4d", "#ffd166", "#4ade80", "#60a5fa", "#f472b6", "#ffd166"];

/** A sagging wire of twinkling Christmas lights, scaled to any width. */
export function StringLights({ count = 22, className = "" }: { count?: number; className?: string }) {
  const W = 1200;
  const sag = 18;
  const seg = W / count;
  // One gentle swag per bulb
  let d = `M0 4`;
  for (let i = 0; i < count; i++) {
    const x0 = i * seg;
    d += ` Q ${x0 + seg / 2} ${4 + sag} ${x0 + seg} 4`;
  }
  return (
    <svg viewBox={`0 0 ${W} 48`} preserveAspectRatio="none" className={`w-full h-10 sm:h-12 ${className}`} aria-hidden>
      <path d={d} fill="none" stroke="#1d2b22" strokeWidth="2" />
      {Array.from({ length: count }).map((_, i) => {
        const x = i * seg + seg / 2;
        const y = 4 + sag / 2 + 1;
        const c = BULB_COLORS[i % BULB_COLORS.length];
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <rect x="-3" y="0" width="6" height="5" rx="1" fill="#2c3a30" />
            <g className="gp-bulb" style={{ animationDelay: `${(i * 0.37) % 2.4}s` }}>
              <ellipse cx="0" cy="13" rx="9" ry="11" fill={c} opacity="0.25" />
              <ellipse cx="0" cy="12" rx="4.2" ry="7" fill={c} />
              <ellipse cx="-1.4" cy="9.5" rx="1.2" ry="2.2" fill="#fff" opacity="0.7" />
            </g>
          </g>
        );
      })}
    </svg>
  );
}

/** Field of tiny twinkling stars (deterministic so SSR markup matches). */
export function StarField({ count = 90, seed = 7, className = "" }: { count?: number; seed?: number; className?: string }) {
  const r = rng(seed);
  const stars = Array.from({ length: count }, () => ({
    x: r() * 100,
    y: r() * 70,
    s: r() * 1.6 + 0.4,
    d: r() * 4,
  }));
  return (
    <div className={`absolute inset-0 pointer-events-none ${className}`} aria-hidden>
      {stars.map((st, i) => (
        <span
          key={i}
          className="gp-bulb absolute rounded-full bg-white"
          style={{
            left: `${st.x}%`,
            top: `${st.y}%`,
            width: st.s,
            height: st.s,
            animationDelay: `${st.d}s`,
            animationDuration: `${3 + (i % 4)}s`,
            boxShadow: st.s > 1.5 ? "0 0 6px rgba(255,255,255,0.8)" : undefined,
          }}
        />
      ))}
    </div>
  );
}

/** The Star of Bethlehem: a soft glow, slow-turning rays and an eight-point star. */
export function BethlehemStar({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden>
      <defs>
        <radialGradient id="gp-star-glow">
          <stop offset="0%" stopColor="#fff6d8" stopOpacity="0.95" />
          <stop offset="18%" stopColor="#f6d58a" stopOpacity="0.45" />
          <stop offset="55%" stopColor="#e0b356" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#e0b356" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="gp-ray" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff6d8" stopOpacity="0" />
          <stop offset="50%" stopColor="#fff6d8" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#fff6d8" stopOpacity="0" />
        </linearGradient>
      </defs>
      <circle cx="200" cy="200" r="200" fill="url(#gp-star-glow)" />
      <g className="gp-rays" opacity="0.6">
        {Array.from({ length: 12 }).map((_, i) => (
          <rect key={i} x="198.5" y="10" width="3" height="380" fill="url(#gp-ray)" transform={`rotate(${i * 15} 200 200)`} />
        ))}
      </g>
      <g className="gp-star">
        <path
          d="M200 92 L212 186 L308 200 L212 214 L200 308 L188 214 L92 200 L188 186 Z"
          fill="#fffaf0"
        />
        <path
          d="M200 150 L208 192 L250 200 L208 208 L200 250 L192 208 L150 200 L192 192 Z"
          fill="#fffaf0"
          transform="rotate(45 200 200)"
          opacity="0.9"
        />
        <circle cx="200" cy="200" r="9" fill="#fff" />
      </g>
    </svg>
  );
}

function Pine({ x, base, h, fill }: { x: number; base: number; h: number; fill: string }) {
  const w = h * 0.55;
  const tiers = 4;
  let d = "";
  for (let i = 0; i < tiers; i++) {
    const top = base - h + (i * h) / (tiers + 0.6);
    const bottom = top + h / 2.1;
    const half = (w / 2) * (0.45 + (i / tiers) * 0.65);
    d += `M${x} ${top} L${x + half} ${bottom} L${x - half} ${bottom} Z `;
  }
  return (
    <g>
      <rect x={x - h * 0.03} y={base - h * 0.1} width={h * 0.06} height={h * 0.12} fill={fill} />
      <path d={d} fill={fill} />
    </g>
  );
}

/** Layered snowy hills with pine silhouettes and a small stable under the star. */
export function SnowyHills({ className = "" }: { className?: string }) {
  const r = rng(21);
  const back = Array.from({ length: 16 }, (_, i) => ({ x: 40 + i * 92 + r() * 40, h: 70 + r() * 50 }));
  const front = Array.from({ length: 9 }, (_, i) => ({ x: (i < 4 ? 30 + i * 85 : 1000 + (i - 4) * 105) + r() * 30, h: 110 + r() * 70 }));
  return (
    <svg viewBox="0 0 1600 360" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden>
      <defs>
        <linearGradient id="gp-snow-back" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a4a5c" />
          <stop offset="1" stopColor="#13283a" />
        </linearGradient>
        <linearGradient id="gp-snow-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dfe9f2" />
          <stop offset="1" stopColor="#9fb4c6" />
        </linearGradient>
      </defs>
      {/* back ridge */}
      <path d="M0 230 C 200 170, 380 200, 560 175 S 900 140, 1100 180 S 1450 160, 1600 200 V360 H0 Z" fill="url(#gp-snow-back)" opacity="0.9" />
      {back.map((p, i) => (
        <Pine key={`b${i}`} x={p.x} base={215 + Math.sin(i) * 14} h={p.h} fill="#0c1c26" />
      ))}
      {/* stable */}
      <g transform="translate(760 205)" fill="#0b1820">
        <path d="M-58 0 L0 -44 L58 0 Z" />
        <rect x="-48" y="-2" width="96" height="44" />
        <rect x="-12" y="12" width="24" height="30" fill="#f6c46a" opacity="0.85" />
        <rect x="-12" y="12" width="24" height="30" fill="#ffdd99" opacity="0.4" filter="blur(6px)" />
      </g>
      {/* front snow */}
      <path d="M0 290 C 260 240, 520 300, 800 270 S 1300 230, 1600 280 V360 H0 Z" fill="url(#gp-snow-front)" />
      {front.map((p, i) => (
        <Pine key={`f${i}`} x={p.x} base={300 + Math.cos(i) * 10} h={p.h} fill="#0f2a22" />
      ))}
      <path d="M0 330 C 300 305, 700 340, 1000 320 S 1400 315, 1600 330 V360 H0 Z" fill="#f2f6fa" />
    </svg>
  );
}

/** Holly sprig with a gold rule on each side — section divider. */
export function HollyDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden>
      <span className="h-px w-20 sm:w-32 bg-gradient-to-r from-transparent to-[#e0b356]" />
      <svg width="44" height="28" viewBox="0 0 44 28" className="shrink-0">
        <path d="M22 16 C 14 4, 4 10, 2 6 C 6 14, 2 18, 8 20 C 12 16, 18 20, 22 16 Z" fill="#1f6b4a" />
        <path d="M22 16 C 30 4, 40 10, 42 6 C 38 14, 42 18, 36 20 C 32 16, 26 20, 22 16 Z" fill="#17583c" />
        <circle cx="19" cy="18" r="3.6" fill="#d42a2a" />
        <circle cx="25" cy="18" r="3.6" fill="#b3141b" />
        <circle cx="22" cy="22.5" r="3.6" fill="#e03b3b" />
        <circle cx="18" cy="17" r="1" fill="#fff" opacity="0.6" />
      </svg>
      <span className="h-px w-20 sm:w-32 bg-gradient-to-l from-transparent to-[#e0b356]" />
    </div>
  );
}

/** Section label in spaced caps with a small gold snowflake. */
export function Eyebrow({ children, center = false }: { children: React.ReactNode; center?: boolean }) {
  return (
    <p className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.26em] text-[#e0b356]">
      <Flake className="size-3.5" /> {children}
      {center && <Flake className="size-3.5" />}
    </p>
  );
}

export function Flake({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden>
      <path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7" />
      <path d="M9.5 3.5 12 6l2.5-2.5M9.5 20.5 12 18l2.5 2.5M3 10.3l3.4.9L5.5 14.6M21 13.7l-3.4-.9.9-3.4M3.6 13.4l3.4-.6-.6-3.4M20.4 10.6l-3.4.6.6 3.4" />
    </svg>
  );
}

/** Satin bow used on top of wrapped cards. */
export function Bow({ className = "", color = "#d42a2a", shade = "#8f0f15" }: { className?: string; color?: string; shade?: string }) {
  return (
    <svg viewBox="0 0 120 70" className={className} aria-hidden>
      <path d="M60 34 C 40 6, 6 4, 10 26 C 13 42, 42 42, 60 34 Z" fill={color} />
      <path d="M60 34 C 80 6, 114 4, 110 26 C 107 42, 78 42, 60 34 Z" fill={color} />
      <path d="M60 34 C 44 22, 22 18, 18 26 C 26 30, 44 34, 60 34 Z" fill={shade} opacity="0.55" />
      <path d="M60 34 C 76 22, 98 18, 102 26 C 94 30, 76 34, 60 34 Z" fill={shade} opacity="0.55" />
      <path d="M56 36 L40 68 L50 64 L54 70 L60 40 Z" fill={shade} />
      <path d="M64 36 L80 68 L70 64 L66 70 L60 40 Z" fill={shade} />
      <ellipse cx="60" cy="35" rx="9" ry="8" fill={color} />
      <ellipse cx="57" cy="32" rx="3" ry="2" fill="#fff" opacity="0.35" />
    </svg>
  );
}

/** Low-opacity photo backdrop that fades into the page on every edge. */
export function PhotoBackdrop({ src, opacity = 0.18, position = "center" }: { src: string; opacity?: number; position?: string }) {
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden>
      <div
        className="absolute inset-0 bg-cover"
        style={{
          backgroundImage: `url("${src}")`,
          backgroundPosition: position,
          opacity,
          maskImage: "radial-gradient(ellipse 80% 75% at 50% 50%, black 30%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 75% at 50% 50%, black 30%, transparent 100%)",
        }}
      />
    </div>
  );
}
