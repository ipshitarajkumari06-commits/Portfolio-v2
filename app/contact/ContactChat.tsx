"use client";

import { useEffect, useState, type FormEvent } from "react";

// Sends the conversation to a form service (Formspree-compatible) that forwards it to the owner's email.
// NEXT_PUBLIC_FORM_ENDPOINT holds that endpoint, for example https://formspree.io/f/xxxxxxx
// Falls back to the portfolio form, so the chat works even when the host has no env variable set.
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "https://formspree.io/f/xbgyydal";

type Step = "topic" | "name" | "email" | "message" | "sending" | "sent" | "error";

const TOPICS = [
  { label: "A brief", detail: "A project with a clear goal" },
  { label: "A room to build", detail: "An event, space or experience" },
  { label: "Agency role", detail: "A role inside an agency" },
  { label: "Client-facing role", detail: "Working directly with brands" },
  { label: "Business opportunity", detail: "A partnership or commercial idea" },
  { label: "Consulting", detail: "Advice or a short engagement" },
];

const INPUT =
  "w-full rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 font-sans text-base font-light text-fg placeholder:text-fg/35 transition-colors focus:border-[#8E2B40] focus:outline-none";

const BUBBLE_IN = "motion-safe:animate-[chat-in_0.45s_ease-out_both]";

