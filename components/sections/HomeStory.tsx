"use client";

import { useLayoutEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import SequenceHome from "@/components/sections/SequenceHome";
import ScrollRings from "@/components/sections/ScrollRings";
import Brands from "@/components/sections/Brands";
import BluePrompt from "@/components/sections/BluePrompt";
import { hero } from "@/lib/content";

const ease = [0.22, 1, 0.36, 1] as const;

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

export default function HomeStory() {
  // Before the first paint, hide the hero when arriving from a case page's "take me back",
  // so the reader lands on the selected-work cards rather than passing the orb above them.
  useLayoutEffect(() => {
    const landing = window.location.hash === "#selected-work" && new URLSearchParams(window.location.search).has("case");
    if (!landing) return;
    document.documentElement.dataset.land = "work";
    return () => {
      delete document.documentElement.dataset.land;
    };
  }, []);
  return (
    <>
      <div id="home-hero">
        <SequenceHome />
      </div>
      <ScrollRings />
      <Brands />
      <BluePrompt />


    </>
  );
}
