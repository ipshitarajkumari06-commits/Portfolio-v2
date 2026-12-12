"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

// Where "Yes" goes: the blue pill page. It is not built yet, so this route is a placeholder.
const BLUE_PAGE = "/blue-pill";

// The closing question at the end of the home page, in the same orb-and-reply style as the case study prompts (BackPrompt).
export default function BluePrompt() {
  const router = useRouter();
  const [answer, setAnswer] = useState<"yes" | "no" | null>(null);

  return (
    <section className="relative mx-auto mb-16 mt-24 flex max-w-2xl flex-col gap-4 px-6 md:mb-24 md:mt-32 sm:px-0">
      <style
        dangerouslySetInnerHTML={{
          __html:
            "@keyframes orb-blink { 0%, 90%, 100% { transform: scaleY(1); } 94% { transform: scaleY(0.1); } } @keyframes orb-breathe { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } } @keyframes orb-look { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-3px); } 75% { transform: translateX(3px); } } @keyframes orb-excite { 0%, 100% { transform: scale(1) translateY(0); } 30% { transform: scale(1.14) translateY(-5px); } 60% { transform: scale(1.06) translateY(0); } }",
        }}
      />

      <div className="relative flex items-end gap-4">
        <span
          aria-hidden="true"
          className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#2a0e15,#000_72%)] shadow-[inset_0_0_16px_rgba(142,43,64,0.6),0_0_28px_rgba(107,30,46,0.45)] ring-1 ring-[#8E2B40]/60 motion-safe:animate-[orb-breathe_4s_ease-in-out_infinite]"
        >
          <span className="relative flex h-7 w-11 items-center justify-center gap-2 rounded-[8px] bg-[linear-gradient(90deg,#6B1E2E,#8E2B40,#6B1E2E)] shadow-[0_0_16px_rgba(142,43,64,0.7)] motion-safe:animate-pulse">
            <span className="flex items-center gap-2 motion-safe:animate-[orb-look_6s_ease-in-out_infinite]">
              <span className="block h-3 w-1 rounded-full bg-[#F3EDE0] motion-safe:animate-[orb-blink_4s_ease-in-out_infinite]" />
              <span className="block h-3 w-1 rounded-full bg-[#F3EDE0] motion-safe:animate-[orb-blink_4s_ease-in-out_infinite]" />
            </span>
          </span>
        </span>
        <div className="max-w-[82%] rounded-2xl rounded-bl-sm border border-[#8E2B40] bg-[#141414] px-5 py-3">
          <p className="font-sans text-lg font-light leading-relaxed text-[#F3EDE0]/90">Blue pill now?</p>
        </div>
      </div>

      {answer === null ? (
        <div className="flex flex-wrap gap-3 pl-20">
          <button
            type="button"
            onClick={() => {
              setAnswer("yes");
              window.setTimeout(() => {
                router.push(BLUE_PAGE);
              }, 1200);
            }}
            className="rounded-full bg-[#8E2B40] px-6 py-3 font-sans text-[15px] text-[#F3EDE0] transition-opacity hover:opacity-85"
          >
            Yes
          </button>
          <button
            type="button"
            onClick={() => setAnswer("no")}
            className="rounded-full border border-current px-6 py-3 font-sans text-[15px] text-current opacity-80 transition-opacity hover:opacity-100"
          >
            No
          </button>
        </div>
      ) : null}

      {answer === "no" ? (
        <div className="max-w-[60%] self-end rounded-2xl rounded-br-sm bg-[#F3EDE0] px-5 py-3">
          <p className="font-sans text-lg font-light text-[#1A1A1A]">Thank you for exploring.</p>
        </div>
      ) : null}
      {answer === "yes" ? (
        <div className="max-w-[60%] self-end rounded-2xl rounded-br-sm bg-[#F3EDE0] px-5 py-3">
          <p className="font-sans text-lg font-light text-[#1A1A1A]">Yes.</p>
        </div>
      ) : null}
    </section>
  );
}
