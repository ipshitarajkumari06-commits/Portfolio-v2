"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

// Where "Yes" goes: the blue pill page.
const BLUE_PAGE = "/blue-pill";
// Where "Take me to contact" goes: the contact page.
const CONTACT_PAGE = "/contact";

// The closing question at the end of the home page. Same orb, bubbles and reply timing as the BackPrompt on the case pages.
export default function BluePrompt() {
  const router = useRouter();
  const [sent, setSent] = useState<string | null>(null);
  const [reply, setReply] = useState("");

  function answer(target: string, text: string, label: string) {
    setSent(label);
    setReply(text);
    window.setTimeout(() => router.push(target), 2600);
  }

  const open = sent === null;

  return (
    <section className="relative mx-auto mb-16 mt-24 flex max-w-2xl flex-col gap-4 px-6 md:mb-24 md:mt-32 sm:px-0">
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
          <p className="font-sans text-lg font-light leading-relaxed text-fg/90">Blue pill now?</p>
        </div>
      </div>

      {/* Tappable replies */}
      {open ? (
        <div className="flex flex-wrap gap-3 pl-20">
          <button
            type="button"
            onClick={() => answer(BLUE_PAGE, "yes", "Giving you the blue pill.")}
            className="rounded-full bg-[#8E2B40] px-6 py-3 font-sans text-[15px] text-fg transition-opacity hover:opacity-85"
          >
            Yes
          </button>
          <button
            type="button"
            onClick={() => answer(CONTACT_PAGE, "take me to the contact page", "Taking you to the contact page.")}
            className="rounded-full border border-current px-6 py-3 font-sans text-[15px] text-current opacity-80 transition-opacity hover:opacity-100"
          >
            Take me to contact
          </button>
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
    </section>
  );
}
