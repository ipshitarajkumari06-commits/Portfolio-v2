// Copy — Concepts as creative director. Concept-only work: none of these were executed.
// Facts from the source decks only. No dates or months, per the portfolio rule.
// DRAFT: copy is pending the author's approval before it goes live.
// Homepage panels show the client logo (logo files in /public/images/concepts/logos, black on transparent, coloured by tone.accent).
// Concept notes show the mood board, from the PPT decks, in /public. Empty until supplied.

// The pictures for one moment of the experience. The walkthrough shows them.
export type MoodMoment = { images: string[]; fit?: "contain" };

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
  // The mood board, in the order the experience unfolds. Each moment says why its images are there.
  // The theme names, why they were chosen, and how they carry through the experience. Optional.
  theme?: { names: string[]; why: string; translation: string[]; images?: string[]; fit?: "contain" };
  // One paragraph walking the experience from pre-event to post-screening. When set, it replaces the mood board sections.
  walkthrough?: string;
  // "scrapbook" lays the note out as a 90s notebook with tape, polaroids and sticky notes.
  style?: "scrapbook" | "cocacola";
  moodBoard: MoodMoment[];
  tone: { bg: string; fg: string; accent: string };
};

export const concepts: Concept[] = [
  {
    slug: "elle",
    client: "Amazon Prime Video India",
    label: "Event",
    title: "How do you turn a college prequel into a Mumbai moment?",
    quote: "Mumbai doesn't need to receive Elle Woods. Mumbai recognises her.",
    structure: "A pre-launch homecoming was proposed, built on 90s college nostalgia: a dorm room before Harvard, a Slam Book passport and a classroom screening.",
    narrative: "The launch was designed to position Elle, the Prime Video prequel to Legally Blonde, as more than a show: a cross-generational icon for young women. The event framed Elle as a student who is a star yet to be born, and college nostalgia was designed to hook the guests who grew up on it. The quiz and photo ops were meant to draw in guests who had never seen those references, so the room would not depend on memory. Guests were invited to take on a role in her college, from a confession to a vote to a stamp in the Slam Book, and leave with a passport worth sharing.",
    highlights: ["Slam Book passport", "Locker with live phones", "Orkut profile invite", "Classroom screening", "Elle-etude takeover", "Pre-launch for the series"],
    artwork: "/images/concepts/elle-key-art-transparent.webp",
    theme: {
      images: ["/images/concepts/elle/theme-slide05-cropped.webp", "/images/concepts/elle/theme-slide10-cropped.webp"],
      fit: "contain",
      names: ["ELLE-O, Mumbai", "ELLE-Ways!"],
      why: "ELLE-O, Mumbai was proposed as the main theme: a diva finally arriving in the city of dreams, a city built by people who arrived as outsiders and refused to shrink. ELLE-Ways! was proposed as the second theme, with its applause for her attitude as she arrived. Each activation below was designed to show Elle arriving in Mumbai, as a single arc through the evening.",
      translation: [
        "The ELLE-O Campus Canteen, the ELLE-O, Mumbai surprise for the quiz winner and the ELLE-O, Mumbai Style Icon title were proposed to carry the name into the night.",
        "The 'What would Elle do?' quiz and the Elle-etude takeover were proposed to carry ELLE-O, Mumbai, with guests bringing their own ELLE-fied Mumbai, 90s style to the runway.",
        "College nostalgia was proposed to set the whole room: the music would celebrate the 90s and Legally Blonde throughout, not a random playlist.",
      ],
    },
    style: "scrapbook",
    walkthrough: "Before the night, a heart-shaped piñata was designed to crack open into the invite, and a digital closet inspired by the pastel paint of 90s windows would pop out its clues one by one, with an Orkut card dropping in. On arrival, guests would step under pink umbrellas, built for monsoon season, and collect a badge. Pink lockers, corded phones and Elle's welcome through a receiver were meant to turn the entry into a college, with the Slam Book collecting a stamp at every activation. Guests would walk into Elle's dorm corner, leave confessions in her booth, ring a bell for an Elle's Style drink at the ELLE-O Campus Canteen, and step into the L'Oréal beauty closet.\n\nAt the show, 90s visuals and Legally Blonde tracks were proposed to fill the room, with an Amazon Music corner tying the night to Prime Video. The best confessions would play back for the room to vote on. The quiz, paddle votes and bingo were meant to keep the games going. The Elle-etude takeover was proposed to turn the runway into a crowd moment, with the Cheer'O Meter crowning the ELLE-O, Mumbai Style Icon.\n\nEach step was proposed to show Elle arriving in Mumbai, so the night would read as one ELLE-O, Mumbai story. The close was proposed as a classroom board: a graduation stamp, the launch date and the Elle Kit in hand, and the completed Slam Book going up for guests to share.",
    moodBoard: [
      { images: ["/images/concepts/elle/orkut-invite.webp"] },
      { images: ["/images/concepts/elle/elle-desk-locker-hd2.webp", "/images/concepts/elle/pins.webp"] },
      { images: ["/images/concepts/elle/dorm-vanity-cropped.webp"] },
      { images: ["/images/concepts/elle/slam-book.webp"] },
      { images: ["/images/concepts/elle/confession-booth-2.webp"] },
      { images: ["/images/concepts/elle/loreal-beauty.webp", "/images/concepts/elle/loreal-closet.webp", "/images/concepts/elle/loreal-glam-bar.webp", "/images/concepts/elle/jewelry-charms.webp", "/images/concepts/elle/jewelry-scarves.webp"] },
      { images: ["/images/concepts/elle/ai-photo-kiosk.webp"] },
      { images: ["/images/concepts/elle/legally-blonde-poster.webp", "/images/concepts/elle/stage-prime-screen.webp", "/images/concepts/elle/stage-elle-letters.webp", "/images/concepts/elle/stage-elle-o-gate.webp"] },
      { images: ["/images/concepts/elle/committee-cards.webp"] },
      { images: ["/images/concepts/elle/runway-elle-o-mumbai.webp", "/images/concepts/elle/cheer-o-meter.webp"] },
      { images: ["/images/concepts/elle/elle-kit.webp"] },
    ],
    tone: { bg: "#F4C6D6", fg: "#1F1F1C", accent: "#B0306A" },
  },
  {
    slug: "coca-cola-rallies",
    client: "Coca-Cola",
    label: "Sales rallies",
    title: "How do you turn four cities into one rally for the sales team?",
    quote: "Who will you BE?",
    structure: "Sales rallies were proposed in Delhi, Hyderabad, Kolkata and Agra/Lucknow, for 900 people across four venues.",
    narrative: "The rally was designed around one question from Destiny to each salesperson: who will you BE? The answer was meant to be belief, shown as trust in the process, a clear view of the opportunity and a community that lifts others.",
    highlights: ["Four cities, 900 people", "LED screens and main stage at every venue", "Who will you BE?"],
    logo: "/images/concepts/logos/coca-cola-rallies.png",
    nameInArtwork: true,
    theme: { names: ["BELIEVE", "BECOME EXCELLENCE"], why: "BELIEVE was proposed as the theme of the rally, the one word on the merchandise wall and in the Believe Jackpot. BECOME EXCELLENCE was proposed as the second theme, carried by the Who will you BE? question at check-in.", translation: ["The Believe Jackpot slot and the merchandise wall of Coca-Cola crates were proposed to carry BELIEVE into the venue.", "The Who will you BE? question was proposed to open the day at check-in and close the rally, so BECOME EXCELLENCE was felt from start to finish."] },
    walkthrough: "The rally was proposed to open on one question: who will you BE? Check-in was designed to start the day, with guests scanning a QR code at a locker so their badge printed with their avatar, as a call-up to the team. Bottlers were proposed to walk into the main stage through a human tunnel of cheerleaders, as champions take the field.\n\nLeaders were meant to take the stage as coaches, with call-and-response 'We believe' chants building to one shout from the whole room. Beyond the stage, the merchandise zone was planned as a wall of Coca-Cola crates under the word BELIEVE, with the Believe Jackpot slot landing on the same word. A photo op would ask guests to lift a symbol of power, with 'Snap it. Share it. Unleash it.', turning each photo into a team moment.\n\nSport was meant to run through the breaks: football dribbles, kabaddi lunges, cricket swings and boxing jabs as the Power Play Moves, and the Reflex Challenge testing speed on glowing targets, each game ending with a shareable GIF. In the conference breaker, a mentalist would make predictions come true on stage, so the theme would be felt, not only said. Every step would answer the same question, so the four cities would read as one rally.",
    style: "cocacola",
    moodBoard: [
      { images: ["/images/concepts/rallies/concept.webp", "/images/concepts/rallies/anthem-of-unity.webp"] },
      { images: ["/images/concepts/rallies/checkin-lockers.webp", "/images/concepts/rallies/badge-kiosk.webp"] },
      { images: ["/images/concepts/rallies/star-entrance.webp"] },
      { images: ["/images/concepts/rallies/rally-roar.webp"] },
      { images: ["/images/concepts/rallies/merch-zone.webp", "/images/concepts/rallies/believe-jackpot.webp"] },
      { images: ["/images/concepts/rallies/powered-by-strength.webp"] },
      { images: ["/images/concepts/rallies/power-play.webp", "/images/concepts/rallies/reflex-challenge.webp"] },
      { images: ["/images/concepts/rallies/power-of-belief.webp"] },
    ],
    
    tone: { bg: "#F5F2EE", fg: "#1A1A1A", accent: "#E8001C" },
  },
  {
    slug: "hsbc",
    client: "HSBC",
    label: "City launch and product",
    title: "How do you announce a bank in a city that runs on speed?",
    quote: "Time is Money. Now it's HSBC Time.",
    structure: "A city launch in Surat was proposed, followed by an everyday experience programme for HSBC ONE customers.",
    narrative: "In a city that runs on speed, the launch was designed to be quick, clear and personal.",
    highlights: ["City launch in Surat", "HSBC ONE programme", "Time is Money line"],
    logo: "/images/concepts/logos/hsbc.png",
    nameInArtwork: true,
    moodBoard: [],
    tone: { bg: "#DB0011", fg: "#FFFFFF", accent: "#FFFFFF" },
  },
  {
    slug: "tea",
    client: "Tea Board India",
    label: "Exhibition",
    title: "How do you tell a state's tea story in one walkable place?",
    quote: "In Assam, tea is not just a product. It's an emotion.",
    structure: "A heritage exposition in Guwahati, designed to be walked zone by zone.",
    narrative: "Visitors were designed to move from leaf to cup, with the state's story unfolding one zone at a time.",
    highlights: ["Monumental teacup", "Walkable zones", "Heritage exposition"],
    artwork: "/images/concepts/tea-board-logo-transparent.png",
    nameInArtwork: true,
    theme: { names: ["Symbol of Assam's Heritage"], why: "Symbol of Assam's Heritage was proposed as the theme, with SAH turning Assam's tea legacy into a walkable celebration.", translation: [] },
    walkthrough: "The opening act was proposed as a sand artist depicting Assam's 200-year tea legacy in moving sand, so art would carry the story before the first speech. Visitors were designed to enter past towering jaapis, bamboo installations and rhino sculptures, the symbols of Assam's identity. SAH was proposed to turn that legacy into a walkable celebration: the SAH mark and the monumental teacup at the centre would carry the story, with its LED screen cycling through history, women's empowerment, sustainability and global impact. A life-size sculpture of a woman plucking tea leaves was proposed to anchor the thematic installations, with panels on women's empowerment, tea tribe culture and sustainable practices around her, so the people who grow the tea would sit at the centre of the story. Traditional Assamese motifs were designed to run through the auditorium, and gamusa-inspired table runners to dress the food hangar. The Tea Trade Pavilion was proposed to show the journey from garden to cup, with the Two Leaves Lounge and the tasting zone letting guests taste it, and teapot installations pouring tea mid-air, so the story would end in the cup. Each evening was proposed as a chapter of Assam's living culture, from Sattriya and Bihu to Jhumur and Bhortal, so the culture would be shared rather than displayed.",
    moodBoard: [
      { images: ["/images/concepts/tea/key-visual.webp", "/images/concepts/tea/heritage-anchor.webp"] },
      { images: ["/images/concepts/tea/legacy-zone.webp"] },
      { images: ["/images/concepts/tea/thematic-installations.webp"] },
      { images: ["/images/concepts/tea/auditorium-motifs.webp", "/images/concepts/tea/gamusa-runners.webp"] },
      { images: ["/images/concepts/tea/garden-to-cup.webp", "/images/concepts/tea/two-leaves-lounge.webp", "/images/concepts/tea/teapot-installation.webp", "/images/concepts/tea/tea-tasting.webp"] },
      { images: ["/images/concepts/tea/sand-artist.webp"] },
      { images: ["/images/concepts/tea/cultural-evening.webp"] },
    ],
    
    tone: { bg: "#2F4A2E", fg: "#EFE6CF", accent: "#D8B765" },
  },
  {
    slug: "hilti",
    client: "Hilti",
    label: "Kick Off",
    title: "How do you turn a kick-off into a team that goes beyond its limits?",
    quote: "True greatness is defined by surpassing yourself.",
    structure: "A three-day kick-off for 1,200 people at Hyatt Regency, Manesar, was proposed, built on the UNLIMIT idea: Beyond Infinity.",
    narrative: "The gathering was designed to move from mastering limits to going beyond them. Every space was proposed to push past the boundary, from the locker room entrance to the final moment, and to ask the team to rewrite the playbook itself.",
    highlights: ["UNLIMIT: Beyond Infinity", "1,200 guests", "Black Mirror-inspired game in the pre-function area"],
    logo: "/images/concepts/logos/hilti.png",
    nameInArtwork: true,
    theme: { names: ["UNLIMIT: Beyond Infinity"], why: "UNLIMIT: Beyond Infinity was proposed as the theme, with every space pushing past the boundary of the kick-off.", translation: [] },
    walkthrough: "Guests were proposed to pick up a personal badge from a wall rather than a desk. Each badge was designed around the guest's interests, so the first thing they received would start a conversation. A walkway tunnel of plasma screens and mirrors was proposed to show the year's milestones, with live photos taken as guests walked through, so the team would be in the story from the entrance. The pre-function area was designed to carry UNLIMIT: the words, the games and the photo ops would push each guest past the boundary. In the Black Mirror-inspired game, guests were proposed to catch words and type the first word that came to mind, with a live leaderboard turning it into a test of agility and focus. On the way in, guests would see their own photos on the main screen, and the room would welcome each person by name before the first word was spoken. Every guest, in red and white gloves, was proposed to form the word UNLIMIT in one photo, so the message would be made by the team rather than shown to it. Teams were meant to earn their moment on stage through the Cheer Meter, which would measure the loudest room in real time. The gala night was designed as a rock concert with its own stage and look, so the celebration would be as bold as the message.",
    moodBoard: [
      { images: ["/images/concepts/hilti/badge-wall.webp", "/images/concepts/hilti/badge-wall-guests.webp"] },
      { images: ["/images/concepts/hilti/walkway-tunnel.webp"] },
      { images: ["/images/concepts/hilti/pfa.webp"] },
      { images: ["/images/concepts/hilti/unlimit-catch.webp", "/images/concepts/hilti/unlimit-wordplay.webp"] },
      { images: ["/images/concepts/hilti/welcome-spotlight.webp"] },
      { images: ["/images/concepts/hilti/group-formation.webp"] },
      { images: ["/images/concepts/hilti/cheer-meter.webp"] },
      { images: ["/images/concepts/hilti/gala-rock.webp"] },
    ],
    
    tone: { bg: "#CC0000", fg: "#FFFFFF", accent: "#FFFFFF" },
  },
  {
    slug: "hibikki",
    client: "Hibiki",
    label: "HNI lifestyle event",
    title: "How do you invite a small circle of guests into a culture, not a product?",
    quote: "More than a Whisky. A pinnacle of Japanese Culture.",
    structure: "A story-led evening was proposed for Mumbai, Delhi, Gurgaon and Bangalore, with 40 to 50 HNIs at each.",
    narrative: "Entry was proposed as invitation only, with the evening as the reward. Each stage was designed to reveal a layer of Japanese craft, from a shoji-inspired arrival to a neat sip of Hibiki Harmony.",
    highlights: ["Washi tunnel and koi bar", "24-light Heart of Harmony", "Three-note tasting: Yamazaki, Hakushu, Chita", "Kimono and calligraphy studio", "Kintsugi takeaway kit"],
    logo: "/images/concepts/logos/hibiki.png",
    nameInArtwork: true,
    theme: { names: ["From Space to Craft"], why: "From Space to Craft was proposed as the theme, revealing the layered Japanese artistry already inside Hibiki, one stage at a time.", translation: [] },
    walkthrough: "Entry was proposed as invitation only, with the evening itself as the reward. The invite was designed as a cinematic whisky drop that resolves into the Hibiki cap. Arrival, in a shoji-inspired space, was meant to reveal the brand's four pillars, with quiet coming first, so the rest of the night would feel earned. Sheer washi cloth overhead and ripples underfoot were proposed to begin the movement, as the hidden craft started to show. At the koi bar, still glass was designed to turn into moving water, showing that the blend is alive, not fixed. The bottle was proposed to sit at the centre of twenty-four lights, one for each micro season, so one drink for all seasons would be made visible. The three-note tasting was designed to move through Yamazaki, Hakushu and Chita, then end with a neat sip of Harmony, so the guest would taste the story in order. Dinner was proposed as a ritual of its own: a fan-shaped food menu and a bar menu of 24 cards, built with a Japanese food curator. In the gold sanctuary, the full product line was designed to sit beside a kimono photo that places each guest inside the culture. In the craft studio, guests were proposed to become manga and practise calligraphy on a hand fan, so craft would be something they did, not just saw. The evening was designed to close with a Kintsugi kit, the Japanese art of mending with gold, which would carry the idea of imperfection and harmony home. Across Mumbai, Delhi, Gurgaon and Bangalore, forty to fifty HNIs at each stop were proposed to share the same arc, in a restaurant chosen for its own setting.",
    moodBoard: [
      { images: ["/images/concepts/hibiki/s06-03.webp", "/images/concepts/hibiki/s06-04.webp", "/images/concepts/hibiki/s06-05.webp", "/images/concepts/hibiki/s06-06.webp", "/images/concepts/hibiki/s07-07.webp", "/images/concepts/hibiki/s07-08.webp", "/images/concepts/hibiki/s07-09.webp", "/images/concepts/hibiki/s07-10.webp", "/images/concepts/hibiki/s08-11.webp", "/images/concepts/hibiki/s08-12.webp", "/images/concepts/hibiki/s08-13.webp", "/images/concepts/hibiki/s08-14.webp", "/images/concepts/hibiki/s09-15.webp", "/images/concepts/hibiki/s09-16.webp", "/images/concepts/hibiki/s09-17.webp", "/images/concepts/hibiki/s09-18.webp"] },
      { images: ["/images/concepts/hibiki/s15-21.webp"] },
      { images: ["/images/concepts/hibiki/hibiki-stillness.jpg", "/images/concepts/hibiki/s13-19.webp"] },
      { images: ["/images/concepts/hibiki/hibiki-washi-tunnel.jpg", "/images/concepts/hibiki/s16-22.webp"] },
      { images: ["/images/concepts/hibiki/hibiki-koi-bar.jpg", "/images/concepts/hibiki/hibiki-ripple-table.jpg", "/images/concepts/hibiki/s14-20.webp", "/images/concepts/hibiki/s17-23.webp"] },
      { images: ["/images/concepts/hibiki/hibiki-heart-of-harmony.jpg", "/images/concepts/hibiki/s18-24.webp", "/images/concepts/hibiki/s22-28.webp", "/images/concepts/hibiki/s27-34.webp"] },
      { images: ["/images/concepts/hibiki/hibiki-three-note.jpg", "/images/concepts/hibiki/s19-25.webp", "/images/concepts/hibiki/s26-32.webp", "/images/concepts/hibiki/s26-33.webp"] },
      { images: ["/images/concepts/hibiki/hibiki-the-dinner.jpg", "/images/concepts/hibiki/s20-26.webp", "/images/concepts/hibiki/s21-27.webp", "/images/concepts/hibiki/s37-40.webp", "/images/concepts/hibiki/s37-41.webp"] },
      { images: ["/images/concepts/hibiki/hibiki-moment-in-gold.jpg", "/images/concepts/hibiki/s23-29.webp"] },
      { images: ["/images/concepts/hibiki/hibiki-manga-studio.jpg", "/images/concepts/hibiki/hibiki-calligraphy.jpg", "/images/concepts/hibiki/s24-30.webp", "/images/concepts/hibiki/s25-31.webp"] },
      { images: ["/images/concepts/hibiki/hibiki-kintsugi.jpg", "/images/concepts/hibiki/s27-35.webp"] },
      { images: ["/images/concepts/hibiki/s31-36.webp", "/images/concepts/hibiki/s31-37.webp", "/images/concepts/hibiki/s31-38.webp", "/images/concepts/hibiki/s31-39.webp"] },
    ],
    tone: { bg: "#1E2A36", fg: "#F3EDE0", accent: "#C9A46A" },
  },
  {
    slug: "coca-cola-ahm",
    client: "Coca-Cola",
    label: "Annual employee meeting",
    title: "How do you make an annual meeting something people want to share?",
    quote: "To win today, we don't go halfway. We go All In.",
    structure: "A three-day annual employee meeting in Guwahati for the India and Southwest Asia region was proposed for 330+ guests.",
    narrative: "The meeting was designed around All In: everything, everywhere, all as one. Each space was proposed to give the meeting a story worth telling, from the bus ride to the closing rewind.",
    highlights: ["Reels on wheels", "Starter-pack ID badges", "Bottle-shaped entrance arch", "Promoters with placards", "Tote bags in every room"],
    logo: "/images/concepts/logos/coca-cola-ahm.png",
    nameInArtwork: true,
    theme: { names: ["Going All In", "All As One"], why: "Going All In was proposed as the theme, with All As One as the second, celebrating the team as a united, human-centred force.", images: ["/images/concepts/ahm/key-visual.webp"], fit: "contain", translation: ["On the ride, trending reels were meant to turn the journey into a group experience.", "Everywhere was meant to reach the year's campaigns across the globe, platforms and markets, celebrated on stage.", "All As One was meant to appear in every space, from the badges to the drumming corner, so the team moves as one."] },
    walkthrough: "The journey began at the airport, where promoters with placards would lead each guest to their bus, with trending reels to watch on the way. At the hotel, a welcome built from branded boxes was designed to guide guests to the event space. At the entrance, a bottle-shaped arch was meant to let each guest collect conference props from its two built-in cavities. Inside, a starter-pack badge was designed as an easy opener, built from each guest's own personality and interests. A tote of collectible goodies would wait in every room, so the meeting would carry on between sessions.\n\nThe conference was meant to open with the Coca-Cola jingle, a mash-up of the brand's most popular tunes that ends on the line All As One. An opening act would lead into the theme reveal, where an energiser has the room on its feet and a bottle bursts open to show the event theme.\n\nDuring the breaks, a choreographer would teach trending hook steps at the reels corner. The Ghibli-style photo op sat beside a tattoo station, where temporary tattoos were drawn from Assamese and Bodo patterns. The matcha bar and the tea and tonic bar would bring Assam's heritage into the venue, while the beats and bamboos corner let local drummers lead the room in a rhythm.\n\nEach team was proposed to take on a Met Gala theme, present its entry in a spotlight zone and be judged on how well it brought that theme to life. On Gala Night, the best clips were meant to play on screen, and the three days would close with an All In rewind, so the moments guests captured would linger after the night.",
    style: "cocacola",
    moodBoard: [
      { images: ["/images/concepts/ahm/key-visual.webp"], fit: "contain" },
      { images: ["/images/concepts/ahm/airport.webp"], fit: "contain" },
      { images: ["/images/concepts/ahm/hotel.webp"], fit: "contain" },
      { images: ["/images/concepts/ahm/reels-corner.webp"], fit: "contain" },
      { images: ["/images/concepts/ahm/starter-pack.webp"], fit: "contain" },
      { images: ["/images/concepts/ahm/in-room.webp"], fit: "contain" },
      { images: ["/images/concepts/ahm/beats-bamboos.webp"], fit: "contain" },
      { images: ["/images/concepts/ahm/met-gala.webp"], fit: "contain" },
      { images: ["/images/concepts/ahm/tattoo-station.webp"], fit: "contain" },
      { images: ["/images/concepts/ahm/capture-culture.webp"], fit: "contain" },
      { images: ["/images/concepts/ahm/photo-op.webp"], fit: "contain" },
      { images: ["/images/concepts/ahm/tea-tonic-bar.webp"], fit: "contain" },
      { images: ["/images/concepts/ahm/gala-decor.webp"], fit: "contain" },
      { images: ["/images/concepts/ahm/flashmob.webp"], fit: "contain" },
      { images: ["/images/concepts/ahm/all-in-rewind.webp"], fit: "contain" },
    ],
    tone: { bg: "#F5F2EE", fg: "#1A1A1A", accent: "#E8001C" },
  },
];
