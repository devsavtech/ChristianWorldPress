"use client";

import { useEffect, useRef } from "react";

/**
 * Gold dust drifting upward — like specks in a lamp beam.
 * Low density, pauses when off-screen, disabled for reduced-motion users.
 */
export function Particles({ density = 0.00006, className = "" }: { density?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    type P = { x: number; y: number; r: number; vy: number; vx: number; a: number; tw: number };
    let parts: P[] = [];
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const spawn = (anyY: boolean): P => ({
      x: Math.random() * w,
      y: anyY ? Math.random() * h : h + 10,
      r: Math.random() * 1.4 + 0.4,
      vy: -(Math.random() * 0.25 + 0.08),
      vx: (Math.random() - 0.5) * 0.12,
      a: Math.random() * 0.5 + 0.2,
      tw: Math.random() * Math.PI * 2,
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.max(12, Math.min(90, Math.round(w * h * density)));
      parts = Array.from({ length: n }, () => spawn(true));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.y += p.vy;
        p.x += p.vx;
        p.tw += 0.02;
        if (p.y < -10) Object.assign(p, spawn(false));
        const alpha = p.a * (0.6 + 0.4 * Math.sin(p.tw));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(232, 190, 110, ${alpha})`;
        ctx.shadowColor = "rgba(232, 190, 110, 0.8)";
        ctx.shadowBlur = 6;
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

/** Thin gold rule with a small cross ornament — ties sections together. */
export function Ornament({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden>
      <span className="h-px w-20 sm:w-32 bg-gradient-to-r from-transparent to-[#d4a24c]" />
      <svg width="20" height="20" viewBox="0 0 18 18" className="text-[#d4a24c] shrink-0">
        <path d="M9 1v16M3.5 6.5h11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="9" cy="6.5" r="7.5" stroke="currentColor" strokeOpacity="0.25" fill="none" />
      </svg>
      <span className="h-px w-20 sm:w-32 bg-gradient-to-l from-transparent to-[#d4a24c]" />
    </div>
  );
}

/** Section label: crimson rule + spaced caps. Centered variant gets rules on both sides. */
export function Eyebrow({ children, center = false }: { children: React.ReactNode; center?: boolean }) {
  return (
    <p className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.26em] text-[#dc2626]">
      <span className="h-px w-8 bg-[#dc2626]" /> {children}
      {center && <span className="h-px w-8 bg-[#dc2626]" />}
    </p>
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
