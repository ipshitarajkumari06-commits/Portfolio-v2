// Brands I have worked with on events, from the resume. Event work only; pitch-only concepts are not listed.
// The case study link is set only where a case study exists.

export type Brand = {
  client: string;
  // The event or experience, in a few words.
  role: string;
  // Optional logo in /public. Omit until supplied; the name is shown instead.
  logo?: string;
  href?: string;
};

export const brands: Brand[] = [
  { client: "Porsche", role: "Cayenne Electric launch" },
  { client: "Corteva", role: "Springboard 2026" },
  { client: "Assam Premier League", role: "Launch event's theme song concept" },
  { client: "World Health Organization", role: "Launch of TB Free India campaign" },
  { client: "United Nations", role: "COP22" },
  { client: "St. Petersburg International Economic Forum", role: "SPIEF" },
  { client: "Hotstar", role: "LIMITLESS 18" },
  { client: "DLF", role: "Wedding" },
  { client: "BCG", role: "Annual offsite 2017 and 2018" },
  { client: "Huawei", role: "Honor 9N launch" },
  { client: "Polaroid", role: "Celebrity brand association" },
  { client: "Rajasthan Government", role: "Rajasthan Divas 2018" },
  { client: "NRL", role: "Product launch 2019" },
];
