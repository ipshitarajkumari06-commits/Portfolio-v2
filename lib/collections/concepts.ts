// Copy — Concepts as creative director. Concept-only work: none of these were executed.
// Facts from the source decks only. No dates or months, per the portfolio rule.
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
  // The discipline, as the case studies name it (for example "Experience Strategy").
  discipline: string;
  // The strategic idea in one line, as the case studies state it.
  answer: string;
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
  style?: "scrapbook" | "cocacola" | "hsbc" | "hilti";
  // Locked copy changes only when the author explicitly asks.
  locked?: boolean;
  moodBoard: MoodMoment[];
  tone: { bg: string; fg: string; accent: string };
  // The client's brand colours for the homepage panel only. Falls back to tone when omitted; the concept page keeps tone.
  brand?: { bg: string; fg: string; accent: string };
  // Lifts the homepage artwork off the panel's bottom edge, so a round mark is not cropped.
  artworkInset?: boolean;
};

export const concepts: Concept[] = [
  {
    slug: "elle",
    client: "Amazon Prime Video India",
    label: "Event",
    title: "How do you turn a college prequel into a Mumbai moment?",
    quote: "Mumbai doesn't need to receive Elle Woods. Mumbai recognises her.",
    discipline: "Experience Concept & Narrative",
    answer: "A city built by outsiders could recognise Elle rather than be introduced to her.",
    structure: "A pre-launch homecoming was proposed, built on 90s college nostalgia: a dorm room before Harvard, a Slam Book passport and a screening.",
    narrative: "The launch was proposed to position Elle, the Prime Video prequel to Legally Blonde, as more than a show: a cross-generational icon for young women. The event was designed to frame her as a student on the way to stardom, and college nostalgia was set to hook guests who grew up on it. The quiz and photo ops were planned to draw in guests who never saw those references, so the room did not depend on memory. Guests were designed to take on a role in her college, from a confession to a vote to a stamp in the Slam Book, and leave with a passport worth sharing.",
    highlights: ["Slam Book passport", "Locker with live phones", "Orkut profile invite", "Screening of the show", "Elle-etude takeover", "Pre-launch for the series"],
    artwork: "/images/concepts/elle-key-art-transparent.webp",
    theme: {
      fit: "contain",
      names: ["ELLE-O, Mumbai", "ELLE-Ways!"],
      why: "ELLE-O, Mumbai was proposed as the main theme: a diva arriving in the city of dreams, a city built by people who arrived as outsiders and refused to shrink. ELLE-Ways! was proposed as the second theme, with its applause for her attitude as she arrived.",
      translation: [
        "The ELLE-O Campus Canteen was designed to carry the name into the night, with the ELLE-O, Mumbai surprise for the quiz winner and the ELLE-O, Mumbai Style Icon title doing the same.",
        "The 'What would Elle do?' quiz and the Elle-etude takeover were designed to carry ELLE-O, Mumbai. Guests were set to be styled in 90s looks for the runway.",
        "College nostalgia was designed to set the whole room: the music was set to celebrate the 90s and Legally Blonde throughout, not a random playlist.",
      ],
    },
    style: "scrapbook",
    walkthrough: "Before the night, a heart-shaped piñata was designed to crack open into the invite, and fans and influencers were set to receive a digital invite inspired by Elle's closet. On arrival, guests were set to step under pink umbrellas, built for monsoon season, and collect a VIP badge. At the entrance, pink lockers and live corded phones were designed to turn the entry into a college, with a pre-recorded message from Elle on the phones and the Slam Book collecting a stamp at every activation.\n\nGuests were set to walk into Elle's dorm corner, step into the confession booth to leave a message, ring a bell for an Elle's Style drink at the ELLE-O Campus Canteen, and step into the L'Oréal beauty closet.\n\nAt the show, 90s visuals and Legally Blonde tracks were designed to fill the room, with an Amazon Music corner tying the night to Prime Video. The funniest confession was set to play back for the room to vote on. The quiz, paddle votes and bingo were planned to keep guests playing between acts. The Elle-etude was proposed to turn the runway into a fashion flash mob, with the Cheer'O Meter crowning the ELLE-O, Mumbai Style Icon.\n\nThe close was proposed as a graduation stamp, the Elle Kit in hand, and the completed Slam Book going up for guests to share.",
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
    locked: true,
    tone: { bg: "#F4C6D6", fg: "#1F1F1C", accent: "#B0306A" },
  },
  {
    slug: "coca-cola-rallies",
    client: "Coca-Cola",
    label: "Sales rallies",
    title: "How do you turn four cities into one rally for the sales team?",
    quote: "Who will you BE?",
    discipline: "Event Design & Experience",
    answer: "One question, asked on the first morning and carried through every city.",
    structure: "Sales rallies were proposed in Delhi, Hyderabad, Kolkata and Agra/Lucknow, for 900 people across four venues.",
    narrative: "BECOME EXCELLENCE asks each salesperson one question: who will you BE? The answer was proposed as belief, and the check-in scan was designed to prompt that question on the first morning.",
    highlights: ["Four cities, 900 people", "LED screens and main stage at every venue", "Who will you BE?"],
    logo: "/images/concepts/logos/coca-cola-rallies.png",
    nameInArtwork: true,
    theme: { names: ["BELIEVE", "BECOME EXCELLENCE"], why: "BELIEVE was proposed as the theme of the rally, the one word on the merchandise wall and in the Believe Jackpot. BECOME EXCELLENCE was set as the second theme, carried by the Who will you BE? question.", translation: ["The Believe Jackpot slot and the crate wall in the merchandise zone were proposed to carry BELIEVE into the venue.", "The Who will you BE? question was proposed to open the day at check-in, so the team was designed to carry BECOME EXCELLENCE from the first scan."] },
    walkthrough: "The rally was set to open on one question: who will you BE? Check-in was designed to prompt that question, with guests scanning a QR code at a locker so their badge printed with their avatar, as a call-up to the team. From there, attendees were directed to head into the main event.\n\nBottling partners were set to walk into the main stage through a human tunnel of cheerleaders, the sales team's own champions. Leaders were then booked to take the podium as coaches, with call-and-response 'We believe' chants building to one shout from the whole room. Off the stage, in the merchandise zone, a wall of Coca-Cola crates was planned to sit under the word BELIEVE, with the Believe Jackpot slot designed to land on the same word. A photo op was built to ask guests to lift a symbol of power, with 'Snap it. Share it. Unleash it.', so each photo becomes something the team shares.\n\nSport was planned to run through the breaks: football dribbles, kabaddi lunges, cricket swings and boxing jabs as Power Play moves, and the Reflex Challenge testing speed on glowing targets, each game ending with a shareable GIF. In the conference breaker session, a mentalist was booked to make predictions come true on stage, so the audience was designed to feel belief, not only hear it. The rally was set to close on that GIF.",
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
    brand: { bg: "#F40009", fg: "#FFFFFF", accent: "#FFFFFF" },
  },
  {
    slug: "tea",
    client: "Tea Board India",
    label: "Exhibition",
    title: "How do you tell a state's tea story in one walkable place?",
    quote: "In Assam, tea is not just a product. It's an emotion.",
    discipline: "Experience Strategy",
    answer: "Visitors walk the state's tea story from leaf to cup, one zone at a time.",
    structure: "A heritage exposition in Guwahati was proposed, designed to be walked zone by zone.",
    narrative: "Visitors were designed to move from leaf to cup, with the story of Assam unfolding one zone at a time. The theme, Symbol of Assam's Heritage, was proposed to carry that story from the entrance arch to the Tea Trade Pavilion.",
    highlights: ["Monumental teacup", "Walkable zones", "Heritage exposition"],
    artwork: "/images/concepts/tea-board-logo-transparent.png",
    nameInArtwork: true,
    theme: { names: ["Symbol of Assam's Heritage"], why: "The theme was proposed to turn the state's tea legacy into a shared celebration, carried from the entrance arch to the Tea Trade Pavilion.", translation: ["The entrance arch declared Assam rooted, warm and proud, with jaapis, bamboo installations and rhino sculptures as the symbols of the region's identity.", "The monumental teacup at the core was set to carry the account, its LED screen cycling through history, women's empowerment, sustainability and global impact.", "The Tea Trade Pavilion was proposed to show the journey from garden to cup, ending in stacked teacup sculptures."] },
    walkthrough: "The opening act kept the sand artist's form, with tea in place of sand, to depict Assam's 200-year history. Visitors were designed to pass an entrance arch that declared Assam rooted, warm and proud, then towering jaapis (traditional Assamese bamboo hats), bamboo installations and rhino sculptures, the symbols of the region's identity. Symbol of Assam's Heritage (SAH) was proposed to make that legacy something visitors walk through: the SAH mark and the monumental teacup at its core were set to carry the account, with its LED screen cycling through history, women's empowerment, sustainability and global impact.\n\nA life-size sculpture of a woman plucking tea leaves was proposed to anchor the thematic installations, with panels on women's empowerment, tea tribe culture and sustainable practices around her, placing the people who grow the tea at the centre of the narrative. Map installations were set to connect the state's local tradition to global influence, and a Legacy zone was designed to show the history of Assamese tea.\n\nTraditional Assamese motifs were designed to run through the auditorium, and gamusa-inspired table runners were set to dress the food hall, which was proposed as Taste of Assam, carrying the culinary soul of the land, the river and the tea gardens. A government hall was set to show key initiatives with their stats.\n\nThe Tea Trade Pavilion was proposed to show the journey from garden to cup, with the Two Leaves Lounge and the tasting zone letting guests taste it, teapot installations pouring tea mid-air, and stacked teacup sculptures, ending in the cup. Each performance was proposed as a chapter of the state's living culture, from Sattriya and Bihu to Jhumur and Bhortal, to share the culture rather than display it.",
    moodBoard: [
      { images: ["/images/concepts/tea/key-visual.webp"] },
      { images: ["/images/concepts/tea/sand-artist.webp"] },
      { images: ["/images/concepts/tea/legacy-zone.webp"] },
      { images: ["/images/concepts/tea/heritage-anchor.webp"] },
      { images: ["/images/concepts/tea/thematic-installations.webp"] },
      { images: ["/images/concepts/tea/auditorium-motifs.webp", "/images/concepts/tea/gamusa-runners.webp"] },
      { images: ["/images/concepts/tea/garden-to-cup.webp", "/images/concepts/tea/two-leaves-lounge.webp", "/images/concepts/tea/teapot-installation.webp", "/images/concepts/tea/tea-tasting.webp"] },
      { images: ["/images/concepts/tea/cultural-evening.webp"] },
    ],
    
    tone: { bg: "#2F4A2E", fg: "#EFE6CF", accent: "#D8B765" },
    brand: { bg: "#F5F2EE", fg: "#1A1A1A", accent: "#2F4A2E" },
    artworkInset: true,
  },
  {
    slug: "hsbc",
    client: "HSBC",
    label: "City launch and product",
    title: "How do you make a bank impossible to ignore in a city that runs on speed?",
    quote: "Time is Money. Now it's HSBC Time.",
    discipline: "Brand Strategy",
    answer: "A countdown to a visible arrival in Surat, then everyday value that customers feel.",
    structure: "A city launch in Surat was proposed, followed by an everyday experience programme for HSBC ONE customers.",
    narrative: "The launch was proposed as a countdown to a visible arrival in Surat, then everyday value for HSBC ONE customers through private pods, a shuttle, a Grow Lounge and a cookie jar.",
    highlights: ["City launch in Surat", "HSBC ONE programme", "Time is Money line"],
    logo: "/images/concepts/logos/hsbc.png",
    nameInArtwork: true,
    theme: {
      names: ["HSBC Time"],
      why: "HSBC Time was proposed as the theme of the launch, taken from the line Time is Money.",
      translation: [
        "The countdown hourglass was proposed to run the days to the opening.",
        "After launch, HSBC ONE was proposed to carry the same idea through the pods, the cookies and the Grow Lounge, where guests were to grow a plant from seed paper or a kit as a sign of financial growth.",
      ],
    },
    walkthrough: "The launch was proposed to begin with a countdown. A large hourglass in HSBC's hexagon shape was set to stand at high-footfall business districts and landmarks across Surat, with real sand running down to the branch opening. On the final day, the sand was due to finish its flow and reveal the branch announcement.\n\nAround it, city moments were designed to build the buzz. A dinner suspended above the city was set to offer a limited number of seats each evening, and at small-group talks over chai, invited guests were proposed to hear about money from trusted voices. A red and white staircase was planned to rise toward an infinity visual, with an interactive photo opportunity at the top and the line: your journey starts here.\n\nNext, HSBC ONE was designed to show its value in daily life. Private work pods were set for high-mobility zones, where customers could take meetings, and a branded shuttle was planned to connect corporate parks to metro stations. A giant cookie jar was planned to dispense a cookie with a financial tip and a QR code to book a consultation.\n\nA large origami wall in red and white at a key corporate park was planned to rearrange into messages such as Invest, Grow, Protect and Expand. At the Grow Lounge, guests were to be given seed paper or grow kits. A short film festival was proposed to screen stories of people who made bets that paid off, and HSBC ONEderland was designed to open as an immersive world, first to the public and then to HSBC ONE customers.",
    moodBoard: [
      { images: ["/images/concepts/hsbc/countdown-hourglass.webp"] },
      { images: ["/images/concepts/hsbc/dinner-in-the-sky.webp"] },
      { images: ["/images/concepts/hsbc/chai-talks.webp"] },
      { images: ["/images/concepts/hsbc/staircase-infinity.webp"] },
      { images: ["/images/concepts/hsbc/concierge-pods.webp"] },
      { images: ["/images/concepts/hsbc/fortune-cookie-jar.webp", "/images/concepts/hsbc/fortune-cookie-pack.webp"] },
      { images: ["/images/concepts/hsbc/shuttle-bus.webp"] },
      { images: ["/images/concepts/hsbc/origami-wall.webp"] },
      { images: ["/images/concepts/hsbc/onederland.webp"] },
      { images: ["/images/concepts/hsbc/grow-lounge.webp"] },
    ],
    style: "hsbc",
    tone: { bg: "#F7F5F2", fg: "#1A1A1A", accent: "#DB0011" },
    brand: { bg: "#DB0011", fg: "#FFFFFF", accent: "#FFFFFF" },
  },
  {
    slug: "hibikki",
    client: "Hibiki",
    label: "HNI lifestyle event",
    title: "How do you invite a small circle of guests into a culture, not a product?",
    quote: "More than a Whisky. A pinnacle of Japanese Culture.",
    discipline: "Experience Concept & Narrative",
    answer: "Invite a small circle in, and reveal the craft one stage at a time.",
    structure: "A story-led evening was proposed for Mumbai, Delhi, Gurgaon and Bangalore, with 40 to 50 HNIs (high-net-worth individuals) at each.",
    narrative: "Entry was proposed as invitation only, with the evening as the reward. Each stage was designed to reveal a layer of the craft, from a shoji-inspired arrival to a neat sip of Hibiki Harmony.",
    highlights: ["Washi tunnel and koi bar", "24-light Heart of Harmony", "Three-note tasting: Yamazaki, Hakushu, Chita", "Kimono and calligraphy studio", "Kintsugi takeaway kit", "Controlled leaks, city pages and creator first looks"],
    logo: "/images/concepts/logos/hibiki.png",
    nameInArtwork: true,
    theme: { names: ["From Space to Craft"], why: "From Space to Craft was proposed as the theme, revealing the layered artistry already inside Hibiki, one stage at a time.", translation: ["The invite was designed as a whisky drop that resolves into the Hibiki cap.", "Arrival in a room of paper screens was planned to reveal the three pillars: the 24 facets, the calligraphy stroke and the floral motif.", "The bottle sat at the centre of twenty-four lights, one for each micro season, so one drink for all seasons was made visible.", "The three-note tasting ends with a neat sip of Harmony, so guests taste the story in order.", "The Kintsugi kit carried the idea of imperfection and harmony home."] },
    walkthrough: "Before the evenings, Hibiki's social media amplification was planned to build through controlled leaks: anonymous visuals of the washi tunnel, koi bar, 24-light harmony and golden sanctuary, and 5 to 8 second teasers. City-based social pages in Mumbai, Delhi, Gurgaon and Bangalore were proposed to carry the intrigue, and no ads were planned. Creators were to be given a discreet first look rather than an invite, so entry could not be bought or influenced.\n\nThe experience was proposed in two spatial moods, each reflecting a layer of Hibiki. The indoor space, set within the restaurant, was designed to hold light and shape sound, so the story was experienced in quiet intimacy. A curated space was proposed to release energy and open conversation, with hospitality reaching up to the sky.\n\nThe invite was designed as a cinematic whisky drop that resolves into the Hibiki cap, and as a luxury Japanese crane artwork reimagined as a shareable GIF wallpaper. Arrival, in a room of paper screens, was planned to reveal the brand's three pillars: the 24 facets, the calligraphy stroke and the floral motif. Three master blenders stand behind one timeless craft. A Legacy Wall was proposed to frame the room. Quiet came first, so the rest of the night was designed to feel earned.\n\nAt registration, guest cards were proposed to rest on wave-inspired trays across a touch-activated ripple table, with two robots serving a welcome drink. Above the desk, an origami Hibiki logo was designed to take shape in suspended paper. Sheer washi cloth overhead and ripples underfoot were proposed to begin the movement, with the hidden making coming into view. At the koi bar, still glass was designed to turn into moving water, showing that the blend is alive, not fixed. The bottle was proposed to sit at the centre of twenty-four lights, one for each micro season, so one drink for all seasons was planned to be made visible. An aroma wall was planned to reveal the spirit before the first sip. The three-note tasting was designed to move through Yamazaki, Hakushu and Chita, then end with a neat sip of Harmony, so the guest tastes the story in order.\n\nDinner was proposed as a ritual of its own, under flowing washi-like cloths: a fan-shaped food menu and a bar menu of 24 collectible cards, built with a food curator to fuse Indian and Japanese traditions. In the gold sanctuary, the full product line was designed to sit beside a kimono photo that places each guest inside the culture. In the studio, guests were proposed to become manga, with printed keepsakes, and to practise calligraphy on a personalised hand fan inspired by harmony, the seasons or their name, so making was designed to be something they did, not just saw. The evening was designed to close with a Kintsugi kit, the Japanese art of mending with gold, which was designed to carry the idea of imperfection and harmony home. Each city was proposed to follow the same arc, with the venue chosen for its own setting.",
    moodBoard: [
      { images: ["/images/concepts/hibiki/s27-35.webp"] },
      { images: ["/images/concepts/hibiki/s15-21.webp"] },
      { images: ["/images/concepts/hibiki/hibiki-stillness.jpg"] },
      { images: ["/images/concepts/hibiki/hibiki-ripple-table.jpg"] },
      { images: ["/images/concepts/hibiki/hibiki-washi-tunnel.jpg"] },
      { images: ["/images/concepts/hibiki/hibiki-koi-bar.jpg"] },
      { images: ["/images/concepts/hibiki/hibiki-heart-of-harmony.jpg", "/images/concepts/hibiki/s27-34.webp"] },
      { images: ["/images/concepts/hibiki/hibiki-three-note.jpg", "/images/concepts/hibiki/s26-32.webp", "/images/concepts/hibiki/s26-33.webp"] },
      { images: ["/images/concepts/hibiki/hibiki-the-dinner.jpg", "/images/concepts/hibiki/s21-27.webp"] },
      { images: ["/images/concepts/hibiki/hibiki-moment-in-gold.jpg", "/images/concepts/hibiki/s23-29.webp"] },
      { images: ["/images/concepts/hibiki/hibiki-manga-studio.jpg", "/images/concepts/hibiki/hibiki-calligraphy.jpg"] },
    ],
    tone: { bg: "#1E2A36", fg: "#F3EDE0", accent: "#C9A46A" },
  },
  {
    slug: "hilti",
    client: "Hilti",
    label: "Kick-off",
    title: "How do you turn a kick-off into a team that goes beyond its limits?",
    quote: "True greatness is defined by surpassing yourself.",
    discipline: "Event Design & Experience",
    answer: "Take the team from mastering its limits to going beyond them, starting before arrival.",
    structure: "A three-day kick-off for 1,200 people at Hyatt Regency, Manesar, was proposed, built on the UNLIMIT idea: Beyond Infinity.",
    narrative: "The gathering was shaped to move from mastering limits to going beyond them. The experience began before arrival, with emailers, a microsite and reel challenges, then took the same idea through every space, from the first badge to the final moment, asking the team to rewrite the playbook itself.",
    highlights: ["UNLIMIT: Beyond Infinity", "1,200 guests", "Pre-event microsite and challenges", "Tree of Fame and photo booths", "Gala night: rock concert or Met Gala"],
    logo: "/images/concepts/logos/hilti.png",
    nameInArtwork: true,
    style: "hilti",
    theme: { names: ["UNLIMIT: Beyond Infinity"], why: "UNLIMIT: Beyond Infinity was proposed as the theme, with every space pushing past the boundary of the kick-off. Stop at Nothing, built on pure velocity, was explored as a second theme option.", translation: ["The LED walls turned the theme into play: Unlimit Catch and Unlimit Wordplay each centre the word UNLIMIT.", "Mirror branding carried #UNLIMIT into every room, alongside door hangers and tent cards.", "In the group photo, the message came from the attendees themselves."] },
    walkthrough: "Every piece of pre-event communication was designed as a game. Emailers built anticipation toward the event, and a microsite turned the wait into quizzes, progress tracking and live competitions. A Power Up countdown moved people toward the kick-off, and the daily Impossible Challenges were games in which they collected Impossibles to unlock the next level. Reel contests asked employees to recreate trending songs from their region, and My Unlimit Story invited each person to share a moment of going beyond their limits.\n\nOn Day 0, a DJ on a Hilti-branded bus took attendees on the way in, collecting Impossibles along the journey. At the hotel, a dedicated check-in desk helped attendees settle in, and a striking thematic entry arch welcomed them as they arrived.\n\nAhead of arrival, every attendee's interests and personality had been mapped, so the badge they picked up became a conversation starter. A badge wall was the first stop, where each person found their name, claimed a badge and stepped into UNLIMIT. The back of the badge held a QR code to a personal microsite, and RFID technology turned it into a digital visiting card.\n\nA walkway tunnel of plasma screens and mirrors showed the year's milestones, with live photos taken as people walked through. Those photos appeared on the ballroom's main screen and updated with each arrival, so the team was part of the story from the moment it walked in.\n\nIn the pre-function area, the Tree of Fame branched up from an LED pillar, and people tapped a winner's photo to see their name and category. Three photo ops offered different ways to be pictured: the Kaleidoscope booth of endless reflections, the Anti-Gravity booth where people rose above every challenge, and a 3D letter-cut backdrop for a quick photo.\n\nTwo interactive LED walls held the games. Unlimit Catch asked people to catch falling words by moving left and right, and Unlimit Wordplay asked them to type the first word that came to mind, with points for relevant answers. A leaderboard tracked the highest scores. Before entering the conference, attendees could test their strength at the hammer machine and their reflexes in a reaction game.\n\nEach room held a welcome pack made to go beyond the ordinary: a self-heating mug, a miniature lit UNLIMIT unit, an AR card with the attendee's name that unlocked a personalised evening preview, and macaroons.\n\nUnlimit Begins Here, the Day 0 dinner, was a casual, interactive dinner rooted in Hilti's power, precision and collaboration. Mixed flavours greeted attendees at the welcome bar, live acoustic or jazz sets added atmosphere, and the plates followed the theme: tools and power became mini protein bites, precision became small plated mains, and collaboration became shareable sweets.\n\nOn Day 1, the Opening AV, an AI-generated film celebrating the year's achievements, opened the conference. The emcee welcomed everyone, and teams then built a soundstorm of claps, stomps and chants. During presentations, live questions appeared on screen, and attendees answered through Mentimeter on the microsite. Each response fed a real-time leaderboard that rewarded curiosity. The Best OOTD and Best Group Photo contests ran on the same microsite, with the entries that drew the most likes recognised.\n\nAt lunch, Unlimit Flavors invited people to mix ingredients and bold flavours from across India, with combinations as limitless as the theme.\n\nTeams earned their moment on stage through the Cheer Meter, which recorded the loudest cheer in real time and showed it on screen. For the group photo, everyone wore red and white gloves and formed the word UNLIMIT together.\n\nThe gala night had two options. Option 1 was a rock concert, with its own stage and look, rock-inspired filler acts such as beatboxing, LED juggling and a B-boy crew, and a headline rock performance. Option 2 was the Hilti Met Gala, also titled The Great Hilti Festival: a red-carpet night of high fashion, with a crystal ball act and a glass harpist building momentum for the showcase to come.",
    moodBoard: [
      { images: ["/images/concepts/hilti/pre-event-power-up.jpg"] },
      { images: ["/images/concepts/hilti/pre-event-impossible-path.jpg"] },
      { images: ["/images/concepts/hilti/entry-arch.jpg"] },
      { images: ["/images/concepts/hilti/badge-wall.webp", "/images/concepts/hilti/badge-wall-guests.webp"] },
      { images: ["/images/concepts/hilti/walkway-tunnel.webp"] },
      { images: ["/images/concepts/hilti/pfa.webp"] },
      { images: ["/images/concepts/hilti/unlimit-catch.webp", "/images/concepts/hilti/unlimit-wordplay.webp"] },
      { images: ["/images/concepts/hilti/welcome-spotlight.webp"] },
      { images: ["/images/concepts/hilti/welcome-stage-photos.jpg"] },
      { images: ["/images/concepts/hilti/collaboration-stage-photos.webp"] },
      { images: ["/images/concepts/hilti/group-formation.webp"] },
      { images: ["/images/concepts/hilti/kaleidoscope-photo-op.jpg"] },
      { images: ["/images/concepts/hilti/anti-gravity-photo-booth.jpg"] },
      { images: ["/images/concepts/hilti/letter-cut-photo-op.jpg"] },
      { images: ["/images/concepts/hilti/rock-gala-stage.jpg"] },
    ],
    
    tone: { bg: "#CC0000", fg: "#FFFFFF", accent: "#FFFFFF" },
  },
  {
    slug: "coca-cola-ahm",
    client: "Coca-Cola",
    label: "Annual employee meeting",
    title: "How do you make an annual meeting something people want to share?",
    quote: "To win today, we don't go halfway. We go All In.",
    discipline: "Event Design & Experience",
    answer: "Make All In something people want to share, in every space across three days.",
    structure: "A three-day annual employee meeting in Guwahati for the India and Southwest Asia region was proposed for 330+ guests.",
    narrative: "The meeting was designed around All In: everything, everywhere, all as one. Each space was proposed to give the three days a story worth telling, from the reels on the bus ride to the hotel welcome and the closing rewind.",
    highlights: ["Reels on wheels", "Starter-pack ID badges", "Bottle-shaped entrance arch", "Promoters with placards", "Tote bags in every room"],
    logo: "/images/concepts/logos/coca-cola-ahm.png",
    nameInArtwork: true,
    theme: { names: ["Going All In", "All As One"], why: "Going All In was proposed as the theme, with All As One as the second, celebrating the team as a united, human-centred force.", images: ["/images/concepts/ahm/key-visual.webp"], fit: "contain", translation: ["On the ride, trending reels were designed to turn the journey into a group experience.", "Everywhere was designed to reach the year's campaigns across the globe, platforms and markets, with the best of them celebrated on stage.", "All As One was designed to appear in every space, from the badges to the drumming corner, so the team moves as one."] },
    walkthrough: "The journey began at the airport, where promoters with placards were booked to lead each guest to their bus, with trending reels to watch on the way. At the hotel, big welcome branding was designed to guide guests to the event space. At the entrance, a bottle-shaped arch was planned to let each guest collect conference props from its two built-in cavities. Inside, a starter-pack badge was framed as an easy opener, drawn from each guest's own personality and interests. A tote of collectible goodies was designed to wait in every room, so the experience was set up to continue between sessions.\n\nThe conference was planned to begin with the Coca-Cola jingle, a mash-up of the brand's most popular tunes that ends on the line All As One. An opening act was booked to lead into the theme reveal, where an energiser act was set to have the room on its feet, and a bottle was designed to burst into view with the year's message.\n\nDuring the breaks, a choreographer was booked to teach trending hook steps at the reels zone. The Ghibli-style photo op was planned to sit beside a tattoo station, where temporary tattoos were drawn from Assamese and Bodo patterns. The matcha bar and the tea and tonic bar were proposed to bring Assam's heritage into the venue, while the beats and bamboos corner let local drummers lead the room in tribal rhythms.\n\nEach team was asked to take on a Met Gala theme, present its entry in a spotlight zone and be judged on how well it brought that idea to life. On Gala Night, the best reels were planned to play on screen. The three days were built to close with an All In rewind, so the moments guests captured were designed to stay with them.",
    style: "cocacola",
    moodBoard: [
      { images: ["/images/concepts/ahm/key-visual.webp"], fit: "contain" },
      { images: ["/images/concepts/ahm/airport.webp"], fit: "contain" },
      { images: ["/images/concepts/ahm/hotel.webp"], fit: "contain" },
      { images: ["/images/concepts/ahm/entrance-arch.jpg"], fit: "contain" },
      { images: ["/images/concepts/ahm/starter-pack.webp"], fit: "contain" },
      { images: ["/images/concepts/ahm/in-room.webp"], fit: "contain" },
      { images: ["/images/concepts/ahm/theme-reveal.jpg"], fit: "contain" },
      { images: ["/images/concepts/ahm/reels-corner.webp"], fit: "contain" },
      { images: ["/images/concepts/ahm/photo-op.webp"], fit: "contain" },
      { images: ["/images/concepts/ahm/tattoo-station.webp"], fit: "contain" },
      { images: ["/images/concepts/ahm/tea-tonic-bar.webp"], fit: "contain" },
      { images: ["/images/concepts/ahm/beats-bamboos.webp"], fit: "contain" },
      { images: ["/images/concepts/ahm/met-gala.webp"], fit: "contain" },
      { images: ["/images/concepts/ahm/gala-decor.webp"], fit: "contain" },
      { images: ["/images/concepts/ahm/flashmob.webp"], fit: "contain" },
      { images: ["/images/concepts/ahm/all-in-rewind.webp"], fit: "contain" },
      { images: ["/images/concepts/ahm/capture-culture.webp"], fit: "contain" },
    ],
    locked: true,
    tone: { bg: "#F5F2EE", fg: "#1A1A1A", accent: "#E8001C" },
    brand: { bg: "#F40009", fg: "#FFFFFF", accent: "#FFFFFF" },
  },
];
