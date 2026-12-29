// "New Year, New Chapter" — New Year campaign settings. Edit offer details here; the whole page reads from this file.

export const NY = {
  /** Campaign name, shown in the title, ticker, badges, popup and footer. */
  name: "New Year, New Chapter",
  /** The year the campaign welcomes. The hero rolls from the year before to this one. */
  year: 2027,
  /** Headline discount (percent). */
  discount: 50,
  /** When the offer ends (ISO, with timezone): end of January 10, 2027, US Eastern. The countdown stops at 00:00:00 here. */
  endsAt: "2027-01-10T23:59:59-05:00",
  /** Human-readable end date used in copy. */
  endsLabel: "January 10",
  /** Spots shown in the scarcity bar. */
  spotsTotal: 50,
  spotsClaimed: 19,
  phoneDisplay: "+1 (945) 337-8235",
  phoneHref: "tel:+19453378235",
  email: "authorrelations@christianworldpress.com",
  /** Tag sent to the CRM with every lead from this page. */
  leadTag: "New Year 2027",
};

/** Headline wording used across the page, e.g. "Up to 50%". */
export const UP_TO = `Up to ${NY.discount}%`;

export const NY_SERVICES = [
  {
    title: "Book Publishing",
    image: "/new-year/publishing.webp",
    text: "Formatting, print and eBook editions, and launch on Amazon, Barnes & Noble and 40,000+ retailers.",
    perks: ["Print & eBook formatting", "Amazon, B&N & Apple Books", "Distribution in 220+ countries"],
    off: NY.discount,
    featured: true,
  },
  {
    title: "Editing & Proofreading",
    image: "/new-year/editing.webp",
    text: "Developmental, line and copy editing that keeps your voice and sharpens your message.",
    perks: ["Keeps your voice", "Line & copy editing"],
    off: NY.discount,
  },
  {
    title: "Book Cover Design",
    image: "/new-year/cover.webp",
    text: "A custom cover that stops the scroll and feels at home on any Christian bookshelf.",
    perks: ["Custom artwork", "Print & eBook files"],
    off: NY.discount,
  },
  {
    title: "Book Marketing",
    image: "/new-year/marketing.webp",
    text: "Launch campaigns, author spotlights and promotion to put your book in front of readers.",
    perks: ["Launch campaigns", "Author spotlights"],
    off: NY.discount,
  },
  {
    title: "Ghostwriting",
    image: "/new-year/ghostwriting.webp",
    text: "Turn your sermons, notes or testimony into a finished manuscript with a skilled writer.",
    perks: ["From notes to manuscript", "Your story, your voice"],
    off: 40,
  },
];

export const NY_BUNDLE = {
  title: "The Complete New Chapter Package",
  image: "/new-year/bundle.webp",
  text: "Editing, cover design, publishing and marketing — everything your book needs this year, handled by one team at our New Year price.",
  includes: ["Editing & Proofreading", "Book Cover Design", "Book Publishing", "Book Marketing"],
};

/** The three free bonuses every author receives with the New Year offer. */
export const NY_BONUSES = [
  {
    title: "Free manuscript review",
    text: "An editor reads your draft and sends honest, practical notes on what to strengthen first.",
  },
  {
    title: "Free 1:1 publishing consultation",
    text: "A private call to map your book's path — budget, timeline and the services you actually need.",
  },
  {
    title: "Priority production slot",
    text: "Start at the front of the line this year, so your book can be in readers' hands sooner.",
  },
];

/** "Leave it behind / carry it forward" lists in the resolution section. */
export const NY_LEAVE = [
  "The draft sitting in a drawer",
  "“Someday, when I have more time”",
  "Wondering if your story matters",
  "Trying to figure out publishing alone",
];

export const NY_CARRY = [
  "A finished, professionally edited manuscript",
  "A cover you are proud to show",
  "Your book on Amazon and Barnes & Noble",
  "A team that walks with you to launch day",
];

export const NY_TESTIMONIALS = [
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

export const NY_COVERS = [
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

export const NY_FAQ = [
  {
    q: "What exactly is included in the New Year offer?",
    a: `You get up to ${NY.discount}% off our publishing services — ${NY.discount}% off publishing, editing, cover design and marketing, and 40% off ghostwriting — plus three free bonuses: a manuscript review, a 1:1 consultation and a priority production slot.`,
  },
  {
    q: "Do I have to start my project in January?",
    a: `No. Reserve before the timer ends on ${NY.endsLabel} and begin whenever your manuscript is ready. Your New Year price is held for you.`,
  },
  {
    q: "Do I pay anything to reserve?",
    a: "No. Reserving takes under a minute and needs no payment. A publishing consultant then contacts you within one business day to talk through your book.",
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
