import type { Metadata } from "next";
import Section from "@/components/layout/Section";
import Reveal from "@/components/motion/Reveal";
import Display from "@/components/typography/Display";
import Link from "next/link";
import ContactChat from "./ContactChat";
import { contact } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact — Ipshita Rajkumari",
  description: contact.line,
};

export default function ContactPage() {
  return (
    <div className="relative overflow-hidden pt-24 sm:pt-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-48 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(142,43,64,0.3),transparent_65%)] blur-2xl"
      />
      <Section>
        <div className="relative mx-auto max-w-2xl">
          <Reveal>
            <img
              src="/contact/caricature.webp"
              alt="Ipshita Rajkumari with her three dogs, drawn as a caricature"
              width={1152}
              height={864}
              className="mx-auto mb-10 h-auto w-full max-w-md mix-blend-screen md:mx-0 md:mb-12"
            />
          </Reveal>
          <Reveal>
            <Display as="h1" size="sm">
              {contact.line}
            </Display>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-6 font-sans text-lg font-light leading-relaxed text-fg/80 md:text-xl">
              {contact.sub}
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="mt-10">
              <ContactChat />
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <a
              href={`mailto:${contact.email}`}
              className="mt-6 inline-block font-sans text-sm font-light text-fg/50 underline decoration-line underline-offset-4 transition-colors hover:text-fg/80"
            >
              Or email me directly
            </a>
          </Reveal>
          <Reveal delay={0.24}>
            <p className="mt-12 font-sans text-base font-light text-fg/70">
              Or see the work first:{" "}
              <Link href="/#selected-work" className="underline decoration-line underline-offset-4 hover:text-accent">
                Selected work
              </Link>
              {" · "}
              <Link href="/blue-pill" className="underline decoration-line underline-offset-4 hover:text-accent">
                Blue pill
              </Link>
            </p>
          </Reveal>
        </div>
      </Section>
    </div>
  );
}