// The orb-and-bubble conversation used on the case pages and the home page.
export default function ContactChat() {
  const [step, setStep] = useState<Step>("topic");
  const [topic, setTopic] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);

  // After each answer the orb "types" briefly before the next question.
  function reply(next: Step) {
    setTyping(true);
    window.setTimeout(() => {
      setTyping(false);
      setStep(next);
    }, 700);
  }

  function pickTopic(t: string) {
    setTopic(t);
    reply("name");
  }

  function submitDraft(e: FormEvent) {
    e.preventDefault();
    const value = draft.trim();
    if (!value) return;
    setDraft("");
    if (step === "name") {
      setName(value);
      reply("email");
    } else if (step === "email") {
      setEmail(value);
      reply("message");
    } else if (step === "message") {
      setMessage(value);
      send(value);
    }
  }

  async function send(finalMessage: string) {
    if (!ENDPOINT) {
      setStep("error");
      return;
    }
    setStep("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({ topic, name, email, message: finalMessage }),
      });
      if (!res.ok) throw new Error("failed");
      setStep("sent");
    } catch {
      setStep("error");
    }
  }

  // Focus the next input as the question appears.
  useEffect(() => {
    if (!typing && (step === "name" || step === "email" || step === "message")) {
      document.getElementById("chat-input")?.focus();
    }
  }, [step, typing]);

  const question =
    step === "topic"
      ? "What brings you here?"
      : step === "name"
        ? "Who am I speaking with?"
        : step === "email"
          ? `Thanks, ${name}. Where should I reply?`
          : step === "message"
            ? "Tell me more about it."
            : step === "sending"
              ? "Sending."
              : step === "sent"
                ? "Received. I'll be in touch by email."
                : "That didn't send. Please try again in a moment.";

  const orbActive = typing || step === "sending";

  return (
    <div className="flex max-w-xl flex-col gap-5">
      <style
        dangerouslySetInnerHTML={{
          __html:
            "@keyframes orb-blink { 0%, 90%, 100% { transform: scaleY(1); } 94% { transform: scaleY(0.1); } } @keyframes orb-breathe { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } } @keyframes orb-look { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-3px); } 75% { transform: translateX(3px); } } @keyframes orb-excite { 0%, 100% { transform: scale(1) translateY(0); } 30% { transform: scale(1.14) translateY(-5px); } 60% { transform: scale(1.06) translateY(0); } } @keyframes chat-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } } @keyframes dot-bounce { 0%, 80%, 100% { transform: translateY(0); opacity: 0.35; } 40% { transform: translateY(-4px); opacity: 1; } }",
        }}
      />

      <div className="flex items-end gap-4">
        <span
          aria-hidden="true"
          className={`relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#2a0e15,#000_72%)] shadow-[inset_0_0_16px_rgba(142,43,64,0.6),0_0_28px_rgba(107,30,46,0.45)] ring-1 ring-[#8E2B40]/60 ${
            orbActive ? "motion-safe:animate-[orb-excite_0.8s_ease-in-out_infinite]" : "motion-safe:animate-[orb-breathe_4s_ease-in-out_infinite]"
          }`}
        >
          <span className="relative flex h-6 w-10 items-center justify-center gap-2 rounded-[8px] bg-[linear-gradient(90deg,#6B1E2E,#8E2B40,#6B1E2E)] shadow-[0_0_16px_rgba(142,43,64,0.7)] motion-safe:animate-pulse">
            <span className="flex items-center gap-2 motion-safe:animate-[orb-look_6s_ease-in-out_infinite]">
              <span className="block h-2.5 w-1 rounded-full bg-[#F3EDE0] motion-safe:animate-[orb-blink_4s_ease-in-out_infinite]" />
              <span className="block h-2.5 w-1 rounded-full bg-[#F3EDE0] motion-safe:animate-[orb-blink_4s_ease-in-out_infinite]" />
            </span>
          </span>
        </span>
        <div className="max-w-[82%] rounded-2xl rounded-bl-sm border border-[#8E2B40] bg-[#141414] px-5 py-3" key={step}>
          {typing ? (
            <span className="flex h-7 items-center gap-1.5" aria-label="Typing">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="block h-2 w-2 rounded-full bg-fg/80 motion-safe:animate-[dot-bounce_1s_ease-in-out_infinite]"
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              ))}
            </span>
          ) : (
            <p className={`font-sans text-lg font-light leading-relaxed text-fg/90 ${BUBBLE_IN}`}>{question}</p>
          )}
        </div>
      </div>

      {step === "topic" && !typing ? (
        <div className="grid grid-cols-1 gap-3 pl-0 sm:grid-cols-2 sm:pl-[4.5rem]">
          {TOPICS.map((t, i) => (
            <button
              key={t.label}
              type="button"
              onClick={() => pickTopic(t.label)}
              style={{ animationDelay: `${i * 70}ms` }}
              className={`flex flex-col gap-1 rounded-2xl border border-white/15 bg-white/[0.03] px-5 py-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8E2B40] hover:bg-[#8E2B40]/25 active:scale-95 motion-safe:animate-[chat-in_0.45s_ease-out_both] ${topic === t.label ? "border-[#8E2B40] bg-[#8E2B40]" : ""}`}
            >
              <span className="font-sans text-[15px] font-light text-fg">{t.label}</span>
              <span className="font-sans text-[13px] font-light text-fg/55">{t.detail}</span>
            </button>
          ))}
        </div>
      ) : null}

      {topic && step !== "topic" ? (
        <div className={`max-w-[60%] self-end rounded-2xl rounded-br-sm bg-fg px-5 py-3 ${BUBBLE_IN}`}>
          <p className="font-sans text-lg font-light text-bg">{topic}</p>
        </div>
      ) : null}
      {name && step !== "name" && step !== "topic" ? (
        <div className={`max-w-[60%] self-end rounded-2xl rounded-br-sm bg-fg px-5 py-3 ${BUBBLE_IN}`}>
          <p className="font-sans text-lg font-light text-bg">{name}</p>
        </div>
      ) : null}
      {email && step !== "name" && step !== "email" && step !== "topic" ? (
        <div className={`max-w-[60%] self-end rounded-2xl rounded-br-sm bg-fg px-5 py-3 ${BUBBLE_IN}`}>
          <p className="font-sans text-lg font-light text-bg">{email}</p>
        </div>
      ) : null}
      {message && step !== "topic" && step !== "name" && step !== "email" ? (
        <div className={`max-w-[60%] self-end rounded-2xl rounded-br-sm bg-fg px-5 py-3 ${BUBBLE_IN}`}>
          <p className="font-sans text-lg font-light text-bg">{message}</p>
        </div>
      ) : null}

      {(step === "name" || step === "email" || step === "message") && !typing ? (
        <form onSubmit={submitDraft} className={`flex items-center gap-3 pl-[4.5rem] ${BUBBLE_IN}`}>
          {step === "message" ? (
            <textarea
              id="chat-input"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  e.currentTarget.form?.requestSubmit();
                }
              }}
              required
              rows={3}
              placeholder="Type your message (Enter to send)"
              className={`${INPUT} rounded-2xl`}
            />
          ) : (
            <input
              id="chat-input"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              required
              type={step === "email" ? "email" : "text"}
              autoComplete={step === "email" ? "email" : "name"}
              placeholder={step === "email" ? "you@company.com" : "Your name"}
              className={INPUT}
            />
          )}
          <button
            type="submit"
            aria-label="Send"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#8E2B40] text-fg shadow-[0_10px_30px_-10px_rgba(142,43,64,0.8)] transition-transform hover:-translate-y-0.5 hover:scale-105 active:scale-95"
          >
            →
          </button>
        </form>
      ) : null}

      {step === "sent" ? (
        <div className={`max-w-[60%] self-end rounded-2xl rounded-br-sm bg-fg px-5 py-3 ${BUBBLE_IN}`}>
          <p className="font-sans text-lg font-light text-bg">Thank you.</p>
        </div>
      ) : null}
    </div>
  );
}
