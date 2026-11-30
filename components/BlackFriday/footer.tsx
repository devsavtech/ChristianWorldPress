"use client";

import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { BF, UP_TO } from "./config";
import { Countdown } from "./countdown";

const EMAIL = "authorrelations@christianworldpress.com";

const LEGAL = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
];

const CONTACTS = [
  { icon: Mail, label: "Email us", value: EMAIL, href: `mailto:${EMAIL}`, note: "We reply within one business day" },
  { icon: Phone, label: "Call us", value: BF.phoneDisplay, href: BF.phoneHref, note: "Speak with a publishing consultant" },
];

export function BFFooter() {
  return (
    <footer className="relative bg-[#080706] overflow-hidden">
      <div className="h-px bg-gradient-to-r from-transparent via-[#dc2626]/70 to-transparent" aria-hidden />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-64 w-[700px] rounded-full bg-[radial-gradient(closest-side,rgba(220,38,38,0.12),transparent)] pointer-events-none" aria-hidden />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Brand */}
          <div className="lg:col-span-5 text-center lg:text-left">
            <img src="/logo/Chrisitan World Press Logo.png" alt="Christian World Press" className="h-14 w-auto mx-auto lg:mx-0" />
            <p className="mt-5 text-sm leading-relaxed text-[#a8a39a] max-w-sm mx-auto lg:mx-0">
              Christian World Press helps Christian authors publish and share faith-driven books with readers in 220+ countries.
            </p>
            <div className="mt-7 inline-flex flex-col items-center lg:items-start gap-2.5">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#d4a24c]">
                Black Friday · {UP_TO} off ends in
              </p>
              <Countdown size="sm" />
            </div>
          </div>

          {/* Contact tiles */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {CONTACTS.map(({ icon: Icon, label, value, href, note }) => (
              <a
                key={label}
                href={href}
                className="group relative rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-6 transition hover:border-[#dc2626]/50 hover:bg-white/[0.05]"
              >
                <ArrowUpRight className="absolute top-5 right-5 size-4 text-[#a8a39a] transition group-hover:text-[#dc2626] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                <span className="grid place-items-center size-11 rounded-full bg-[#dc2626]/10 border border-[#dc2626]/30">
                  <Icon className="size-5 text-[#dc2626]" />
                </span>
                <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#a8a39a]">{label}</p>
                <p className="mt-1.5 font-semibold text-[#f5f1e8] break-all sm:break-words text-[15px]">{value}</p>
                <p className="mt-1 text-xs text-[#a8a39a]/80">{note}</p>
              </a>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col-reverse sm:flex-row items-center justify-between gap-4 text-xs text-[#a8a39a]">
          <p>© {new Date().getFullYear()} Christian World Press. All rights reserved.</p>
          <nav aria-label="Legal" className="flex items-center gap-5">
            {LEGAL.map((l, i) => (
              <span key={l.href} className="flex items-center gap-5">
                {i > 0 && <span className="size-1 rounded-full bg-white/20" aria-hidden />}
                <a href={l.href} target="_blank" rel="noopener" className="hover:text-[#f5f1e8] transition">
                  {l.label}
                </a>
              </span>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
