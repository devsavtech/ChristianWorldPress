// Black Friday campaign settings — edit offer details here; the whole page reads from this file.

export const BF = {
  /** Headline discount (percent). */
  discount: 50,
  /** When the offer ends (ISO, with timezone): end of Friday, December 4, 2026, US Eastern. The countdown stops at 00:00:00 here. */
  endsAt: "2026-12-04T23:59:59-05:00",
  /** Spots shown in the scarcity bar. */
  spotsTotal: 50,
  spotsClaimed: 30,
  phoneDisplay: "+1 (945) 337-8235",
  phoneHref: "tel:+19453378235",
  /** Tag sent to the CRM with every lead from this page. */
  leadTag: "Black Friday 2026",
};

/** Headline wording used across the page, e.g. "Up to 50%". */
export const UP_TO = `Up to ${BF.discount}%`;

export const BF_SERVICES = [
  {
    title: "Book Publishing",
    image: "/black-friday/publishing.webp",
    text: "Formatting, print and eBook editions, and launch on Amazon, Barnes & Noble and 40,000+ retailers.",
    perks: ["Print & eBook formatting", "Amazon, B&N & Apple Books", "Distribution in 220+ countries"],
    off: BF.discount,
    featured: true,
  },
  {
    title: "Editing & Proofreading",
    image: "/black-friday/editing.webp",
    text: "Developmental, line and copy editing that keeps your voice and sharpens your message.",
    perks: ["Keeps your voice", "Line & copy editing"],
    off: BF.discount,
  },
  {
    title: "Book Cover Design",
    image: "/black-friday/cover.webp",
    text: "A custom cover that stops the scroll and feels at home on any Christian bookshelf.",
    perks: ["Custom artwork", "Print & eBook files"],
    off: BF.discount,
  },
  {
    title: "Book Marketing",
    image: "/black-friday/marketing.webp",
    text: "Launch campaigns, author spotlights and promotion to put your book in front of readers.",
    perks: ["Launch campaigns", "Author spotlights"],
    off: BF.discount,
  },
  {
    title: "Ghostwriting",
    image: "/black-friday/ghostwriting.webp",
    text: "Turn your sermons, notes or testimony into a finished manuscript with a skilled writer.",
    perks: ["From notes to manuscript", "Your story, your voice"],
    off: 40,
  },
];

export const BF_BUNDLE = {
  title: "The Complete Author Bundle",
  image: "/black-friday/bundle.webp",
  text: "Editing, cover design, publishing and marketing — everything your book needs, handled by one team at Black Friday pricing.",
  includes: ["Editing & Proofreading", "Book Cover Design", "Book Publishing", "Book Marketing"],
};

export const BF_BONUSES = [
  "Free manuscript review",
  "Free 1:1 publishing consultation",
  "Priority production slot",
];

export const BF_TESTIMONIALS = [
  {
    name: "Sarah Mitchell",
    text: "As a first-time author, I felt supported every step of the way. That made all the difference.",
  },
  {
    name: "Rebecca Moore",
    text: "They took my rough manuscript and turned it into something truly professional. I couldn't be happier with the result.",
  },
  {
    name: "Emily Dawson",
    text: "They helped me turn my message into a book I'm proud to share. The process was smooth and well guided.",
  },
];

export const BF_COVERS = [
  "/newreleasebooks/thebookofenoch.jpg",
  "/newreleasebooks/dayswithjesus.jpg",
  "/newreleasebooks/voiceoftheheart.jpg",
  "/newreleasebooks/peacefortheanxiousheart.jpg",
  "/newreleasebooks/marriageontherock.jpg",
  "/newreleasebooks/sacredmoments.jpg",
  "/newreleasebooks/bridgesoflove.jpg",
  "/newreleasebooks/thewisdomofsolomon.jpg",
  "/newreleasebooks/dailydevotionalforwomen.jpg",
  "/newreleasebooks/whennothingmakessense.jpg",
  "/newreleasebooks/bookofrevelationexplained.jpg",
  "/newreleasebooks/ajourneythroughthebible.jpg",
];

export const BF_FAQ = [
  {
    q: "What exactly is included in the Black Friday offer?",
    a: `You get up to ${BF.discount}% off our publishing services — ${BF.discount}% off publishing, editing, cover design and marketing, and 40% off ghostwriting — plus a free manuscript review and a 1:1 consultation.`,
  },
  {
    q: "Do I have to start my project right away?",
    a: "No. Lock in the Black Friday price before the timer ends and begin whenever your manuscript is ready. Your discount is reserved for you.",
  },
  {
    q: "My manuscript isn't finished. Can I still claim the deal?",
    a: "Yes. Many of our authors start with an outline, sermon notes or a partial draft. Our editors and writers will help you get it finished.",
  },
  {
    q: "Do I keep the rights and royalties to my book?",
    a: "Yes. You keep full ownership of your work, and your royalties are yours.",
  },
  {
    q: "Where will my book be available?",
    a: "We distribute to Amazon, Barnes & Noble, Apple Books and a network of 40,000+ retailers and libraries across 220+ countries.",
  },
];
