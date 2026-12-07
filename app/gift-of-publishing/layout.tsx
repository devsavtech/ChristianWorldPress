import type { Metadata } from "next";
import { Great_Vibes } from "next/font/google";
import { UP_TO, GP } from "@/components/GiftOfPublishing/config";
import "@/components/GiftOfPublishing/gift-of-publishing.css";

const script = Great_Vibes({ subsets: ["latin"], weight: "400", variable: "--font-script" });

export const metadata: Metadata = {
  title: `${GP.name} | ${UP_TO} Off Christian Book Publishing This Christmas | Christian World Press`,
  description: `${GP.name}, the Christian World Press Christmas offer: ${UP_TO.toLowerCase()} off book publishing, editing, cover design and marketing, plus three free author gifts. Publish your book or give one this Christmas. Ends ${GP.endsLabel}.`,
  openGraph: {
    title: `${GP.name}: ${UP_TO} Off Christian Book Publishing This Christmas`,
    description: `Our Christmas gift to Christian authors — ${UP_TO.toLowerCase()} off and three free gifts. Limited author spots.`,
    images: ["/gift-of-publishing/bundle.webp"],
  },
};

export default function GiftOfPublishingLayout({ children }: { children: React.ReactNode }) {
  return <div className={script.variable}>{children}</div>;
}
