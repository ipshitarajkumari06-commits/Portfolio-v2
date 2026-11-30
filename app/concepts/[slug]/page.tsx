import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { concepts } from "@/lib/collections/concepts";
import BackPrompt from "@/components/collections/BackPrompt";

// Concept notes. Each one is reached by clicking the concept panel on the homepage.
// Copy is DRAFT until the author approves it.

export function generateStaticParams() {
  return concepts.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = concepts.find((x) => x.slug === slug);
  return { title: c ? `${c.client}: ${c.label}` : "Concept" };
}

export default async function ConceptNote({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = concepts.find((x) => x.slug === slug);
  if (!c) notFound();

  return (
    <main className="min-h-screen" style={{ background: c.tone.bg, color: c.tone.fg }}>
      <div className="mx-auto w-full max-w-[1200px] px-6 pb-24 pt-28 sm:px-12">
        <Link href="/#selected-work" className="font-mono text-[11px] uppercase tracking-[0.18em] opacity-70 hover:opacity-100">
          Back to homepage
        </Link>

        <header className="mt-16 max-w-[52rem]">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] opacity-80">{c.label}</p>
          <h1 className="mt-4 font-serif text-[clamp(44px,8vw,112px)] font-light leading-[0.95]" style={{ color: c.tone.accent, textWrap: "balance" }}>
            {c.client}
          </h1>
          <p className="mt-8 font-serif text-[clamp(22px,3vw,36px)] font-light leading-[1.2]">“{c.quote}”</p>
          <p className="mt-6 font-serif text-[clamp(18px,2vw,24px)] font-light leading-snug opacity-90">{c.title}</p>
        </header>

        <section className="mt-16 grid gap-10 md:grid-cols-2">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] opacity-70">Structure</p>
            <p className="mt-3 font-sans text-[17px] leading-relaxed opacity-90">{c.structure}</p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] opacity-70">Narrative</p>
            <p className="mt-3 font-sans text-[17px] leading-relaxed opacity-90">{c.narrative}</p>
          </div>
        </section>

        <section className="mt-16">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] opacity-70">Highlights</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {c.highlights.map((h) => (
              <li key={h} className="border-t pt-3 font-sans text-[16px]" style={{ borderColor: `${c.tone.fg}33` }}>
                {h}
              </li>
            ))}
          </ul>
        </section>

        {c.images.length > 0 && (
          <section className="mt-16">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] opacity-70">Mood board</p>
            <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3">
              {c.images.map((src) => (
                <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-[6px]">
                  <Image src={src} alt="" fill sizes="(min-width: 768px) 33vw, 50vw" className="object-cover" />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Back returns to the concepts section; next is a placeholder until the next section is built. */}
        <div className="mt-16">
          <BackPrompt question="Back to the concepts section?" back="/#concepts" next="/contact" previous="/?case=tata-one-world#selected-work" />
        </div>

        <p className="mt-16 font-mono text-[11px] opacity-60">Draft copy, pending approval. Concept only, not executed.</p>
      </div>
    </main>
  );
}
