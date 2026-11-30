import type { Metadata } from "next";
import { UP_TO } from "@/components/BlackFriday/config";
import "@/components/BlackFriday/black-friday.css";

export const metadata: Metadata = {
  title: `Black Friday Sale | ${UP_TO} Off Christian Book Publishing | Christian World Press`,
  description: `Christian World Press Black Friday sale: ${UP_TO.toLowerCase()} off book publishing, editing, cover design and marketing, plus a free manuscript review. Limited author spots.`,
  openGraph: {
    title: `Black Friday: ${UP_TO} Off Christian Book Publishing`,
    description: `Our biggest sale of the year. Publish the book God put on your heart for ${UP_TO.toLowerCase()} less. Limited author spots.`,
    images: ["/img/Our Books Section.jpg"],
  },
};

export default function BlackFridayLayout({ children }: { children: React.ReactNode }) {
  return children;
}
