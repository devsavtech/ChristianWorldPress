import type { Metadata } from "next";
import { Cinzel } from "next/font/google";
import { UP_TO, NY } from "@/components/NewYear/config";
import "@/components/NewYear/new-year.css";

const display = Cinzel({ subsets: ["latin"], weight: ["600", "700", "900"], variable: "--font-display" });

export const metadata: Metadata = {
  title: `${NY.name} | ${UP_TO} Off Christian Book Publishing for ${NY.year} | Christian World Press`,
  description: `Make ${NY.year} the year your book is published. The Christian World Press New Year offer: ${UP_TO.toLowerCase()} off book publishing, editing, cover design and marketing, plus three free author bonuses. Ends ${NY.endsLabel}.`,
  openGraph: {
    title: `${NY.name}: ${UP_TO} Off Christian Book Publishing for ${NY.year}`,
    description: `Make ${NY.year} the year your book is published — ${UP_TO.toLowerCase()} off and three free author bonuses. Limited author spots.`,
    images: ["/new-year/chapter.webp"],
  },
};

export default function NewYearLayout({ children }: { children: React.ReactNode }) {
  return <div className={display.variable}>{children}</div>;
}
