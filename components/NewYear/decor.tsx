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

const FIREWORK_COLORS: [number, number, number][] = [
  [233, 201, 121], // gold
  [255, 240, 200], // champagne
  [233, 201, 121],
  [226, 74, 74], // brand red
  [205, 218, 255], // cool white
];

/**
 * Quiet New Year fireworks: soft bursts that bloom and fall in the upper part of the section.
 * Pauses when off-screen and is disabled for reduced-motion users.
 * `every` is the average gap between bursts in milliseconds.
 */
export function Fireworks({ every = 1700, className = "" }: { every?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    type P = { x: number; y: number; vx: number; vy: number; life: number; max: number; c: [number, number, number]; r: number };
    let parts: P[] = [];
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    let next = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const burst = () => {
      const cx = w * (0.06 + Math.random() * 0.88);
      const cy = h * (0.08 + Math.random() * 0.4);
      const c = FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
      const n = 40 + Math.floor(Math.random() * 34);
      const base = (1.5 + Math.random() * 1.7) * Math.min(1, Math.max(0.6, w / 900));
      for (let i = 0; i < n; i++) {
        const a = (Math.PI * 2 * i) / n + Math.random() * 0.12;
        const sp = base * (0.5 + Math.random() * 0.5);
        const max = 70 + Math.random() * 50;
        parts.push({ x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: max, max, c, r: 0.9 + Math.random() * 1.1 });
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (ts: number) => {
      // Fade what is already drawn (keeps the canvas transparent), then add light.
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0, 0, 0, 0.14)";
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      if (ts > next) {
        burst();
        if (Math.random() < 0.3) burst();
        next = ts + every * (0.55 + Math.random() * 0.9);
      }

      parts = parts.filter((p) => p.life > 0);
      for (const p of parts) {
        p.vx *= 0.984;
        p.vy = p.vy * 0.984 + 0.017;
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 1;
        // Ease in over the first frames so a new burst blooms instead of flashing white at its centre.
        const a = (p.life / p.max) * Math.min(1, (p.max - p.life) / 12);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * (0.4 + a * 0.6), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.c[0]}, ${p.c[1]}, ${p.c[2]}, ${a * 0.9})`;
        ctx.fill();
      }
      if (visible) raf = requestAnimationFrame(draw);
    };

    resize();
    raf = requestAnimationFrame(draw);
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
  }, [every]);

  return <canvas ref={ref} className={`absolute inset-0 size-full pointer-events-none ${className}`} aria-hidden />;
}

/** Field of tiny twinkling stars (deterministic so SSR markup matches). */
export function StarField({ count = 90, seed = 7, className = "" }: { count?: number; seed?: number; className?: string }) {
  const r = rng(seed);
  const stars = Array.from({ length: count }, () => ({
    x: r() * 100,
    y: r() * 72,
    s: r() * 1.6 + 0.4,
    d: r() * 4,
  }));
  return (
    <div className={`absolute inset-0 pointer-events-none ${className}`} aria-hidden>
      {stars.map((st, i) => (
        <span
          key={i}
          className="ny-twinkle absolute rounded-full bg-white"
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

/** A sleeping town at midnight: rooftops with a few lit windows and a church steeple in the middle. */
export function TownSkyline({ className = "" }: { className?: string }) {
  const r = rng(42);
  const row = (count: number, minH: number, maxH: number) => {
    const out: { x: number; w: number; h: number; roof: number; lit: boolean[] }[] = [];
    let x = -30;
    for (let i = 0; i < count && x < 1640; i++) {
      const w = 54 + r() * 64;
      out.push({
        x,
        w,
        h: minH + r() * (maxH - minH),
        roof: r() > 0.35 ? 14 + r() * 20 : 0,
        lit: [r() > 0.55, r() > 0.6, r() > 0.7],
      });
      x += w - 2;
    }
    return out;
  };
  const back = row(34, 70, 130);
  const front = row(34, 34, 78);
  const BASE = 220;

  return (
    <svg viewBox="0 0 1600 220" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden>
      <defs>
        <linearGradient id="ny-sky-glow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e9c979" stopOpacity="0" />
          <stop offset="1" stopColor="#e9c979" stopOpacity="0.16" />
        </linearGradient>
      </defs>
      <rect x="0" y="40" width="1600" height="180" fill="url(#ny-sky-glow)" />

      {/* far rooftops */}
      <g fill="#0d1430">
        {back.map((b, i) => (
          <path key={i} d={`M${b.x} ${BASE} V${BASE - b.h} ${b.roof ? `L${b.x + b.w / 2} ${BASE - b.h - b.roof} L${b.x + b.w} ${BASE - b.h}` : `H${b.x + b.w}`} V${BASE} Z`} />
        ))}
      </g>

      {/* church */}
      <g fill="#070b1c">
        <path d="M716 220 V150 L776 118 L836 150 V220 Z" />
        <rect x="826" y="96" width="46" height="124" />
        <path d="M822 98 L849 30 L876 98 Z" />
        <rect x="847.5" y="4" width="3" height="30" />
        <rect x="840" y="12" width="18" height="3" />
      </g>
      <g fill="#f3cf7d">
        <path d="M770 220 V178 a10 10 0 0 1 20 0 V220 Z" opacity="0.85" />
        <path d="M843 150 V128 a6 6 0 0 1 12 0 V150 Z" opacity="0.9" />
        <circle cx="776" cy="146" r="5" opacity="0.7" />
      </g>

      {/* near rooftops */}
      <g>
        {front.map((b, i) => {
          const hidden = b.x + b.w > 700 && b.x < 890; // leave the church clear
          if (hidden) return null;
          return (
            <g key={i}>
              <path
                fill="#060918"
                d={`M${b.x} ${BASE} V${BASE - b.h} ${b.roof ? `L${b.x + b.w / 2} ${BASE - b.h - b.roof} L${b.x + b.w} ${BASE - b.h}` : `H${b.x + b.w}`} V${BASE} Z`}
              />
              {b.lit.map(
                (on, k) =>
                  on &&
                  b.h > 44 && (
                    <rect key={k} x={b.x + 10 + k * ((b.w - 26) / 2)} y={BASE - b.h + 12} width="6" height="8" rx="0.5" fill="#f3cf7d" opacity={0.55 + k * 0.15} />
                  ),
              )}
            </g>
          );
        })}
      </g>
    </svg>
  );
}

/** Four-point spark used as the page's small ornament. */
export function Spark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 0 14.2 9.8 24 12 14.2 14.2 12 24 9.8 14.2 0 12 9.8 9.8Z" />
    </svg>
  );
}

/** Section label in spaced caps with a gold spark. */
export function Eyebrow({ children, center = false, tone = "gold" }: { children: React.ReactNode; center?: boolean; tone?: "gold" | "red" }) {
  return (
    <p
      className={`inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.26em] ${tone === "red" ? "text-[#b3141b]" : "text-[#e9c979]"}`}
    >
      <Spark className="size-3" /> {children}
      {center && <Spark className="size-3" />}
    </p>
  );
}

/** Three sparks between two gold rules — section divider. */
export function SparkDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 text-[#e9c979] ${className}`} aria-hidden>
      <span className="h-px w-20 sm:w-32 bg-gradient-to-r from-transparent to-[#e9c979]" />
      <Spark className="size-2.5 opacity-70" />
      <Spark className="size-4" />
      <Spark className="size-2.5 opacity-70" />
      <span className="h-px w-20 sm:w-32 bg-gradient-to-l from-transparent to-[#e9c979]" />
    </div>
  );
}

