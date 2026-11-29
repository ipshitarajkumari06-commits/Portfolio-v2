// Copy — Tata AIG Canada, the annual employee trip (The Great Canadian Odyssey).
// Facts from the trip deck only. No dates or months, per the portfolio rule.
// Days follow the deck's itinerary (Day 1 to Day 8). Photos are from the deck, confirmed for use by the author.

export const tataAigCanada = {
  kicker: "Tata AIG Canada",
  discipline: "Experience Strategy",
  title: "How do you make eight days of travel feel like one story?",
  answer: "Eight days across four places could scatter a group. The trip tied every stop to one shared score, and that score made the eight days one story.",
  tradeOff: "Building the game into the trip meant more activities to plan, more timings to keep and more gala nights to run. Splitting the group for a day meant running two itineraries at once.",
  thesis: "The trip did not ask guests to see the places. It asked them to play through them.",

  scale: [
    { value: "406", label: "guests" },
    { value: "8", label: "days" },
    { value: "4", label: "places" },
  ],

  brief: [
    "Tata AIG sends its employees on an international R&R trip every year, and the destination changes each time. This edition had two aims: build employee connection, and invite employees’ families along. The eight days went from Niagara Falls through Toronto to Vancouver, with an excursion to Whistler.",
  ],
  heroImage: {
    src: "/images/tata-aig-canada/hero-backdrop.webp",
    alt: "The Great Canadian Odyssey branded backdrop, with maple leaves, mountains, the skyline and the Niagara falls",
    caption: "The branded backdrop at the Niagara check-in.",
  },

  role: [
    "The Great Canadian Odyssey became the theme for the occasion. Everything else took its shape from it: the game-a-thon, the daily timings, the Canada-specific touches and the gala themes. Standees, flags and buntings dressed the venues in the same Canadian look. Along the route there was always something to play, watch or join.",
    "The threads that wove through the stops showed how the points carried across the trip, and how it turned guests from spectators into participants.",
  ],
  contrast: "A tour is judged by its sights. This trip was judged by what happened between the places on the route.",

  arrival: [
    "Familiar melodies played through the branded coaches. Across three flights on the first day, 406 guests had landed in Toronto, and the coaches carried them on to Niagara. At the hotel, a branded check-in handed each one a welcome kit and an event passport. At the “Enchant US” wall, each guest pressed a thumb print in the shade of their choice, and the prints together made up the wall.",
  ],

  bridge: "Here is how the places played out, stop by stop. Each stop carried the threads that ran through it.",

  // Location by location, in the order the guests lived it. Each stop carries its own threads.
  journey: [
    {
      days: "Days 1 to 3",
      place: "Niagara Falls",
      close: "The points had been adding up since the first night.",
      paragraphs: [
        "After high tea, guests went to see the falls, followed by a welcome dinner at the Greg Frewin Theatre, where the captains were named.",
        "Guests saw the falls from all sides. The Whirlpool Aero Car came first, and by afternoon City Cruises’ Voyages to the Falls had the group out on the water. A helicopter rode above the falls, and a zipline looked out over them before dinner at the Rainforest restaurant.",
        { text: "The falls set the scale. The games set the pace.", emphasis: true },
        "Guests walked behind the water on the Journey Behind the Falls. Between the rides came food, from a maple leaf tasting to a burger challenge and table-mat games. The day ended on the Whirlpool Jet Boat ride.",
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
            "Entertainment reached into the meals as well as the stages. At the welcome dinner, an MC warmed up the room, a 30-minute stand-up set by Mandar Bhide led into a break and a second act, and dinner and drinks came last.",
          ],
        },
        {
          label: "The game-a-thon",
          paragraphs: [
            "The game-a-thon opened that night and kept the score throughout. Guests formed teams, each with a captain who led the war cry. After each round, teams nominated the next players, and families played alongside employees, so everyone took part.",
            "Each team could keep a bell on its table, and the audience’s cheering for each war cry earned points. Rounds ranged from quick-fire games like Name That Tune to physical ones like the Hula Hoop Challenge, Live Size Jenga and Tug of War, and the Globetrotter Challenge put landmark photos on boards for teams to name.",
          ],
        },
      ],
    },
    {
      days: "Day 4",
      place: "Toronto to Vancouver",
      close: "On the four and a half hour flight, the journey itself became part of the experience.",
      paragraphs: [
        "The flight came with a Canadian quiz and a Vancouver trivia book, full of questions, crosswords and puzzles, in comic book style. The Bae Side dinner, reached by Aquabus, followed a guided city tour.",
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
        "The group split in two for a day. Half went to Whistler for the Sea-to-Sky Gondola and a food truck picnic at Lost Lake, where Mandar Bhide performed and an MC hosted. The other half took the Vancouver city tour.",
        { text: "A split group still had to feel like one trip.", emphasis: true },
        "The next day started with Flyover Canada, then the Capilano Suspension Bridge, a 137-metre span over a forest canyon where guests held a large Tata AIG banner for group photos.",
        "The last full day was given over to shopping at the McArthur Designer Shopping Outlet. The evening closed in the Westin Bayshore ballroom, where a singer and an MC lit up the pre-Diwali farewell dinner. Rahul Pandey played an unplugged set in Vancouver.",
      ],
    },
    {
      days: "Day 8",
      place: "Departure",
      close: "Eight days, one passport.",
      paragraphs: [
        "The last morning opened with check-out. Guests left for the airport with two kinds of memory: their own photos, and a passport that held a glimpse of every moment.",
      ],
      threads: [
        {
          label: "The passport",
          paragraphs: [
            "The passport was the one object that crossed every stop. Stamps were given for each Canadian place and activity, and guests carried the trip from Niagara to Vancouver in one booklet. Guests had their passports stamped each day for a chance to win a bumper prize on the last day, and the booklet became the souvenir. By the end, the whole Enchant US wall had been digitally printed and attached to each passport, so the wall went home with every guest.",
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
        "The trip marked three gala nights, each with its own dress code. The welcome gala on the first night was Eras of Cinema: each group took an era from the 70s to the 2000s and danced it out in a showdown under the Bollywood and Hollywood theme. The Halloween night had a Best Dressed costume contest, a Monster Freeze dance, a Mummy Challenge and a Trick or Treat Relay. The pre-Diwali farewell dinner called for festive best, from sarees to Indo-western fusion.",
      ],
    },
    {
      label: "The photos",
      paragraphs: [
        "A Photo and Reel Challenge was hosted on WhatsApp. Guests sent playful shots: a dance step with a local, an “I Love Tata AIG” moment with a stranger, and a group picture. The challenge was about taking part, not scoring.",
      ],
    },
  ],
};
