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

export default function BluePillPage() {
  return (
    <main style={{ background: CREAM, color: INK }}>
      <KeyholeIntro>
        <Area
          id="un-work"
          index={0}
          total={3}
          title="UN work"
          pinned={false}
          kicker="Selected work"
          bg={CREAM}
          fg={INK}
          accent={RED}
          quote="Quote to come."
          media={
            <div className="grid grid-cols-1 gap-4 md:h-[38vh] md:grid-cols-[1.1fr_1fr]">
              <Slot label="Photo to come" className="aspect-[3/4] md:aspect-auto md:h-full" />
              <div className="grid min-h-0 min-w-0 grid-rows-[1fr_auto] gap-4">
                <Slot label="Photo to come" className="aspect-[4/3] md:aspect-auto md:h-full" />
                <ul className="divide-y text-sm" style={{ borderColor: "rgba(15,27,51,0.2)" }}>
                  {[0, 1].map((n) => (
                    <li key={n} className="py-2">
                      <span className="block font-serif text-lg font-light leading-snug">Article headline to come</span>
                      <span className="block font-sans text-[10px] font-semibold uppercase tracking-[0.18em] opacity-60">Publication, year</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          }
        >
          Copy to come. Pictures and press clippings for this area.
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
