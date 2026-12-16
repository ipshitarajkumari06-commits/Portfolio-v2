"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";

const NEXT = "/#concepts";

// A chat at the end of a case study or a concept note. The page asks whether to go back,
// or on to the next section. The reader taps a reply. Concept notes pass their own question and targets.
export default function BackPrompt({
  question = "Back to the selected work section?",
  back,
  next = NEXT,
  previous,
  blue,
  redPill = false,
}: {
  question?: string;
  back?: string;
  next?: string;
  // An optional third reply that goes to an earlier section, such as the selected work.
  previous?: string;
  // An optional reply that goes to the blue pill page.
  blue?: string;
  // The red pill variant: Yes lets the reader choose between the selected work and the concept section; No goes to the contact page.
  redPill?: boolean;
} = {}) {
  const router = useRouter();
  const pathname = usePathname();
  // Back returns to the drum on this case's card: the glide ends there (see ScrollRings).
  const slug = pathname.match(/^\/explorations\/([^/]+)/)?.[1];
  const BACK = back ?? (slug ? `/?case=${slug}#selected-work` : "/#selected-work");
  const [sent, setSent] = useState<string | null>(null);
  const [reply, setReply] = useState("");
  const [step, setStep] = useState<"ask" | "choose">("ask");

  function answer(target: string, text: string, label: string) {
    setSent(label);
    setReply(text);
    window.setTimeout(() => {
      // The site scrolls smoothly, so the router's scroll-to-top would animate up from the bottom of this page,
      // then the landing on the destination would snap back down: the jump on case exit. Make the scroll instant
      // for the length of the navigation, then hand smooth scrolling back.
      const root = document.documentElement;
      root.style.scrollBehavior = "auto";
      window.setTimeout(() => {
        root.style.scrollBehavior = "";
      }, 2500);
      router.push(target);
    }, 2600);
  }

  const open = sent === null;

  return (
    <div className={`relative mx-auto mb-12 flex max-w-2xl flex-col gap-4 md:mb-16 ${redPill ? "" : "mt-24 md:mt-32"}`}>
      <style
        dangerouslySetInnerHTML={{
          __html:
            "@keyframes orb-blink { 0%, 90%, 100% { transform: scaleY(1); } 94% { transform: scaleY(0.1); } } @keyframes orb-breathe { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } } @keyframes orb-look { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-3px); } 75% { transform: translateX(3px); } } @keyframes orb-excite { 0%, 100% { transform: scale(1) translateY(0); } 30% { transform: scale(1.14) translateY(-5px); } 60% { transform: scale(1.06) translateY(0); } }",
        }}
      />

      {/* The page's message, beside a wine-and-cream orb with eyes */}
      <div className="relative flex items-end gap-4">
        <span
          aria-hidden="true"
          className={`relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#2a0e15,#000_72%)] shadow-[inset_0_0_16px_rgba(142,43,64,0.6),0_0_28px_rgba(107,30,46,0.45)] ring-1 ring-[#8E2B40]/60 ${
            sent ? "motion-safe:animate-[orb-excite_0.8s_ease-in-out_infinite]" : "motion-safe:animate-[orb-breathe_4s_ease-in-out_infinite]"
          }`}
        >
          <span className="relative flex h-7 w-11 items-center justify-center gap-2 rounded-[8px] bg-[linear-gradient(90deg,#6B1E2E,#8E2B40,#6B1E2E)] shadow-[0_0_16px_rgba(142,43,64,0.7)] motion-safe:animate-pulse">
            <span className="flex items-center gap-2 motion-safe:animate-[orb-look_6s_ease-in-out_infinite]">
              <span className="block h-3 w-1 rounded-full bg-[#F3EDE0] motion-safe:animate-[orb-blink_4s_ease-in-out_infinite]" />
              <span className="block h-3 w-1 rounded-full bg-[#F3EDE0] motion-safe:animate-[orb-blink_4s_ease-in-out_infinite]" />
            </span>
          </span>
        </span>
        <div className="max-w-[82%] rounded-2xl rounded-bl-sm border border-[#8E2B40] bg-[#141414] px-5 py-3">
          <p className="font-sans text-lg font-light leading-relaxed text-fg/90">{question}</p>
        </div>
      </div>

      {/* Tappable replies */}
      {redPill && open ? (
        <div className="flex flex-wrap gap-3 pl-20">
          {step === "ask" ? (
            <>
              <button
                type="button"
                onClick={() => {
                  setReply("yes");
                  setStep("choose");
                }}
                className="rounded-full bg-[#8E2B40] px-6 py-3 font-sans text-[15px] text-fg transition-opacity hover:opacity-85"
              >
                Yes
              </button>
              <button
                type="button"
                onClick={() => answer("/contact", "take me to the contact page", "Taking you to the contact page.")}
                className="rounded-full border border-current px-6 py-3 font-sans text-[15px] text-current opacity-80 transition-opacity hover:opacity-100"
              >
                Take me to contact
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => answer(BACK, "the selected work", "Taking you to the selected work.")}
                className="rounded-full bg-[#8E2B40] px-6 py-3 font-sans text-[15px] text-fg transition-opacity hover:opacity-85"
              >
                Selected work
              </button>
              <button
                type="button"
                onClick={() => answer(next, "the concept section", "Taking you to the concept section.")}
                className="rounded-full border border-current px-6 py-3 font-sans text-[15px] text-current opacity-80 transition-opacity hover:opacity-100"
              >
                Concept section
              </button>
            </>
          )}
        </div>
      ) : !redPill && open ? (
        <div className="flex flex-wrap gap-3 pl-20">
          <button
            type="button"
            onClick={() => answer(BACK, "yes", "Taking you back.")}
            className="rounded-full bg-[#8E2B40] px-6 py-3 font-sans text-[15px] text-fg transition-opacity hover:opacity-85"
          >
            Yes, take me back
          </button>
          <button
            type="button"
            onClick={() => answer(next, "take me to the next section", "Taking you to the next section.")}
            className="rounded-full border border-current px-6 py-3 font-sans text-[15px] text-current opacity-80 transition-opacity hover:opacity-100"
          >
            Take me to the next section
          </button>
          {previous ? (
            <button
              type="button"
              onClick={() => answer(previous, "take me to the selected work", "Taking you to the selected work.")}
              className="rounded-full border border-current px-6 py-3 font-sans text-[15px] text-current opacity-80 transition-opacity hover:opacity-100"
            >
              Take me to the selected work
            </button>
          ) : null}
          {blue ? (
            <button
              type="button"
              onClick={() => answer(blue, "give me the blue pill", "Giving you the blue pill.")}
              className="rounded-full border border-current px-6 py-3 font-sans text-[15px] text-current opacity-80 transition-opacity hover:opacity-100"
            >
              Give me the blue pill
            </button>
          ) : null}
        </div>
      ) : null}

      {/* The reader's reply */}
      {sent ? (
        <>
          <div className="max-w-[60%] self-end rounded-2xl rounded-br-sm bg-fg px-5 py-3">
            <p className="font-sans text-lg font-light text-bg">{reply}</p>
          </div>
          <div className="max-w-[82%] self-start rounded-2xl rounded-bl-sm border border-[#8E2B40] bg-[#141414] px-5 py-3">
            <p className="font-sans text-lg font-light text-fg/90">{sent}</p>
          </div>
        </>
      ) : null}
    </div>
  );
}
