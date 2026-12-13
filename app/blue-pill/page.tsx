import type { Metadata } from "next";
import Link from "next/link";
import Area from "./Area";
import KeyholeIntro from "./KeyholeIntro";
import BackPrompt from "@/components/collections/BackPrompt";

export const metadata: Metadata = {
  title: "Beyond experiential — Ipshita Rajkumari",
  description: "Beyond experiential: the blue pill.",
};

const INK = "#0F1B33";
const CREAM = "#FBF6EA";
const NAVY = "#14284A";
const RED = "#E8553D";
const BUTTER = "#F4D35E";

// From the resume's Cross-Cultural Impact section. Dates left out, per the no-dates rule.
// Press and event coverage. The first two are from published articles; the last is from the resume.
const UN_APPEARANCES = [
  {
    title: "Represents India at the UN World Summit for Social Development, Doha",
    note: "The Assam Tribune",
    href: "https://x.com/assamtribuneoff/status/1988480992366199264",
  },
  {
    title: "Assam's Ipshita Rajkumari represents India at UN World Summit",
    note: "Ajmal IAS Academy",
    href: "https://ajmaliasacademy.in/assams-ipshita-rajkumari-represents-india-at-un-world-summit/",
  },
];

// From the resume. Dates left out, per the no-dates rule.
const UN_PAPERS = [
  {
    title: "People-Centred Economic Policies for Sustainable Development in the Northeast",
    note: "UN World Summit for Social Development, Doha. Coverage in four regional and one English publication",
  },
  {
    title: "A Tapestry Woven in Eight Threads: The Unique Socio-Cultural and Economic Landscape of NE India",
    note: "UN Summit on Economic, Social and Cultural Rights, UN Headquarters, Geneva",
  },
];

const UN_EVENTS = [
  { title: "Represented India at the Human Rights Council", note: "UN Headquarters, Geneva" },
  { title: "Presented at the UN World Summit for Social Development", note: "Doha, Qatar" },
  { title: "Chief guest on UN Day", note: "Assam Women's University, Assam, India" },
];

// A placeholder photo box. Replace the inside with the real image when you have it.
function Slot({ label, className = "", tone = "light" }: { label: string; className?: string; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <div
      className={`flex items-center justify-center border ${className}`}
      style={{ background: dark ? "rgba(251,246,234,0.08)" : "rgba(15,27,51,0.07)", borderColor: dark ? "rgba(251,246,234,0.35)" : "rgba(15,27,51,0.5)" }}
    >
      <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] opacity-60">{label}</span>
    </div>
  );
}

