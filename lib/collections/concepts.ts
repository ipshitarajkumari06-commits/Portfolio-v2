// Copy — Concepts as creative director. Concept-only work: none of these were executed.
// Facts from the source decks only. No dates or months, per the portfolio rule.
// DRAFT: copy is pending the author's approval before it goes live.
// Mood board images and highlight visuals to come from the PPT decks.

export type Concept = {
  slug: string;
  client: string;
  label: string;
  title: string;
  quote: string;
  structure: string;
  narrative: string;
  highlights: string[];
  // Mood board images from the PPT decks, in /public. Empty until they are supplied.
  images: string[];
  tone: { bg: string; fg: string; accent: string };
};

export const concepts: Concept[] = [
  {
    slug: "elle",
    client: "Amazon Prime Video India",
    label: "Event",
    title: "How do you bring a campus heroine to Mumbai?",
    quote: "Mumbai doesn't need to receive Elle Woods. Mumbai recognises her.",
    structure: "A pre-launch event built around a Slam Book passport and a classroom screening.",
    narrative: "Elle arrives as a student, not a star. Mumbai's campuses write her welcome.",
    highlights: ["Slam Book passport", "Classroom screening", "Pre-launch for a YA series"],
    images: [],
    tone: { bg: "#F4C6D6", fg: "#1F1F1C", accent: "#B0306A" },
  },
  {
    slug: "hibikki",
    client: "Hibiki",
    label: "HNI lifestyle event",
    title: "How do you invite a small circle of guests into a culture, not a product?",
    quote: "More than a Whisky. A pinnacle of Japanese Culture.",
    structure: "A story-led evening in Mumbai, Delhi, Gurgaon and Bangalore, with 40 to 50 HNIs at each.",
    narrative: "Entry is by invitation only, and the evening is the reward. Each stage reveals a layer of Japanese craft, from a shoji-inspired arrival to a neat sip of Hibiki Harmony.",
    highlights: ["Washi tunnel and koi bar", "24-light Heart of Harmony", "Three-note tasting: Yamazaki, Hakushu, Chita", "Kimono and calligraphy studio", "Kintsugi takeaway kit"],
    images: [
      "/images/concepts/hibiki/hibiki-stillness.jpg",
      "/images/concepts/hibiki/hibiki-washi-tunnel.jpg",
      "/images/concepts/hibiki/hibiki-koi-bar.jpg",
      "/images/concepts/hibiki/hibiki-heart-of-harmony.jpg",
      "/images/concepts/hibiki/hibiki-three-note.jpg",
      "/images/concepts/hibiki/hibiki-the-dinner.jpg",
    ],
    tone: { bg: "#1E2A36", fg: "#F3EDE0", accent: "#C9A46A" },
  },
  {
    slug: "hsbc",
    client: "HSBC",
    label: "City launch and product",
    title: "How do you announce a bank in a city that runs on speed?",
    quote: "Time is Money. Now it's HSBC Time.",
    structure: "A city launch in Surat, then an everyday experience programme for HSBC ONE customers.",
    narrative: "In a city that runs on speed, the launch is quick, clear and personal.",
    highlights: ["City launch in Surat", "HSBC ONE programme", "Time is Money line"],
    images: [],
    tone: { bg: "#DB0011", fg: "#FFFFFF", accent: "#FFFFFF" },
  },
  {
    slug: "hilti",
    client: "Hilti",
    label: "Kick Off",
    title: "How do you turn an annual kick-off into a year of action?",
    quote: "Every limitation. Shatter every ceiling.",
    structure: "A three-day annual gathering built on the UNLEASH word and the LEAD 2030 strategy.",
    narrative: "A single design language runs from the locker room entrance to the final moment. UNLEASH carries the gathering into the year that follows.",
    highlights: ["Locker room entrance to close", "Black Mirror-inspired game in the pre-function area", "UNLEASH", "LEAD 2030 strategy"],
    images: [],
    tone: { bg: "#CC0000", fg: "#FFFFFF", accent: "#FFFFFF" },
  },
  {
    slug: "tea",
    client: "Tea Board India",
    label: "Exhibition",
    title: "How do you tell a state's tea story in one walkable place?",
    quote: "In Assam, tea is not just a product. It's an emotion.",
    structure: "A heritage exposition in Guwahati, walked zone by zone.",
    narrative: "Visitors move from leaf to cup, and the state's story unfolds one zone at a time.",
    highlights: ["Monumental teacup", "Walkable zones", "Heritage exposition"],
    images: [],
    tone: { bg: "#2F4A2E", fg: "#EFE6CF", accent: "#D8B765" },
  },
];
