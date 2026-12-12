import type { Metadata } from "next";
import Link from "next/link";
import BackPrompt from "@/components/collections/BackPrompt";

export const metadata: Metadata = {
  title: "Beyond experiential — Ipshita Rajkumari",
  description: "Beyond experiential: the blue pill.",
};

// The blue pill's own page. Content is still to come; this holds the layout and the way back.
export default function BluePillPage() {
  return (
    <main className="min-h-screen bg-[#F3EDE0] px-6 pb-24 pt-32 text-[#1A1A1A] sm:px-12">
      <div className="mx-auto max-w-3xl">
        <p className="font-mono text-[13px] uppercase tracking-[0.12em] text-[#1A1A1A]/70">Blue pill</p>
        <h1 className="mt-4 font-serif text-[clamp(2.75rem,7vw,6rem)] font-light leading-[1]">Beyond experiential</h1>
        <p className="mt-10 font-sans text-lg font-light leading-relaxed text-[#1A1A1A]/80">This section is being written.</p>
        <Link href="/" className="mt-10 inline-block font-sans text-[15px] uppercase tracking-[0.12em] underline underline-offset-4">
          Back to the home page
        </Link>
      </div>
      <BackPrompt question="Back to the home page, or on to the selected work?" back="/" next="/#selected-work" />
    </main>
  );
}
