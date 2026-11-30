"use client";

import { useId, useState } from "react";
import { ArrowRight, Check, Loader2, Lock } from "lucide-react";
import { BF, BF_SERVICES, UP_TO } from "./config";

type Status = { type: "success" | "error" | null; message: string };

export function LeadForm({
  compact = false,
  defaultService = "",
}: {
  compact?: boolean;
  defaultService?: string;
}) {
  const uid = useId();
  const [data, setData] = useState({
    name: "",
    email: "",
    phone: "",
    service: defaultService,
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<Status>({ type: null, message: "" });

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setData((d) => ({ ...d, [e.target.name]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: null, message: "" });
    try {
      const brief = [
        `[${BF.leadTag}]`,
        data.service && `Interested in: ${data.service}`,
        data.message,
      ]
        .filter(Boolean)
        .join("\n");

      const res = await fetch("/api/customer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          phone: data.phone,
          brief,
          domain: "www.christianworldpress.com",
          tag: BF.leadTag,
          brand: "christianworldpress.com",
          route: window.location.href,
        }),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      setStatus({
        type: "success",
        message: "You're in! Your Black Friday price is reserved. We'll be in touch shortly.",
      });
      setData({ name: "", email: "", phone: "", service: defaultService, message: "" });
    } catch (err) {
      console.error("Black Friday form error:", err);
      setStatus({
        type: "error",
        message: "Something went wrong. Please try again or call us.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (status.type === "success") {
    return (
      <div className="flex flex-col items-center text-center py-8 gap-4" role="status">
        <div className="size-14 rounded-full bg-[#d4a24c]/15 border border-[#d4a24c]/40 grid place-items-center">
          <Check className="size-7 text-[#d4a24c]" />
        </div>
        <p className="font-serif text-2xl text-[#f5f1e8]">Deal reserved</p>
        <p className="text-sm text-[#a8a39a] max-w-xs">{status.message}</p>
      </div>
    );
  }

  const field =
    "w-full bg-black/40 border border-white/10 rounded-md px-3.5 py-3 text-sm text-[#f5f1e8] placeholder:text-[#a8a39a]/60 focus:outline-none focus:border-[#dc2626] focus:ring-2 focus:ring-[#dc2626]/25 transition";
  const label = "block text-[11px] uppercase tracking-[0.14em] font-bold text-[#a8a39a] mb-1.5";

  return (
    <form onSubmit={onSubmit} className="space-y-3.5">
      <div className={compact ? "space-y-3.5" : "grid sm:grid-cols-2 gap-3.5"}>
        <div>
          <label htmlFor={`${uid}-name`} className={label}>Full name</label>
          <input id={`${uid}-name`} name="name" required value={data.name} onChange={onChange} className={field} placeholder="John Doe" autoComplete="name" />
        </div>
        <div>
          <label htmlFor={`${uid}-email`} className={label}>Email</label>
          <input id={`${uid}-email`} name="email" type="email" required value={data.email} onChange={onChange} className={field} placeholder="john@example.com" autoComplete="email" />
        </div>
      </div>
      <div className={compact ? "space-y-3.5" : "grid sm:grid-cols-2 gap-3.5"}>
        <div>
          <label htmlFor={`${uid}-phone`} className={label}>Phone</label>
          <input id={`${uid}-phone`} name="phone" type="tel" required value={data.phone} onChange={onChange} className={field} placeholder="(123) 456-7890" autoComplete="tel" />
        </div>
        <div>
          <label htmlFor={`${uid}-service`} className={label}>I need help with</label>
          <select id={`${uid}-service`} name="service" value={data.service} onChange={onChange} className={`${field} appearance-none cursor-pointer`}>
            <option value="" className="bg-[#1a1410]">Choose a service</option>
            {BF_SERVICES.map((s) => (
              <option key={s.title} value={s.title} className="bg-[#1a1410]">
                {s.title} — {s.off}% off
              </option>
            ))}
            <option value="Complete Publishing Package" className="bg-[#1a1410]">Complete package</option>
          </select>
        </div>
      </div>
      {!compact && (
        <div>
          <label htmlFor={`${uid}-message`} className={label}>Tell us about your book</label>
          <textarea id={`${uid}-message`} name="message" rows={3} value={data.message} onChange={onChange} className={`${field} resize-none`} placeholder="Genre, where you are in the process, your goals…" />
        </div>
      )}

      {status.type === "error" && (
        <p className="text-sm text-red-300 bg-red-950/50 border border-red-800/60 rounded-md px-3 py-2" role="alert">
          {status.message}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="form_button group relative w-full overflow-hidden rounded-md bg-[#dc2626] hover:bg-[#b91c1c] text-white font-bold uppercase tracking-[0.12em] text-sm py-4 transition disabled:opacity-60 cursor-pointer shadow-[0_10px_40px_-10px_rgba(220,38,38,0.7)]"
      >
        <span className="bf-shine" aria-hidden />
        <span className="relative inline-flex items-center justify-center gap-2">
          {submitting ? (
            <>
              <Loader2 className="size-4 animate-spin" /> Reserving…
            </>
          ) : (
            <>
              Claim {UP_TO} Off <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </>
          )}
        </span>
      </button>
      <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#a8a39a]">
        <Lock className="size-3" /> No payment needed to reserve. We never share your details.
      </p>
    </form>
  );
}
