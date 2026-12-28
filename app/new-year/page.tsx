"use client";

import { useCallback, useState } from "react";
import Brands from "@/components/brands";
import { NyFooter } from "@/components/NewYear/footer";
import { NyHero } from "@/components/NewYear/hero";
import { NyNavbar } from "@/components/NewYear/navbar";
import {
  NyBonuses,
  NyClaimModal,
  NyCovers,
  NyDeals,
  NyFaq,
  NyFinalCta,
  NyProcess,
  NyResolution,
  NyStats,
  NyStickyBar,
  NyTestimonials,
  type Prefill,
} from "@/components/NewYear/sections";

export default function NewYearPage() {
  const [modal, setModal] = useState<{ open: boolean; service: string; prefill: Prefill }>({ open: false, service: "", prefill: {} });
  const claim = useCallback((service = "", prefill: Prefill = {}) => setModal({ open: true, service, prefill }), []);
  const close = useCallback(() => setModal((m) => ({ ...m, open: false })), []);

  return (
    <div className="min-h-screen bg-[#060914] text-[#fbf6ea] overflow-x-clip">
      <NyNavbar onClaim={() => claim()} />
      <main>
        <NyHero />
        <Brands />
        <NyDeals onClaim={claim} />
        <NyStats />
        <NyResolution onClaim={claim} />
        <NyBonuses onClaim={claim} />
        <NyCovers />
        <NyProcess />
        <NyTestimonials />
        <NyFaq />
        <NyFinalCta />
      </main>
      <NyFooter />
      <NyStickyBar onClaim={() => claim()} />
      <NyClaimModal open={modal.open} service={modal.service} prefill={modal.prefill} onClose={close} />
    </div>
  );
}