// A real photo that fills its box. Plain img, so it needs no image config.
function Photo({ src, alt, className = "", arch = false }: { src: string; alt: string; className?: string; arch?: boolean }) {
  return (
    <div
      className={`overflow-hidden ${arch ? "rounded-t-[999px]" : "border"} ${className}`}
      style={{ borderColor: "rgba(15,27,51,0.5)" }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className="h-full w-full object-cover" />
    </div>
  );
}

// A labelled list of entries, for papers and events.
function UNList({ label, items }: { label: string; items: { title: string; note: string }[] }) {
  return (
    <div>
      <span className="mb-2 block font-sans text-[10px] font-semibold uppercase tracking-[0.2em] opacity-60">{label}</span>
      <ul className="divide-y border-t" style={{ borderColor: "rgba(15,27,51,0.2)" }}>
        {items.map((a, i) => (
          <li key={a.title} className="flex gap-4 py-3">
            <span className="font-sans text-sm font-bold" style={{ color: RED }}>{String(i + 1).padStart(2, "0")}</span>
            <span className="min-w-0">
              <span className="block font-serif text-xl font-light leading-snug">{a.title}</span>
              <span className="mt-1 block font-sans text-[10px] font-semibold uppercase tracking-[0.18em] opacity-60">{a.note}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function BluePillPage() {
  return (
    <main style={{ background: CREAM, color: INK }}>
      <KeyholeIntro>
        <Area
          id="un-work"
          index={0}
          total={3}
          title="United Nations"
          titleSize="text-[clamp(3rem,9vw,9rem)]"
          showIndex={false}
          pinned={false}
          kicker=""
          bg={CREAM}
          fg={INK}
          accent={RED}
          media={
            <div className="relative h-[70vh] w-full md:h-[64vh]">
              <Photo
                arch
                src="/blue-pill/un/doha-summit.jpg"
                alt="At the UN World Summit for Social Development, Doha"
                className="absolute left-0 top-0 h-[78%] w-[62%]"
              />
              <Photo
                src="/blue-pill/un/geneva-un.jpg"
                alt="UN Headquarters, Geneva"
                className="absolute bottom-0 right-0 h-[52%] w-[46%] border-4 shadow-[0_18px_40px_-18px_rgba(15,27,51,0.45)]"
              />
              <span
                className="absolute bottom-[54%] left-[6%] font-sans text-[10px] font-semibold uppercase tracking-[0.22em]"
                style={{ color: INK }}
              >
                Doha, Qatar
              </span>
            </div>
          }
        >
          <span className="block">
            Representing India as a UNESCO Executive member.
          </span>
          <div className="mt-8 max-w-md space-y-8">
            <UNList label="Papers" items={UN_PAPERS} />
            <UNList label="Events" items={UN_EVENTS} />
            <div>
            <span className="mb-2 block font-sans text-[10px] font-semibold uppercase tracking-[0.2em] opacity-60">Press</span>
            <ul className="divide-y border-t" style={{ borderColor: "rgba(15,27,51,0.2)" }}>
              {UN_APPEARANCES.map((a) => (
                <li key={a.title} className="py-3">
                  {a.href ? (
                    <a href={a.href} target="_blank" rel="noreferrer" className="block font-serif text-xl font-light leading-snug underline-offset-4 hover:underline">
                      {a.title}
                    </a>
                  ) : (
                    <span className="block font-serif text-xl font-light leading-snug">{a.title}</span>
                  )}
                  <span className="mt-1 block font-sans text-[10px] font-semibold uppercase tracking-[0.18em] opacity-60">{a.note}</span>
                </li>
              ))}
            </ul>
            </div>
          </div>
        </Area>
      </KeyholeIntro>


      <Area
        id="ai-work"
        index={1}
        total={3}
        title="AI work"
        kicker="Selected work"
        bg={NAVY}
        fg={CREAM}
        accent={BUTTER}
        quote="Quote to come."
        media={
          <div className="grid gap-4 md:h-[38vh] md:grid-cols-[1fr_1fr]">
            <Slot tone="dark" label="AI video or prototype" className="aspect-[9/12] md:aspect-auto md:h-full" />
            <div className="flex flex-col justify-between border-t pt-4" style={{ borderColor: "rgba(251,246,234,0.35)" }}>
              <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70">Tools</span>
              <ul className="divide-y" style={{ borderColor: "rgba(251,246,234,0.2)" }}>
                {[0, 1, 2].map((n) => (
                  <li key={n} className="py-3 font-sans text-base">Tool to come</li>
                ))}
              </ul>
            </div>
          </div>
        }
      >
        Copy to come. AI video and prototypes for this area.
      </Area>

      <Area
        id="global-communication"
        index={2}
        total={3}
        title="Global comms"
        kicker="Selected work"
        bg={BUTTER}
        fg={INK}
        accent={RED}
        quote="Quote to come."
        media={
          <div className="grid gap-8 md:h-[38vh] md:grid-cols-[1fr_1fr]">
            <div className="flex flex-col justify-between border-t-2 pt-4" style={{ borderColor: INK }}>
              <span className="font-sans text-[clamp(4rem,8vw,7rem)] font-black leading-none">00</span>
              <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] opacity-70">Countries worked in</span>
            </div>
            <ul className="divide-y self-end" style={{ borderColor: "rgba(15,27,51,0.25)" }}>
              {[0, 1, 2, 3].map((n) => (
                <li key={n} className="py-3 font-serif text-xl font-light">City or country to come</li>
              ))}
            </ul>
          </div>
        }
      >
        Copy to come. Places and campaigns for this area.
      </Area>

      <footer className="px-6 py-24 sm:px-12" style={{ background: CREAM }}>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 border-t pt-8" style={{ borderColor: INK }}>
          <Link href="/" className="font-sans text-[15px] font-bold uppercase tracking-[0.14em] underline underline-offset-4">
            Back to the home page
          </Link>
          <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] opacity-60">Ipshita Rajkumari</span>
        </div>
      </footer>
      <BackPrompt question="Back to the home page, or on to the selected work?" back="/" next="/#selected-work" />
    </main>
  );
}
