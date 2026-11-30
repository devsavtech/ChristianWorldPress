"use client";

import { useCallback, useState } from "react";
import Brands from "@/components/brands";
import { BFFooter } from "@/components/BlackFriday/footer";
import { BFNavbar } from "@/components/BlackFriday/navbar";
import { BFHero } from "@/components/BlackFriday/hero";
import {
  BFClaimModal,
  BFCovers,
  BFDeals,
  BFFaq,
  BFFinalCta,
  BFProcess,
  BFStats,
  BFStickyBar,
  BFTestimonials,
} from "@/components/BlackFriday/sections";

export default function BlackFridayPage() {
  const [modal, setModal] = useState<{ open: boolean; service: string }>({ open: false, service: "" });
  const claim = useCallback((service = "") => setModal({ open: true, service }), []);
  const close = useCallback(() => setModal((m) => ({ ...m, open: false })), []);

  return (
    <div className="min-h-screen bg-[#0b0908] text-[#f5f1e8] overflow-x-clip">
      <BFNavbar onClaim={() => claim()} />
      <main>
        <BFHero />
        <Brands />
        <BFDeals onClaim={claim} />
        <BFStats />
        <BFCovers />
        <BFProcess />
        <BFTestimonials />
        <BFFaq />
        <BFFinalCta />
      </main>
      <BFFooter />
      <BFStickyBar onClaim={() => claim()} />
      <BFClaimModal open={modal.open} service={modal.service} onClose={close} />
    </div>
  );
}
