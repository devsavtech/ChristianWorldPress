"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Gift, Loader2, Lock, Star } from "lucide-react";
import { UP_TO, GP, GP_SERVICES } from "./config";

type Status = { type: "success" | "error" | null; message: string };
type Errors = Partial<Record<"name" | "email" | "phone" | "recipient", string>>;

const EMPTY = { name: "", email: "", phone: "", service: "", message: "", isGift: false, recipient: "" };

function validate(d: typeof EMPTY): Errors {
  const e: Errors = {};
  if (d.name.trim().length < 2) e.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email.trim())) e.email = "Please enter a valid email address.";
  const digits = d.phone.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15) e.phone = "Please enter a valid phone number.";
  if (d.isGift && d.recipient.trim().length < 2) e.recipient = "Who is the gift for?";
  return e;
}

export function LeadForm({
  compact = false,
  dense = false,
  defaultService = "",
  defaultGift = false,
}: {
  compact?: boolean;
  /** Tighter spacing for the popup, so the whole form fits on screen without scrolling. */
  dense?: boolean;
  defaultService?: string;
  defaultGift?: boolean;
}) {
  const uid = useId();
  const initial = { ...EMPTY, service: defaultService, isGift: defaultGift };
  const [data, setData] = useState(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<Status>({ type: null, message: "" });

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const v = type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
    setData((d) => ({ ...d, [name]: v }));
    if (name in errors) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    const found = validate(data);
    setErrors(found);
    const firstBad = (Object.keys(found) as (keyof Errors)[]).find((k) => found[k]);
    if (firstBad) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${firstBad}"]`)?.focus();
      return;
    }

    setSubmitting(true);
    setStatus({ type: null, message: "" });
    try {
      const brief = [
        `[${GP.leadTag}]`,
        data.service && `Interested in: ${data.service}`,
        data.isGift && `Christmas gift for: ${data.recipient.trim()}`,
        data.message.trim(),
      ]
        .filter(Boolean)
        .join("\n");

      const res = await fetch("/api/customer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name.trim(),
          email: data.email.trim(),
          phone: data.phone.trim(),
          brief,
          domain: "www.christianworldpress.com",
          tag: GP.leadTag,
          brand: "christianworldpress.com",
          route: window.location.href,
        }),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      setStatus({
        type: "success",
        message: data.isGift
          ? `Your Christmas gift for ${data.recipient.trim()} is reserved at ${UP_TO.toLowerCase()} off. We'll be in touch within one business day.`
          : `Your Christmas price is reserved. A publishing consultant will reach out within one business day.`,
      });
      setData(initial);
    } catch (err) {
      console.error(`${GP.name} form error:`, err);
      setStatus({
        type: "error",
        message: `Something went wrong sending your details. Please try again, or call us at ${GP.phoneDisplay}.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (status.type === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center text-center py-8 gap-4"
        role="status"
        aria-live="polite"
      >
        <div className="relative size-16 rounded-full bg-[#e0b356]/15 border border-[#e0b356]/40 grid place-items-center shadow-[0_0_40px_-4px_rgba(224,179,86,0.6)]">
          <Star className="size-8 text-[#f6d58a] fill-[#f6d58a]" />
        </div>
        <p className="gp-script text-4xl text-[#f6d58a]">Merry Christmas!</p>
        <p className="font-serif text-2xl text-[#fdf8ee] -mt-2">You&apos;re all set</p>
        <p className="text-sm text-[#b9c4bc] max-w-xs">{status.message}</p>
        <button
          type="button"
          onClick={() => setStatus({ type: null, message: "" })}
          className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-[#e0b356] hover:text-[#f6d58a] underline underline-offset-4 cursor-pointer"
        >
          Submit another request
        </button>
      </motion.div>
    );
  }

  const field = (bad?: string) =>
    `w-full bg-[#07140f]/70 border rounded-md px-3.5 ${dense ? "py-2.5" : "py-3"} text-sm text-[#fdf8ee] placeholder:text-[#b9c4bc]/50 focus:outline-none focus:ring-2 transition ${
      bad ? "border-[#f87171] focus:ring-[#f87171]/25" : "border-white/12 focus:border-[#e0b356] focus:ring-[#e0b356]/25"
    }`;
  const label = `block text-[11px] uppercase tracking-[0.14em] font-bold text-[#b9c4bc] ${dense ? "mb-1" : "mb-1.5"}`;
  const gap = dense ? "gap-3" : "gap-3.5";
  /** In dense mode the error sits on the label line, so showing errors never makes the popup taller. */
  const SHORT: Record<keyof Errors, string> = { name: "Required", email: "Invalid email", phone: "Invalid number", recipient: "Required" };
  const lbl = (k: keyof Errors | null, name: string, text: string) =>
    dense ? (
      <div className="flex items-baseline justify-between gap-2 mb-1 min-w-0">
        <label htmlFor={`${uid}-${name}`} className={`${label} !mb-0 shrink-0`}>{text}</label>
        {k && errors[k] && (
          <span id={`${uid}-${k}-err`} className="text-[11px] font-semibold text-[#fca5a5] truncate" title={errors[k]}>
            {SHORT[k]}
          </span>
        )}
      </div>
    ) : (
      <label htmlFor={`${uid}-${name}`} className={label}>{text}</label>
    );
  const err = (k: keyof Errors) =>
    errors[k] && !dense ? (
      <p id={`${uid}-${k}-err`} className="mt-1 text-xs text-[#fca5a5]">
        {errors[k]}
      </p>
    ) : null;
  const aria = (k: keyof Errors) => ({
    "aria-invalid": !!errors[k],
    "aria-describedby": errors[k] ? `${uid}-${k}-err` : undefined,
  });

  return (
    <form onSubmit={onSubmit} noValidate className={dense ? "space-y-3" : "space-y-3.5"}>
      <div className={compact ? "space-y-3.5" : `gp-fit-row grid sm:grid-cols-2 ${gap}`}>
        <div>
          {lbl("name", "name", "Full name")}
          <input id={`${uid}-name`} name="name" required value={data.name} onChange={onChange} className={field(errors.name)} placeholder="John Doe" autoComplete="name" {...aria("name")} />
          {err("name")}
        </div>
        <div>
          {lbl("email", "email", "Email")}
          <input id={`${uid}-email`} name="email" type="email" required value={data.email} onChange={onChange} className={field(errors.email)} placeholder="john@example.com" autoComplete="email" {...aria("email")} />
          {err("email")}
        </div>
      </div>
      <div className={compact ? "space-y-3.5" : `grid ${dense ? "grid-cols-2" : "sm:grid-cols-2"} ${gap}`}>
        <div className="min-w-0">
          {lbl("phone", "phone", "Phone")}
          <input id={`${uid}-phone`} name="phone" type="tel" required value={data.phone} onChange={onChange} className={field(errors.phone)} placeholder="(123) 456-7890" autoComplete="tel" {...aria("phone")} />
          {err("phone")}
        </div>
        <div className="min-w-0">
          {lbl(null, "service", dense ? "Service" : "I need help with")}
          <div className="relative">
            <select id={`${uid}-service`} name="service" value={data.service} onChange={onChange} className={`${field()} appearance-none cursor-pointer pr-9`}>
              <option value="" className="bg-[#0b1c15]">{dense ? "Choose" : "Choose a service"}</option>
              {GP_SERVICES.map((s) => (
                <option key={s.title} value={s.title} className="bg-[#0b1c15]">
                  {s.title} — {s.off}% off
                </option>
              ))}
              <option value="Complete Publishing Package" className="bg-[#0b1c15]">Complete author package</option>
            </select>
            <svg className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 size-4 text-[#b9c4bc]" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
              <path d="M5.3 7.3a1 1 0 0 1 1.4 0L10 10.6l3.3-3.3a1 1 0 1 1 1.4 1.4l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 0-1.4Z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Gift option */}
      <div className={`rounded-md border border-dashed border-[#e0b356]/35 bg-[#e0b356]/[0.05] px-3.5 ${dense ? "py-2.5" : "py-3"}`}>
        <label htmlFor={`${uid}-gift`} className="flex items-center gap-3 cursor-pointer select-none">
          <input id={`${uid}-gift`} name="isGift" type="checkbox" checked={data.isGift} onChange={onChange} className="size-4 accent-[#d42a2a] cursor-pointer" />
          <Gift className="size-4 text-[#e0b356] shrink-0" />
          <span className="text-sm text-[#fdf8ee]">This is a Christmas gift for someone else</span>
        </label>
        <AnimatePresence initial={false}>
          {data.isGift && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
              <div className="pt-3">
                {lbl("recipient", "recipient", "Who is the gift for?")}
                <input id={`${uid}-recipient`} name="recipient" value={data.recipient} onChange={onChange} className={field(errors.recipient)} placeholder="e.g. My mother, Pastor James" {...aria("recipient")} />
                {err("recipient")}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {!compact && (
        <div className="gp-fit-msg">
          <label htmlFor={`${uid}-message`} className={label}>Tell us about the book</label>
          <textarea id={`${uid}-message`} name="message" rows={dense ? 2 : 3} value={data.message} onChange={onChange} className={`${field()} resize-none`} placeholder="Genre, where you are in the process, your goals…" />
        </div>
      )}

      {status.type === "error" && (
        <p className="text-sm text-red-200 bg-red-950/60 border border-red-800/60 rounded-md px-3 py-2" role="alert">
          {status.message}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className={`form_button group relative w-full overflow-hidden rounded-md bg-gradient-to-b from-[#e03b3b] to-[#b3141b] hover:from-[#ea4a4a] hover:to-[#c21a21] text-white font-bold uppercase tracking-[0.12em] text-sm ${dense ? "py-3.5" : "py-4"} transition disabled:opacity-60 disabled:cursor-wait cursor-pointer shadow-[0_10px_40px_-10px_rgba(212,42,42,0.75)] ring-1 ring-inset ring-white/15`}
      >
        <span className="gp-shine" aria-hidden />
        <span className="relative inline-flex items-center justify-center gap-2">
          {submitting ? (
            <>
              <Loader2 className="size-4 animate-spin" /> Wrapping it up…
            </>
          ) : (
            <>
              <Gift className="size-4" /> Claim {UP_TO} Off <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </>
          )}
        </span>
      </button>
      <p className="gp-fit-note flex items-center justify-center gap-1.5 text-[11px] text-[#b9c4bc]">
        <Lock className="size-3" /> No payment needed to reserve. We never share your details.
      </p>
    </form>
  );
}
