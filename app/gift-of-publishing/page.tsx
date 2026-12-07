"use client";

import { useCallback, useState } from "react";
import Brands from "@/components/brands";
import { GpFooter } from "@/components/GiftOfPublishing/footer";
import { GpHero } from "@/components/GiftOfPublishing/hero";
import { GpNavbar } from "@/components/GiftOfPublishing/navbar";
import {
  GpClaimModal,
  GpCovers,
  GpDeals,
  GpFaq,
  GpFinalCta,
  GpGifts,
  GpGiveABook,
  GpProcess,
  GpStats,
  GpStickyBar,
  GpTestimonials,
} from "@/components/GiftOfPublishing/sections";

export default function GiftOfPublishingPage() {
  const [modal, setModal] = useState<{ open: boolean; service: string; gift: boolean }>({ open: false, service: "", gift: false });
  const claim = useCallback((service = "", gift = false) => setModal({ open: true, service, gift }), []);
  const close = useCallback(() => setModal((m) => ({ ...m, open: false })), []);

  return (
    <div className="min-h-screen bg-[#06130e] text-[#fdf8ee] overflow-x-clip">
      <GpNavbar onClaim={() => claim()} />
      <main>
        <GpHero />
        <Brands />
        <GpDeals onClaim={claim} />
        <GpStats />
        <GpGifts onClaim={claim} />
        <GpGiveABook onClaim={claim} />
        <GpCovers />
        <GpProcess />
        <GpTestimonials />
        <GpFaq />
        <GpFinalCta />
      </main>
      <GpFooter />
      <GpStickyBar onClaim={() => claim()} />
      <GpClaimModal open={modal.open} service={modal.service} gift={modal.gift} onClose={close} />
    </div>
  );
}
