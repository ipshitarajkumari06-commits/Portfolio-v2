// Copy — Concepts as creative director. Concept-only work: none of these were executed.
// Facts from the source decks only. No dates or months, per the portfolio rule.
// DRAFT: copy is pending the author's approval before it goes live.
// Homepage panels show the client logo (logo files in /public/images/concepts/logos, black on transparent, coloured by tone.accent).
// Concept notes show the mood board, from the PPT decks, in /public. Empty until supplied.

export type Concept = {
  slug: string;
  client: string;
  label: string;
  title: string;
  quote: string;
  structure: string;
  narrative: string;
  highlights: string[];
  // Logo mask for the homepage panel, in /public. Omit until the logo is supplied.
  logo?: string;
  // Full artwork shown uncropped on the homepage panel, in place of the logo.
  artwork?: string;
  // The logo already carries the client name, so the homepage panel leaves the name out.
  nameInArtwork?: boolean;
  // "bleed" runs the logo the full panel width; "contain" fits a square mark whole.
  logoFit?: "bleed" | "contain";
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
    artwork: "/images/concepts/elle-key-art-transparent.webp",
    images: [],
    tone: { bg: "#F4C6D6", fg: "#1F1F1C", accent: "#B0306A" },
  },
  {
    slug: "coca-cola-rallies",
    client: "Coca-Cola",
    label: "Sales rallies",
    title: "How do you turn four cities into one rally for the sales team?",
    quote: "Who will you BE?",
    structure: "Sales rallies in Delhi, Hyderabad, Kolkata and Agra/Lucknow, for 900 people across four venues.",
    narrative: "Destiny asks each salesperson who they will be: the one who trusts the process, sees the opportunity, inspires others and builds the community. The answer is belief.",
    highlights: ["Four cities, 900 people", "LED screens and main stage at every venue", "Who will you BE?"],
    logo: "/images/concepts/logos/coca-cola-rallies.png",
    nameInArtwork: true,
    images: [],
    tone: { bg: "#F5F2EE", fg: "#1A1A1A", accent: "#E8001C" },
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
    logo: "/images/concepts/logos/hsbc.png",
    nameInArtwork: true,
    images: [],
    tone: { bg: "#DB0011", fg: "#FFFFFF", accent: "#FFFFFF" },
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
    artwork: "/images/concepts/tea-board-logo-transparent.png",
    nameInArtwork: true,
    images: [],
    tone: { bg: "#2F4A2E", fg: "#EFE6CF", accent: "#D8B765" },
  },
  {
    slug: "hilti",
    client: "Hilti",
    label: "Kick Off",
    title: "How do you turn a kick-off into a team that goes beyond its limits?",
    quote: "True greatness is defined by surpassing yourself.",
    structure: "A three-day kick-off for 1,200 people at Hyatt Regency, Manesar, built on the UNLIMIT idea: Beyond Infinity.",
    narrative: "The gathering moves from mastering limits to going beyond them. Every space pushes past the boundary, from the locker room entrance to the final moment, and asks the team to rewrite the playbook itself.",
    highlights: ["UNLIMIT: Beyond Infinity", "1,200 guests", "Black Mirror-inspired game in the pre-function area"],
    logo: "/images/concepts/logos/hilti.png",
    nameInArtwork: true,
    images: [],
    tone: { bg: "#CC0000", fg: "#FFFFFF", accent: "#FFFFFF" },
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
    logo: "/images/concepts/logos/hibiki.png",
    nameInArtwork: true,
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
    slug: "coca-cola-ahm",
    client: "Coca-Cola",
    label: "Annual employee meeting",
    title: "How do you make an annual meeting something people want to share?",
    quote: "To win today, we don't go halfway. We go All In.",
    structure: "A three-day annual employee meeting in Guwahati for the India and Southwest Asia region, for 330 or more guests.",
    narrative: "The meeting is treated as a cultural moment. Guests ride in on reels on wheels, collect starter-pack badges and walk through a bottle-shaped arch, so the whole three days can be shared.",
    highlights: ["Reels on wheels", "Starter-pack ID badges", "Bottle-shaped entrance arch", "Emoji placards and energizers", "All In"],
    logo: "/images/concepts/logos/coca-cola-ahm.png",
    nameInArtwork: true,
    images: [],
    tone: { bg: "#F5F2EE", fg: "#1A1A1A", accent: "#E8001C" },
  },
];
