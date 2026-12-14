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
        <div className="relative mx-auto grid max-w-6xl items-start gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:gap-16">
          <Reveal className="md:sticky md:top-32">
            <div className="relative mx-auto mb-10 w-full max-w-md md:mx-0 md:mb-0">
              <style
                dangerouslySetInnerHTML={{
                  __html:
                    "@keyframes tail-wag { from { transform: rotate(-6deg); } to { transform: rotate(6deg); } } @keyframes pearl-shine { 0%, 100% { opacity: 0.15; transform: scale(0.6); } 50% { opacity: 0.9; transform: scale(1); } }",
                }}
              />
              {/* The setting: a warm light pool behind the family, a wine glow on the floor, and a soft contact shadow under them. */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                <div className="absolute left-1/2 top-[30%] h-[70%] w-[92%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(243,237,224,0.10),transparent_70%)]" />
                {/* A faint warm haze that thickens near the floor, like light on a stage. */}
                <div className="absolute bottom-[6%] left-1/2 h-[55%] w-[110%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(142,43,64,0.22),transparent_70%)] blur-xl" />
                <div className="absolute bottom-[4%] left-[6%] h-[22%] w-[88%] rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(142,43,64,0.35),transparent_70%)] blur-md" />
                <div className="absolute bottom-[14%] left-[18%] h-[7%] w-[64%] rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.95),transparent_70%)]" />
                {/* A faint reflection of the figures in the floor, cut off just below the floor line. */}
                <div className="absolute inset-x-0 bottom-0 top-[92.5%] overflow-hidden">
                  <img
                    src="/contact/caricature-solid.webp"
                    alt=""
                    aria-hidden="true"
                    className="absolute left-0 top-0 block w-full -scale-y-100 opacity-[0.16] blur-[1.5px] [mask-image:linear-gradient(to_bottom,rgba(0,0,0,0.9),transparent_70%)]"
                  />
                </div>
                <div className="absolute bottom-[12%] left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#8E2B40]/50 to-transparent" />
                {/* A soft shadow under the whole group, so they sit on the floor. */}
                <div className="absolute left-[12%] top-[84%] h-[14%] w-[78%] rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.75),transparent_70%)] blur-md" />
                {/* Contact shadows where each figure meets the floor. */}
                <div className="absolute left-[10%] top-[86.5%] h-[6%] w-[30%] rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.9),transparent_70%)]" />
                <div className="absolute left-[36%] top-[85%] h-[5%] w-[30%] rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.85),transparent_70%)]" />
                <div className="absolute left-[38%] top-[93%] h-[4.5%] w-[18%] rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.9),transparent_70%)]" />
                <div className="absolute left-[60%] top-[92%] h-[4.5%] w-[19%] rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.9),transparent_70%)]" />
              </div>
              <img
                src="/contact/caricature-solid.webp"
                alt="Ipshita Rajkumari with her three dogs, drawn as a caricature"
                width={1152}
                height={864}
                className="relative block h-auto w-full"
                style={{ WebkitMaskImage: "radial-gradient(ellipse 62% 62% at 50% 50%, #000 75%, transparent 100%)", maskImage: "radial-gradient(ellipse 62% 62% at 50% 50%, #000 75%, transparent 100%)" }}
              />
              {/* A small shine that moves along the pearl necklace on a loop. Decorative only. */}
              {[
                { left: "48.4%", top: "44.7%", delay: "0s" },
                { left: "49.3%", top: "44.7%", delay: "0.6s" },
                { left: "48.4%", top: "45.5%", delay: "1.2s" },
                { left: "50.2%", top: "46.4%", delay: "1.8s" },
                { left: "45.1%", top: "48.6%", delay: "2.4s" },
                { left: "50.6%", top: "48.1%", delay: "3s" },
                { left: "46.5%", top: "48.3%", delay: "3.6s" },
              ].map((p, idx) => (
                <span
                  key={idx}
                  aria-hidden="true"
                  className="pointer-events-none absolute w-[2%] rounded-full bg-[radial-gradient(circle,#FFFFFF_0%,rgba(255,255,255,0.5)_40%,transparent_70%)] motion-safe:animate-[pearl-shine_3s_ease-in-out_infinite]"
                  style={{ left: p.left, top: p.top, aspectRatio: "1", marginLeft: "-1%", marginTop: "-1%", animationDelay: p.delay }}
                />
              ))}
              {/* The two tails, cut out of the drawing so they can wag. Each rotates from its base. */}
              <img
                src="/contact/tail-left.png"
                alt=""
                aria-hidden="true"
                className="absolute motion-safe:animate-[tail-wag_1.6s_ease-in-out_infinite_alternate] mix-blend-screen"
                style={{ left: "1.5625%", top: "81.02%", width: "7.29%", aspectRatio: "84 / 46", transformOrigin: "92% 40%" }}
              />
              <img
                src="/contact/tail-right.png"
                alt=""
                aria-hidden="true"
                className="absolute motion-safe:animate-[tail-wag_1.6s_ease-in-out_infinite_alternate] mix-blend-screen"
                style={{ left: "78.65%", top: "84.72%", width: "7.12%", aspectRatio: "82 / 40", transformOrigin: "8% 40%" }}
              />
            </div>
          </Reveal>
          <div className="relative max-w-2xl">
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
        </div>
      </Section>
    </div>
  );
}
