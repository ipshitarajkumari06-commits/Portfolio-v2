// Copy — Concepts as creative director. Concept-only work: none of these were executed.
// Facts from the source decks only. No dates or months, per the portfolio rule.
// DRAFT: copy is pending the author's approval before it goes live.
// Homepage panels show the client logo (logo files in /public/images/concepts/logos, black on transparent, coloured by tone.accent).
// Concept notes show the mood board, from the PPT decks, in /public. Empty until supplied.

// One moment of the experience, with the images that show it and the reason they are there.
export type MoodMoment = { moment: string; why: string; images: string[]; fit?: "contain" };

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
  style?: "scrapbook";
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
    structure: "A pre-launch homecoming built on 90s college nostalgia: a dorm room before Harvard, a Slam Book passport, and a classroom screening.",
    narrative: "The launch was designed to position Elle, the Prime Video prequel to Legally Blonde, as more than a show: a cross-generational icon for young women. The event built on Elle as a student who is a star yet to be born, with 90s college nostalgia meant to hook the guests who grew up on it. The quiz and photo ops were meant to draw in guests who had never seen the 90s references, so the room would not depend on memory. Guests were invited to take on a role in her college, from a confession to a vote to a stamp in the Slam Book, and leave with a passport worth sharing.",
    highlights: ["Slam Book passport", "Locker with live phones", "Orkut profile invite", "Classroom screening", "Elle-etude takeover", "Pre-launch for the series"],
    artwork: "/images/concepts/elle-key-art-transparent.webp",
    theme: {
      images: ["/images/concepts/elle/theme-slide05-cropped.webp", "/images/concepts/elle/theme-slide10-cropped.webp"],
      fit: "contain",
      names: ["ELLE-O, Mumbai", "ELLE-Ways!"],
      why: "ELLE-O, Mumbai was proposed as the main theme: a diva finally arriving in the city of dreams, a city built by people who arrived as outsiders and refused to shrink. ELLE-Ways! was proposed as the second theme, with its applause for her attitude as she arrived. Each activation below was designed to show Elle arriving in Mumbai, so the night would read as one story.",
      translation: [
        "The ELLE-O Campus Canteen, the ELLE-O, Mumbai surprise for the quiz winner, and the ELLE-O, Mumbai Style Icon title carried the name into the night.",
        "The 'What would Elle do?' quiz and the Elle-etude takeover were proposed to carry ELLE-O, Mumbai, with guests bringing their own ELLE-fied Mumbai, 90s style to the runway.",
        "90s college nostalgia set the whole room: the music was curated to celebrate the 90s and Legally Blonde throughout, not a random playlist.",
      ],
    },
    style: "scrapbook",
    walkthrough: "Before the night, a heart-shaped piñata was designed to crack open into the invite, a digital closet inspired by the pastel paint of 90s windows would pop out its clues one by one, and an Orkut card would drop in. On arrival, guests would step under pink umbrellas, built for monsoon season, and collect a VIP badge. Pink lockers, corded phones and Elle's welcome through a receiver were meant to turn the entry into a college, with the Slam Book collecting a stamp at every activation. Guests would walk into Elle's dorm corner, leave confessions in her booth, ring a bell for an Elle's Style drink at the ELLE-O Campus Canteen, and step into the L'Oréal beauty closet. At the show, 90s visuals and Legally Blonde tracks were proposed to fill the room, with an Amazon Music corner tying the night to Prime Video. The best confessions would play back for the room to vote on. The quiz, paddle votes and bingo were meant to keep the games going. The Elle-etude takeover was proposed to turn the runway into a flash mob, with the Cheer'O Meter crowning the ELLE-O, Mumbai Style Icon. Each step was proposed to show Elle arriving in Mumbai, so the night would read as one ELLE-O, Mumbai story. The close was proposed as a classroom board: a graduation stamp, the launch date and the Elle Kit in hand, and the completed Slam Book going up for guests to share.",
    moodBoard: [
      { moment: "The invite", why: "A heart-shaped piñata and a digital closet inspired by the pastel paint of 90s windows led to the date, and an Orkut profile card brought the 90s network back.", images: ["/images/concepts/elle/orkut-invite.webp"] },
      { moment: "Walking into Elle's world", why: "Guests walked to the venue under pink Elle umbrellas in the monsoon, then collected a VIP badge at registration.", images: [] },
      { moment: "Campus arrival", why: "Pink lockers and corded phones turned the entry into a college. Guests lifted a receiver to hear Elle welcome them, then left a reply after the bend and snap.", images: ["/images/concepts/elle/elle-desk-locker-hd2.webp", "/images/concepts/elle/pins.webp"] },
      { moment: "Elle's dorm corner", why: "Before Harvard, the first room guests stepped into, styled as hers.", images: ["/images/concepts/elle/dorm-vanity-cropped.webp"] },
      { moment: "The thread", why: "The Slam Book was the passport: each activation added a stamp, so the book told the night back to the guest.", images: ["/images/concepts/elle/slam-book.webp"] },
      { moment: "Make your confession", why: "Guests left a confession in Elle's booth. The best played live at the show, and the room voted for the funniest.", images: ["/images/concepts/elle/confession-booth-2.webp"] },
      { moment: "The ELLE-O Campus Canteen", why: "A school canteen in pink, with Mumbai favourites and a bell for an Elle's Style drink.", images: [] },
      { moment: "Beauty, with L'Oréal", why: "A beauty closet and a glam bar, with a L'Oréal salon station before the show.", images: ["/images/concepts/elle/loreal-beauty.webp", "/images/concepts/elle/loreal-closet.webp", "/images/concepts/elle/loreal-glam-bar.webp", "/images/concepts/elle/jewelry-charms.webp", "/images/concepts/elle/jewelry-scarves.webp"] },
      { moment: "Photos and creators", why: "Polaroids, strip photos and an AI portrait, with creators invited into the takeover and photo ops.", images: ["/images/concepts/elle/ai-photo-kiosk.webp"] },
      { moment: "The show's world", why: "The 25th anniversary poster and an Amazon Music corner tied the night to the film and series.", images: ["/images/concepts/elle/legally-blonde-poster.webp", "/images/concepts/elle/stage-prime-screen.webp", "/images/concepts/elle/stage-elle-letters.webp", "/images/concepts/elle/stage-elle-o-gate.webp"] },
      { moment: "The games", why: "A quiz of what Elle would do, paddle votes on who's most likely to be Elle, and bingo kept the room playing.", images: ["/images/concepts/elle/committee-cards.webp"] },
      { moment: "The Elle-etude takeover", why: "As the engagement ended, the emcee's cue turned guests into a flash mob on the runway, and the crowd's cheer decided the ELLE-O, Mumbai Style Icon.", images: ["/images/concepts/elle/runway-elle-o-mumbai.webp", "/images/concepts/elle/cheer-o-meter.webp"] },
      { moment: "Class dismissed", why: "Guests left with the Elle Kit, and a graduation stamp and the launch date closed the night.", images: ["/images/concepts/elle/elle-kit.webp"] },
    ],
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
    moodBoard: [
      { moment: "Who will you BE?", why: "The question the whole rally is built around. It opens the story, asks each bottler to choose who they will be, and then answers it: belief, trust and team.", images: ["/images/concepts/rallies/concept.webp", "/images/concepts/rallies/anthem-of-unity.webp"] },
      { moment: "Check-in as a call-up", why: "Guests scan a QR code at a locker, and the badge prints with their avatar. Check-in becomes the moment they are drafted into the team, so the start of the day feels like the start of a game.", images: ["/images/concepts/rallies/checkin-lockers.webp", "/images/concepts/rallies/badge-kiosk.webp"] },
      { moment: "The star player entrance", why: "Bottlers walk into the main stage through a human tunnel of cheerleaders with pom-poms and thunder sticks. The entrance tells each one that they are being celebrated, like champions taking the field.", images: ["/images/concepts/rallies/star-entrance.webp"] },
      { moment: "The Rally Roar", why: "The leaders take the stage as coaches. Call-and-response chants of 'We believe' build to one shout, so the belief is spoken by the whole room, not just the stage.", images: ["/images/concepts/rallies/rally-roar.webp"] },
      { moment: "Believe, in every corner", why: "The merchandise zone is a wall of Coca-Cola crates under one word, BELIEVE. The Believe Jackpot slot lands on the same word, so the idea shows up in every area the guests walk through.", images: ["/images/concepts/rallies/merch-zone.webp", "/images/concepts/rallies/believe-jackpot.webp"] },
      { moment: "Powered by strength", why: "A photo op where guests lift a symbol of power. The line 'Snap it. Share it. Unleash it.' turns each photo into a team moment that travels beyond the room.", images: ["/images/concepts/rallies/powered-by-strength.webp"] },
      { moment: "Sport in the games", why: "Football dribbles, kabaddi lunges, cricket swings and boxing jabs become the Power Play Moves. The Reflex Challenge tests speed on glowing targets. Both bring the sporting spirit into the breaks, and each game ends with a shareable GIF.", images: ["/images/concepts/rallies/power-play.webp", "/images/concepts/rallies/reflex-challenge.webp"] },
      { moment: "The Power of Belief", why: "In the conference breaker, a mentalist makes predictions come true on stage. The breaker shows the theme as something people can feel, so the belief is not just said but experienced.", images: ["/images/concepts/rallies/power-of-belief.webp"] },
    ],
    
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
    moodBoard: [],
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
    moodBoard: [
      { moment: "Assam's heritage, in one symbol", why: "SAH turns Assam's tea legacy into a walkable celebration. The SAH mark and the monumental teacup at the centre carry that story, with its LED screen cycling through history, women's empowerment, sustainability and global impact.", images: ["/images/concepts/tea/key-visual.webp", "/images/concepts/tea/heritage-anchor.webp"] },
      { moment: "Welcomed by Assam's guardians", why: "Visitors enter past towering jaapis, bamboo installations and rhino sculptures. These are the symbols of Assam's identity, so the first thing guests see is the state itself.", images: ["/images/concepts/tea/legacy-zone.webp"] },
      { moment: "The people behind the leaf", why: "A life-size sculpture of a woman plucking tea leaves anchors the thematic installations. Panels on women's empowerment, tea tribe culture and sustainable practices surround her, so the people who grow the tea are at the centre of the story.", images: ["/images/concepts/tea/thematic-installations.webp"] },
      { moment: "Culture built into the spaces", why: "Traditional Assamese motifs run through the auditorium, and gamusa-inspired table runners dress the food hangar. The venue itself carries the culture, so guests don't need a sign to know where they are.", images: ["/images/concepts/tea/auditorium-motifs.webp", "/images/concepts/tea/gamusa-runners.webp"] },
      { moment: "From garden to cup", why: "The Tea Trade Pavilion shows the journey from garden to cup, while the Two Leaves Lounge and the tasting zone let guests taste it. Teapot installations pour tea mid-air, so the story ends in the cup.", images: ["/images/concepts/tea/garden-to-cup.webp", "/images/concepts/tea/two-leaves-lounge.webp", "/images/concepts/tea/teapot-installation.webp", "/images/concepts/tea/tea-tasting.webp"] },
      { moment: "An opening told in sand", why: "The opening act is a sand artist who depicts Assam's 200-year tea legacy in moving sand. Art carries the story before the first speech.", images: ["/images/concepts/tea/sand-artist.webp"] },
      { moment: "Evenings that breathe culture", why: "Each night is built as a chapter of Assam's living culture, from Sattriya and Bihu to Jhumur and Bhortal. The evenings give the event its emotion, so the culture is shared rather than displayed.", images: ["/images/concepts/tea/cultural-evening.webp"] },
    ],
    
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
    moodBoard: [
      { moment: "The badge wall", why: "Guests pick up a personal badge from a wall, not a desk. Each badge is built from the guest's interests, so the first thing they get is a conversation starter.", images: ["/images/concepts/hilti/badge-wall.webp", "/images/concepts/hilti/badge-wall-guests.webp"] },
      { moment: "The walkway tunnel", why: "A tunnel of plasma screens and mirrors shows the year's milestones. Live photos are taken as guests walk through, so the team is in the story from the entrance.", images: ["/images/concepts/hilti/walkway-tunnel.webp"] },
      { moment: "The pre-function area", why: "The space is built around UNLIMIT: the words, the games and the photo ops all push the guest past the boundary, which is the rewrite-the-playbook idea in motion.", images: ["/images/concepts/hilti/pfa.webp"] },
      { moment: "Move fast, think sharp", why: "Guests catch words and type the first word that comes to mind, with the live leaderboard turning the game into a test of agility and focus. This is the Black Mirror-inspired game in the pre-function area.", images: ["/images/concepts/hilti/unlimit-catch.webp", "/images/concepts/hilti/unlimit-wordplay.webp"] },
      { moment: "The welcome spotlight", why: "Guests see their own photos on the main screen as they walk in. The room welcomes each person by name before the first word is spoken.", images: ["/images/concepts/hilti/welcome-spotlight.webp"] },
      { moment: "The group formation", why: "Every guest, in red and white gloves, forms the word UNLIMIT in one photo. The message of the year is made by the team, not shown to it.", images: ["/images/concepts/hilti/group-formation.webp"] },
      { moment: "The Cheer Meter", why: "Teams earn their moment on stage by cheering. The loudest room is measured in real time, so the energy of the room is part of the award.", images: ["/images/concepts/hilti/cheer-meter.webp"] },
      { moment: "The gala night", why: "A rock concert night with its own stage and look, so the celebration is as bold as the message.", images: ["/images/concepts/hilti/gala-rock.webp"] },
    ],
    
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
    moodBoard: [
      { moment: "Where it happens", why: "Forty to fifty HNIs in each of four cities, each in a restaurant chosen for its own setting, so the evening feels private wherever it is held.", images: ["/images/concepts/hibiki/s06-03.webp", "/images/concepts/hibiki/s06-04.webp", "/images/concepts/hibiki/s06-05.webp", "/images/concepts/hibiki/s06-06.webp", "/images/concepts/hibiki/s07-07.webp", "/images/concepts/hibiki/s07-08.webp", "/images/concepts/hibiki/s07-09.webp", "/images/concepts/hibiki/s07-10.webp", "/images/concepts/hibiki/s08-11.webp", "/images/concepts/hibiki/s08-12.webp", "/images/concepts/hibiki/s08-13.webp", "/images/concepts/hibiki/s08-14.webp", "/images/concepts/hibiki/s09-15.webp", "/images/concepts/hibiki/s09-16.webp", "/images/concepts/hibiki/s09-17.webp", "/images/concepts/hibiki/s09-18.webp"] },
      { moment: "The invite", why: "The invite is a cinematic whisky drop that resolves into the Hibiki cap. It sets up the idea that the evening is the reward.", images: ["/images/concepts/hibiki/s15-21.webp"] },
      { moment: "The Stillness", why: "A shoji-inspired arrival reveals the brand's four pillars. Quiet comes first, so the rest of the night feels earned.", images: ["/images/concepts/hibiki/hibiki-stillness.jpg", "/images/concepts/hibiki/s13-19.webp"] },
      { moment: "The Unfolding Path", why: "Sheer washi cloth overhead and ripples underfoot. Movement begins here, and the hidden craft starts to show.", images: ["/images/concepts/hibiki/hibiki-washi-tunnel.jpg", "/images/concepts/hibiki/s16-22.webp"] },
      { moment: "The Living Blend", why: "The koi bar turns still glass into moving water, showing that the blend is alive, not fixed.", images: ["/images/concepts/hibiki/hibiki-koi-bar.jpg", "/images/concepts/hibiki/hibiki-ripple-table.jpg", "/images/concepts/hibiki/s14-20.webp", "/images/concepts/hibiki/s17-23.webp"] },
      { moment: "The Heart of Harmony", why: "The bottle sits at the centre of twenty-four lights, one for each micro season. One drink for all seasons, made visible.", images: ["/images/concepts/hibiki/hibiki-heart-of-harmony.jpg", "/images/concepts/hibiki/s18-24.webp", "/images/concepts/hibiki/s22-28.webp", "/images/concepts/hibiki/s27-34.webp"] },
      { moment: "The three-note tasting", why: "Yamazaki, Hakushu and Chita, then a final neat sip of Harmony. The guest tastes the story in order.", images: ["/images/concepts/hibiki/hibiki-three-note.jpg", "/images/concepts/hibiki/s19-25.webp", "/images/concepts/hibiki/s26-32.webp", "/images/concepts/hibiki/s26-33.webp"] },
      { moment: "The Seasoned Table", why: "The food menu is a fan and the bar menu is 24 cards, so dinner becomes a ritual of its own, built with a Japanese food curator.", images: ["/images/concepts/hibiki/hibiki-the-dinner.jpg", "/images/concepts/hibiki/s20-26.webp", "/images/concepts/hibiki/s21-27.webp", "/images/concepts/hibiki/s37-40.webp", "/images/concepts/hibiki/s37-41.webp"] },
      { moment: "The Moment in Gold", why: "A gold sanctuary with the full product line, and a kimono photo that places each guest inside the culture.", images: ["/images/concepts/hibiki/hibiki-moment-in-gold.jpg", "/images/concepts/hibiki/s23-29.webp"] },
      { moment: "The Craft Studio", why: "Guests watch themselves become manga and practise calligraphy on a hand fan. Craft is something they do, not just see.", images: ["/images/concepts/hibiki/hibiki-manga-studio.jpg", "/images/concepts/hibiki/hibiki-calligraphy.jpg", "/images/concepts/hibiki/s24-30.webp", "/images/concepts/hibiki/s25-31.webp"] },
      { moment: "The takeaway", why: "A Kintsugi kit, the Japanese art of mending with gold. It carries the idea of imperfection and harmony home.", images: ["/images/concepts/hibiki/hibiki-kintsugi.jpg", "/images/concepts/hibiki/s27-35.webp"] },
      { moment: "Mumbai, Delhi, Gurgaon, Bangalore", why: "The four cities the evening travels to, from the skyline of Mumbai to the cities of the rest of the tour.", images: ["/images/concepts/hibiki/s31-36.webp", "/images/concepts/hibiki/s31-37.webp", "/images/concepts/hibiki/s31-38.webp", "/images/concepts/hibiki/s31-39.webp"] },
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
    moodBoard: [
      { moment: "The idea", why: "#AllIn. Everything we do, everywhere we are, all as one. The whole event is built on this one line, so every moment can be shared.", images: ["/images/concepts/ahm/key-visual.webp"] },
      { moment: "The journey", why: "Promoters with placards take guests straight to their buses, and the ride itself is designed as a collective moment, with reels to watch together.", images: ["/images/concepts/ahm/airport.webp", "/images/concepts/ahm/hotel.webp"] },
      { moment: "The starter pack", why: "The popular Starter Pack trend becomes a fun conversation starter, so guests meet each other in the first minutes.", images: ["/images/concepts/ahm/starter-pack.webp"] },
      { moment: "In the room", why: "A tote of collectible goodies is waiting in every room, so the meeting carries on after the sessions end.", images: ["/images/concepts/ahm/in-room.webp"] },
      { moment: "Hooked on reels", why: "A choreographer teaches the trending hook steps. The best reels are shown on screen on Gala Night, so the trend becomes part of the event.", images: ["/images/concepts/ahm/reels-corner.webp"] },
      { moment: "Capture the culture", why: "Guests wear the Assamese jaapi and step into a 360-degree booth. Local tradition becomes the thing people share.", images: ["/images/concepts/ahm/capture-culture.webp", "/images/concepts/ahm/tattoo-station.webp"] },
      { moment: "Assam in every cup", why: "The tea bar and the beats corner bring the state's own flavours and instruments into the venue, so the region is part of the experience, not a backdrop.", images: ["/images/concepts/ahm/tea-tonic-bar.webp", "/images/concepts/ahm/beats-bamboos.webp"] },
      { moment: "The Met Gala", why: "Each team takes on a Met Gala theme, steps into a spotlight zone to present its entry, and is judged on how well it translates the theme.", images: ["/images/concepts/ahm/met-gala.webp"] },
      { moment: "Gala night", why: "Decor, photo ops and a flash mob bring the whole room together for the closing night.", images: ["/images/concepts/ahm/gala-decor.webp", "/images/concepts/ahm/photo-op.webp", "/images/concepts/ahm/flashmob.webp"] },
      { moment: "All In, rewound", why: "The three days close with a rewind of the event, so the shared moments are the last thing guests take away.", images: ["/images/concepts/ahm/all-in-rewind.webp"] },
    ],
    
    tone: { bg: "#F5F2EE", fg: "#1A1A1A", accent: "#E8001C" },
  },
];