/** Gold starburst seal carrying a discount. */
export function Seal({ off, className = "" }: { off: number; className?: string }) {
  const pts = Array.from({ length: 40 }, (_, i) => {
    const a = (Math.PI * 2 * i) / 40;
    const rad = i % 2 === 0 ? 50 : 44;
    return `${(50 + Math.cos(a) * rad).toFixed(2)},${(50 + Math.sin(a) * rad).toFixed(2)}`;
  }).join(" ");
  return (
    <div className={`relative grid place-items-center size-[76px] ${className}`} aria-label={`Save ${off}%`}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.55)]" aria-hidden>
        <defs>
          <radialGradient id="ny-seal" cx="35%" cy="28%">
            <stop offset="0" stopColor="#fff3cf" />
            <stop offset="0.5" stopColor="#e9c979" />
            <stop offset="1" stopColor="#a9822e" />
          </radialGradient>
        </defs>
        <polygon points={pts} fill="url(#ny-seal)" />
        <circle cx="50" cy="50" r="37" fill="none" stroke="#7a5a17" strokeWidth="0.8" strokeDasharray="2 2.4" />
      </svg>
      <span className="relative text-center leading-none text-[#1a1408]">
        <span className="block text-[8px] font-black uppercase tracking-[0.16em]">Save</span>
        <span className="ny-display block text-[19px] font-black mt-0.5">{off}%</span>
      </span>
    </div>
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
