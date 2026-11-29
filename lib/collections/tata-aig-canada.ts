// Copy — Tata AIG Canada, the annual employee trip (The Great Canadian Odyssey).
// Facts from the trip deck only. No dates or months, per the portfolio rule.
// Days follow the deck's itinerary (Day 1 to Day 8). Photos are from the deck, confirmed for use by the author.

export const tataAigCanada = {
  kicker: "Tata AIG Canada",
  discipline: "Experience Strategy",
  title: "How do you make eight days of travel feel like one story?",
  answer: "Eight days. Four places. One shared game, and a passport that became a souvenir.",
  tradeOff: "Weaving the game into every stop meant balancing time and energy: keeping guests engaged without wearing them out, and letting Canada frame the trip without drowning out its rhythm.",
  outcome: "The client wanted to build on the same approach, and that led to upcoming projects.",
  thesis: "The places were there to be seen, but the trip was built to be played.",

  scale: [
    { value: "406", label: "guests" },
    { value: "8", label: "days" },
    { value: "4", label: "places" },
  ],

  brief: [
    "Every year, Tata AIG sends its employees on an international R&R trip, and each year the destination changes. This edition had two aims: connect the staff, and bring their families along. The route wound from Niagara Falls through Toronto to Vancouver, with an excursion to Whistler.",
  ],
  heroImage: {
    src: "/images/tata-aig-canada/hero-backdrop.webp",
    alt: "The Great Canadian Odyssey branded backdrop, with maple leaves, mountains, the skyline and the Niagara falls",
    caption: "The branded backdrop at the Niagara check-in.",
  },

  role: [
    "The Great Canadian Odyssey became the theme, and the game-a-thon and the Canada-specific touches took their shape from it. Standees, flags and buntings dressed the venues in the same Canadian look, and each stop offered something to play, watch or join.",
    "The galas bookended the trip, from the film-themed welcome dinner to the pre-Diwali farewell. Canada set the stage, and India set the rhythm from the start, so home never felt far.",
  ],

  arrival: [
    "Familiar melodies filled the branded coaches. Across three flights, 406 guests landed in Toronto and rolled on by coach to Niagara. At the hotel, check-in handed each one a welcome kit and an event passport. At the “Enchant US” wall, everyone pressed a thumb print in the shade of their choice, and together the prints made up the wall.",
  ],

  bridge: "The places unfolded in the order guests lived them, and each stop kept its own threads running through it.",

  // Location by location, in the order the guests lived it. Each stop carries its own threads.
  journey: [
    {
      days: "Days 1 to 3",
      place: "Niagara Falls",
      close: "The points had been stacking up since the first night.",
      paragraphs: [
        "After high tea came the falls, then a welcome dinner at the Greg Frewin Theatre, where the captains were named.",
        "The falls surrounded guests from every angle. They rode the Whirlpool Aero Car and City Cruises’ Voyages to the Falls, flew above them by helicopter, and zipped past on a zipline before dinner at the Rainforest restaurant.",
        { text: "The falls set the scale. The games set the pace.", emphasis: true },
        "Next came The Journey Behind the Falls, and food followed between the rides: a maple leaf tasting, then a burger challenge at Hard Rock Café. The day ended on the Whirlpool Jet Boat.",
      ],
      images: [
        {
          src: "/images/tata-aig-canada/cruise-v3.webp",
          alt: "A passenger cruise boat, crowded with guests in red ponchos, sails below the falls",
          caption: "Niagara Falls, by boat.",
        },
        {
          src: "/images/tata-aig-canada/jet-boat.jpg",
          alt: "Jet boats waiting at a Niagara dock beside a green vessel",
          caption: "The Whirlpool jet boat.",
        },
      ],
      threads: [
        {
          label: "The entertainment",
          paragraphs: [
            "Entertainment reached past the stage and onto the dinner table. At that dinner, the host warmed up the room. Mandar Bhide’s 30-minute stand-up set came next, followed by a break and a second act. The night ended on a high, and the game-a-thon was only getting started.",
          ],
        },
        {
          label: "The game-a-thon",
          paragraphs: [
            "The game-a-thon opened that night as the ultimate ice breaker and kept score from there. Captains led their teams in war cries, and families stood alongside employees to play. After every round, each team picked its next players, so no one sat out.",
            "Each team kept a bell on its table, and each cheer for the war cry earned points. The rounds went from quick-fire games like Name That Tune to physical challenges, and the Globetrotter Challenge had teams naming landmarks from photos pinned to boards.",
            "Later in the trip, the game-a-thon changed shape each day and built to a finale on Day 6, with Minute to Win It and Bluff Master.",
          ],
        },
      ],
    },
    {
      days: "Day 4",
      place: "Toronto to Vancouver",
      close: "Four and a half hours in the air still counted as part of the trip.",
      paragraphs: [
        "The flight came with a Canadian quiz and a Vancouver trivia book, full of questions, crosswords and puzzles drawn in comic-book style. After a guided city tour, people boarded the Aquabus, gliding across the water to dinner at Bae Side.",
      ],
      images: [
        {
          src: "/images/tata-aig-canada/in-flight-collage.webp",
          alt: "In-flight entertainment: The Great Canadian Quiz Book, a maple leaf maze, a Vancouver magazine and a Canada Day word search",
          caption: "",
          contain: true,
          width: 908,
          height: 880,
        },
      ],
    },
    {
      days: "Days 5 to 7",
      place: "Whistler and Vancouver",
      paragraphs: [
        "For a day, the group split in two. Half rode to Whistler for the Sea-to-Sky Gondola and a food-truck picnic at Lost Lake, with a stand-up set and an MC, while the other half joined the Vancouver city tour.",
        { text: "A split group still had to feel like one trip.", emphasis: true },
        "The next day opened with Flyover Canada, then the Capilano Suspension Bridge: a 137-metre span over a forest canyon, where people raised a large Tata AIG banner for group photos.",
        "The last full day took guests through the McArthur Designer Shopping Outlet. That evening, the Westin Bayshore ballroom filled for the pre-Diwali farewell dinner, with a singer and a host on stage, and Rahul Pandey played an unplugged set.",
      ],
    },
    {
      days: "Day 8",
      place: "Departure",
      close: "One passport, taken home.",
      paragraphs: [
        "Check-out opened the final morning. People left for the airport with two kinds of memory: their own photos, and a passport that logged each stop.",
      ],
      threads: [
        {
          label: "The passport",
          paragraphs: [
            "The passport was the one object that travelled every stop. It suited an international trip and could be customised for each traveller. As memories went digital, it became the keepsake you could still hold in your hands.",
            "Every Canadian place and activity left its stamp, and the booklet followed the route from Niagara to Vancouver, one page at a time. Stamps collected each day also entered every guest in a bumper prize draw on the last day, and the filled pages became souvenirs for their holders. By the end, the Enchant US wall had been printed digitally onto each passport, so everyone went home carrying the wall.",
          ],
        },
      ],
    },
  ],

  // Threads that ran across the whole trip and fit no single stop.
  throughout: [
    {
      label: "The gala nights",
      paragraphs: [
        "The trip marked three gala nights, each with its own theme. Eras of Cinema, the welcome dinner, drew on entertainment from around the world, from Bollywood to Hollywood. The Halloween night tied the trip to the season, and the pre-Diwali farewell arrived just in time to celebrate the festival back home. Each night invited people to dress up and perform.",
      ],
    },
    {
      label: "The photos",
      paragraphs: [
        "Playful shots flew across WhatsApp through the Photo and Reel Challenge: a dance step with a local, an “I Love Tata AIG” moment with a stranger, a group picture. The challenge was about participation, not scoring.",
      ],
    },
  ],
};
