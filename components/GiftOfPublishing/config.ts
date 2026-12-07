// "The Gift of Publishing" — Christmas campaign settings. Edit offer details here; the whole page reads from this file.

export const GP = {
  /** Campaign name, shown in the title, ticker, badges, popup and footer. */
  name: "The Gift of Publishing",
  /** Headline discount (percent). */
  discount: 50,
  /** When the offer ends (ISO, with timezone): end of Christmas Day 2026, US Eastern. The countdown stops at 00:00:00 here. */
  endsAt: "2026-12-25T23:59:59-05:00",
  /** Human-readable end date used in copy. */
  endsLabel: "Christmas Day",
  /** Spots shown in the scarcity bar. */
  spotsTotal: 50,
  spotsClaimed: 32,
  phoneDisplay: "+1 (945) 337-8235",
  phoneHref: "tel:+19453378235",
  email: "authorrelations@christianworldpress.com",
  /** Tag sent to the CRM with every lead from this page. */
  leadTag: "Gift of Publishing 2026",
};

/** Headline wording used across the page, e.g. "Up to 50%". */
export const UP_TO = `Up to ${GP.discount}%`;

export const GP_SERVICES = [
  {
    title: "Book Publishing",
    image: "/gift-of-publishing/publishing.webp",
    text: "Formatting, print and eBook editions, and launch on Amazon, Barnes & Noble and 40,000+ retailers.",
    perks: ["Print & eBook formatting", "Amazon, B&N & Apple Books", "Distribution in 220+ countries"],
    off: GP.discount,
    featured: true,
  },
  {
    title: "Editing & Proofreading",
    image: "/gift-of-publishing/editing.webp",
    text: "Developmental, line and copy editing that keeps your voice and sharpens your message.",
    perks: ["Keeps your voice", "Line & copy editing"],
    off: GP.discount,
  },
  {
    title: "Book Cover Design",
    image: "/gift-of-publishing/cover.webp",
    text: "A custom cover that stops the scroll and feels at home on any Christian bookshelf.",
    perks: ["Custom artwork", "Print & eBook files"],
    off: GP.discount,
  },
  {
    title: "Book Marketing",
    image: "/gift-of-publishing/marketing.webp",
    text: "Launch campaigns, author spotlights and promotion to put your book in front of readers.",
    perks: ["Launch campaigns", "Author spotlights"],
    off: GP.discount,
  },
  {
    title: "Ghostwriting",
    image: "/gift-of-publishing/ghostwriting.webp",
    text: "Turn your sermons, notes or testimony into a finished manuscript with a skilled writer.",
    perks: ["From notes to manuscript", "Your story, your voice"],
    off: 40,
  },
];

export const GP_BUNDLE = {
  title: "The Complete Author Gift",
  image: "/gift-of-publishing/bundle.webp",
  text: "Editing, cover design, publishing and marketing — everything your book needs, wrapped up by one team at our Christmas price.",
  includes: ["Editing & Proofreading", "Book Cover Design", "Book Publishing", "Book Marketing"],
};

/** The three bonus gifts every author receives — revealed one by one in the "Unwrap" section. */
export const GP_GIFTS = [
  {
    title: "Free manuscript review",
    text: "An editor reads your draft and sends honest, practical notes on what to strengthen first.",
    wrap: "#b3141b",
    ribbon: "#e9c46a",
  },
  {
    title: "Free 1:1 publishing consultation",
    text: "A private call to map your book's path — budget, timeline and the services you actually need.",
    wrap: "#14513a",
    ribbon: "#f4ead7",
  },
  {
    title: "Priority production slot",
    text: "Start in January at the front of the line, so your book can be in readers' hands sooner.",
    wrap: "#c99a3b",
    ribbon: "#b3141b",
  },
];

export const GP_BONUSES = GP_GIFTS.map((g) => g.title);

export const GP_TESTIMONIALS = [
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

export const GP_COVERS = [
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

export const GP_FAQ = [
  {
    q: "What exactly is included in The Gift of Publishing?",
    a: `You get up to ${GP.discount}% off our publishing services — ${GP.discount}% off publishing, editing, cover design and marketing, and 40% off ghostwriting — plus three free gifts: a manuscript review, a 1:1 consultation and a priority production slot.`,
  },
  {
    q: "Can I give this as a Christmas gift to someone else?",
    a: "Yes. Tick “This is a Christmas gift” on the form and add the recipient's name. We'll help you present the gift and then work directly with the author on their book.",
  },
  {
    q: "Do I have to start my project before Christmas?",
    a: `No. Reserve before the timer ends on ${GP.endsLabel} and begin whenever your manuscript is ready. Your Christmas price is held for you.`,
  },
  {
    q: "My manuscript isn't finished. Can I still claim the offer?",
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
