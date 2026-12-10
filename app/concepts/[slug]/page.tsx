import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { concepts } from "@/lib/collections/concepts";
import BackPrompt from "@/components/collections/BackPrompt";
import ZoomPicture from "@/components/collections/ZoomPicture";

// Concept notes. Each one is reached by clicking the concept panel on the homepage.
// Copy is DRAFT until the author approves it.

// The "scrapbook" layout: notebook paper, taped cards, polaroids and sticky notes. Used only where a concept sets style: "scrapbook".
const SCRAP_CSS = `
.scrap-lines {
  background-color: #F4C6D6;
  background-image:
    linear-gradient(to right, transparent 0 46px, rgba(224, 85, 122, 0.55) 46px 48px, transparent 48px),
    repeating-linear-gradient(to bottom, transparent 0 31px, rgba(70, 110, 190, 0.2) 31px 32px);
  overflow-x: clip;
}
.scrap-paper {
  position: relative;
  background: #FFFBF2;
  box-shadow: 0 12px 24px rgba(110, 20, 70, 0.18);
  padding: 28px;
}
.scrap-paper::before {
  content: "";
  position: absolute;
  top: -12px;
  left: 50%;
  width: 120px;
  height: 26px;
  transform: translateX(-50%) rotate(-3deg);
  background: rgba(255, 242, 122, 0.9);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
}
.scrap-polaroid {
  background: #FFFBF2;
  padding: 10px 10px 34px;
  box-shadow: 0 10px 20px rgba(110, 20, 70, 0.2);
  position: relative;
}
.scrap-polaroid::before {
  content: "";
  position: absolute;
  top: -10px;
  left: 50%;
  width: 70px;
  height: 20px;
  transform: translateX(-50%) rotate(4deg);
  background: rgba(255, 255, 255, 0.7);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
}
.scrap-sticky {
  background: #FFE97A;
  padding: 18px 20px;
  box-shadow: 0 10px 18px rgba(90, 60, 0, 0.18);
  color: #1F1F1C;
}
.scrap-tape {
  display: inline-block;
  background: rgba(255, 242, 122, 0.92);
  padding: 4px 14px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
  color: #1F1F1C;
}
.scrap-underline {
  background-image: linear-gradient(to right, #B0306A, #B0306A);
  background-size: 100% 3px;
  background-repeat: no-repeat;
  background-position: 0 92%;
}
`;

// The Coca-Cola layout: the brand red as the rule and tag colour, on the brand's cream ground. Used only where a concept sets style: "cocacola".
const TEA_CSS = `
.tea-page {
  background-image: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.85  0 0 0 0 0.75  0 0 0 0 0.45  0 0 0 0.09 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>"), linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.3) 100%), radial-gradient(circle at 88% 4%, rgba(216, 183, 101, 0.2), transparent 42%) !important;
  overflow-x: clip;
}
.tea-page::before {
  content: "";
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  background-image: url("/images/concepts/tea/tea-glass.jpg");
  background-size: cover;
  background-position: center;
  mix-blend-mode: soft-light;
  opacity: 0.45;
}
.tea-page header {
  padding-top: 40px;
}
.tea-page h1 {
  color: #D8B765 !important;
  font-size: clamp(64px, 11vw, 150px);
  letter-spacing: -0.02em;
  line-height: 0.92;
}
.tea-page header p.mt-8 {
  font-style: italic;
  max-width: 28ch;
  border-left: 2px solid #D8B765;
  padding-left: 20px;
}
.tea-page header p.mt-6 {
  opacity: 0.85;
}
.tea-page section {
  background: rgba(38, 58, 37, 0.92);
  border: 1px solid rgba(216, 183, 101, 0.22);
  border-radius: 24px;
  padding: 36px 40px;
  margin-top: 28px !important;
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.18);
  background-image: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.85  0 0 0 0 0.75  0 0 0 0 0.45  0 0 0 0.09 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
  background-color: rgba(38, 58, 37, 0.92);
}
.tea-page p.font-mono {
  display: inline-block;
  color: #2F4A2E;
  background: #D8B765;
  opacity: 1;
  letter-spacing: 0.16em;
  padding: 6px 14px;
  border-radius: 999px;
  margin-top: 0;
}
.tea-page section > div {
  display: grid;
  grid-template-columns: minmax(150px, 200px) 1fr;
  gap: 24px;
  align-items: start;
  padding: 18px 0;
  border-top: 1px solid rgba(216, 183, 101, 0.2);
}
.tea-page section > div:first-child {
  border-top: 0;
}
.tea-page section > div > p.font-mono {
  justify-self: start;
}
.tea-page section p.font-sans {
  line-height: 1.8;
}
.tea-page section:has(ul.mt-4) {
  background: none;
  border: 0;
  box-shadow: none;
  padding: 0;
}
.tea-page ul.mt-4 {
  counter-reset: hl;
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
}
.tea-page ul.mt-4 li {
  counter-increment: hl;
  list-style: none;
  background: rgba(20, 34, 20, 0.22) !important;
  border: 0 !important;
  border-top: 2px solid #D8B765 !important;
  border-radius: 4px;
  padding: 24px 22px 26px;
  margin: 0;
  color: #F5EEDC;
  display: flex;
  flex-direction: column;
  min-height: 170px;
}
.tea-page ul.mt-4 li::before {
  content: counter(hl, decimal-leading-zero);
  position: static;
  display: flex;
  align-items: center;
  justify-content: center;
  width: auto;
  height: auto;
  border-radius: 0;
  background: none;
  color: #D8B765;
  font-family: serif;
  font-size: 44px;
  font-weight: 300;
  line-height: 1;
  margin-bottom: 18px;
  transform: none;
}
.tea-page section p.mt-4.font-serif {
  color: #D8B765 !important;
}
.tea-page ul.mt-5 li {
  border-top-color: rgba(216, 183, 101, 0.3) !important;
  padding-left: 22px;
}
.tea-page li {
  position: relative;
}
.tea-page ul.mt-5 li::before {
  content: "";
  position: absolute;
  left: 0;
  top: 1.1em;
  width: 8px;
  height: 8px;
  background: #D8B765;
  transform: rotate(45deg);
}
.tea-page p.whitespace-pre-line {
  border-left: 2px solid rgba(216, 183, 101, 0.5);
  padding-left: 24px;
  line-height: 1.95;
  opacity: 1 !important;
}
.tea-page p.whitespace-pre-line::first-letter {
  color: #D8B765;
  font-family: serif;
  font-size: 2.6em;
  float: left;
  line-height: 0.9;
  padding: 6px 10px 0 0;
}
.tea-page section img {
  border: 0;
  border-radius: 14px;
}
@media (max-width: 640px) {
  .tea-page section { padding: 26px 22px; }
  .tea-page header { padding: 90px 24px 80px; }
  .tea-page h1 { font-size: 60px; }
  .tea-page section > div { grid-template-columns: 1fr; gap: 10px; }
}
`;

const HSBC_CSS = `
.hsbc-page {
  overflow-x: clip;
  font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
  background-image: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='90.00' height='103.92' viewBox='0 0 90.00 103.92'><polygon points='25.98,-15.00 25.98,15.00 0.00,30.00 -25.98,15.00 -25.98,-15.00 -0.00,-30.00' fill='none' stroke='%23DB0011' stroke-opacity='0.09' stroke-width='1.2'/><polygon points='25.98,36.96 25.98,66.96 0.00,81.96 -25.98,66.96 -25.98,36.96 -0.00,21.96' fill='none' stroke='%23DB0011' stroke-opacity='0.09' stroke-width='1.2'/><polygon points='25.98,88.92 25.98,118.92 0.00,133.92 -25.98,118.92 -25.98,88.92 -0.00,73.92' fill='none' stroke='%23DB0011' stroke-opacity='0.09' stroke-width='1.2'/><polygon points='115.98,-15.00 115.98,15.00 90.00,30.00 64.02,15.00 64.02,-15.00 90.00,-30.00' fill='none' stroke='%23DB0011' stroke-opacity='0.09' stroke-width='1.2'/><polygon points='115.98,36.96 115.98,66.96 90.00,81.96 64.02,66.96 64.02,36.96 90.00,21.96' fill='none' stroke='%23DB0011' stroke-opacity='0.09' stroke-width='1.2'/><polygon points='115.98,88.92 115.98,118.92 90.00,133.92 64.02,118.92 64.02,88.92 90.00,73.92' fill='none' stroke='%23DB0011' stroke-opacity='0.09' stroke-width='1.2'/><polygon points='70.98,10.98 70.98,40.98 45.00,55.98 19.02,40.98 19.02,10.98 45.00,-4.02' fill='none' stroke='%23DB0011' stroke-opacity='0.09' stroke-width='1.2'/><polygon points='70.98,62.94 70.98,92.94 45.00,107.94 19.02,92.94 19.02,62.94 45.00,47.94' fill='none' stroke='%23DB0011' stroke-opacity='0.09' stroke-width='1.2'/></svg>") !important;
  background-size: 90px 103.92px;
  animation: hsbc-drift 26.67s linear infinite;
}
@keyframes hsbc-drift {
  from { background-position: 0 0; }
  to { background-position: 90px 103.92px; }
}
@media (prefers-reduced-motion: reduce) {
  .hsbc-page { animation: none; }
}
.hsbc-page section p[class*="font-serif"] {
  font-family: inherit !important;
  font-weight: 700;
  color: #1A1A1A !important;
}
.hsbc-page p,
.hsbc-page li {
  text-align: left !important;
  font-family: inherit !important;
}
.hsbc-page header {
  position: relative;
  width: 100vw;
  max-width: none;
  margin-left: calc(50% - 50vw);
  margin-top: 0 !important;
  padding: 120px max(24px, calc(50vw - 416px)) 104px;
  background-color: #DB0011;
  background-image: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='104' viewBox='0 0 160 140'><path d='M80 4 L154 46 L154 94 L80 136 L6 94 L6 46 Z' fill='none' stroke='%23FFFFFF' stroke-opacity='0.14' stroke-width='2'/></svg>");
  background-size: 120px 104px;
  color: #FFFFFF;
}
.hsbc-page .hsbc-wordmark {
  display: block;
  width: clamp(220px, 34vw, 420px);
  height: auto;
  filter: brightness(0) invert(1);
}
.hsbc-page header h1 {
  color: #FFFFFF !important;
  font-family: inherit !important;
  font-size: clamp(64px, 11vw, 136px);
  font-weight: 800;
  line-height: 0.9;
  letter-spacing: -0.03em;
}
.hsbc-page header p {
  color: #FFFFFF !important;
}
.hsbc-page header p:nth-of-type(1) {
  font-size: clamp(22px, 2.6vw, 32px);
  font-weight: 600;
  margin-top: 32px;
}
.hsbc-page header p:nth-of-type(2) {
  font-size: 18px;
  margin-top: 12px;
}
.hsbc-page header p,
.hsbc-page header p[class*="font-serif"] {
  color: #FFFFFF !important;
}
.hsbc-page header p[class*="font-serif"] {
  font-family: inherit !important;
  font-weight: 500 !important;
  opacity: 1 !important;
}
.hsbc-page header .coke-tag {
  display: inline-block;
  background: #FFFFFF;
  color: #DB0011;
  padding: 6px 12px;
  border-radius: 2px;
  font-weight: 700;
  margin-bottom: 16px;
}
.hsbc-page section {
  position: relative;
  background: transparent;
  border: none;
  border-top: 1px solid #D9D6D2;
  border-radius: 0;
  box-shadow: none;
  padding: 36px 0 36px 220px;
  color: #1A1A1A;
}
.hsbc-page section.grid {
  display: block;
  padding: 0;
  border: none;
}
.hsbc-page section.grid > div {
  position: relative;
  border-top: 1px solid #D9D6D2;
  padding: 36px 0 36px 220px;
}
.hsbc-page section > p:first-child,
.hsbc-page section.grid > div > p:first-child {
  position: absolute;
  left: 0;
  top: 36px;
  width: 190px;
  color: #DB0011;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}
.hsbc-page section p {
  font-size: 17px;
  line-height: 1.7;
}
.hsbc-page li {
  border-top-color: #D9D6D2 !important;
}
.hsbc-page li::before {
  content: "";
  display: inline-block;
  width: 9px;
  height: 9px;
  background: #DB0011;
  margin-right: 12px;
  vertical-align: middle;
  clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%);
}
@media (max-width: 640px) {
  .hsbc-page header {
    padding: 80px 24px 72px;
    background-size: 90px 78px;
  }
  .hsbc-page section,
  .hsbc-page section.grid > div {
    padding: 28px 0;
  }
  .hsbc-page section > p:first-child,
  .hsbc-page section.grid > div > p:first-child {
    position: static;
    width: auto;
    margin-bottom: 12px;
  }
}
`;

const COKE_CSS = `
.coke-page::before {
  content: "";
  display: block;
  height: 8px;
  background: #E8001C;
}
.coke-page section {
  background: #FFFFFF;
  border-radius: 14px;
  border-top: 6px solid #E8001C;
  box-shadow: 0 10px 30px rgba(232, 0, 28, 0.08);
  padding: 28px;
}
.coke-page h1,
.coke-page h2 {
  color: #E8001C !important;
}
.coke-tag {
  display: inline-block;
  background: #E8001C;
  color: #FFFFFF;
  padding: 6px 14px;
  border-radius: 999px;
}
.coke-page li {
  border-top-color: #E8001C !important;
  font-weight: 500;
}
.coke-page [class*="aspect-"] {
  background: #FFFFFF;
  border-radius: 10px;
}
.coke-page header {
  background: #E8001C;
  color: #FFFFFF;
  border-radius: 18px;
  padding: 48px 36px;
}
.coke-page header h1,
.coke-page header p {
  color: #FFFFFF !important;
}
.coke-page header .coke-tag {
  background: #FFFFFF;
  color: #E8001C;
}
.coke-page section > p:first-child {
  color: #E8001C;
  font-weight: 600;
}
.coke-page li::before {
  content: "";
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: #E8001C;
  margin-right: 10px;
  vertical-align: middle;
}
.coke-page {
  background-color: #000 !important;
  color: #FFFFFF !important;
}
.coke-page section {
  color: #1A1A1A;
}
.coke-page {
  position: relative;
  overflow-x: hidden;
}
.coke-page::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  background-image:
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180' viewBox='0 0 180 180'%3E%3Cdefs%3E%3CradialGradient id=%22g0%22 cx=%2238%25%22 cy=%2232%25%22 r=%2272%25%22%3E%3Cstop offset=%220%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.02%22/%3E%3Cstop offset=%2262%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.06%22/%3E%3Cstop offset=%2288%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.50%22/%3E%3Cstop offset=%22100%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.19%22/%3E%3C/radialGradient%3E%3CradialGradient id=%22g1%22 cx=%2238%25%22 cy=%2232%25%22 r=%2272%25%22%3E%3Cstop offset=%220%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.02%22/%3E%3Cstop offset=%2262%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.06%22/%3E%3Cstop offset=%2288%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.50%22/%3E%3Cstop offset=%22100%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.19%22/%3E%3C/radialGradient%3E%3CradialGradient id=%22g2%22 cx=%2238%25%22 cy=%2232%25%22 r=%2272%25%22%3E%3Cstop offset=%220%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.02%22/%3E%3Cstop offset=%2262%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.06%22/%3E%3Cstop offset=%2288%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.50%22/%3E%3Cstop offset=%22100%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.19%22/%3E%3C/radialGradient%3E%3CradialGradient id=%22g3%22 cx=%2238%25%22 cy=%2232%25%22 r=%2272%25%22%3E%3Cstop offset=%220%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.02%22/%3E%3Cstop offset=%2262%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.06%22/%3E%3Cstop offset=%2288%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.50%22/%3E%3Cstop offset=%22100%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.19%22/%3E%3C/radialGradient%3E%3CradialGradient id=%22g4%22 cx=%2238%25%22 cy=%2232%25%22 r=%2272%25%22%3E%3Cstop offset=%220%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.02%22/%3E%3Cstop offset=%2262%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.06%22/%3E%3Cstop offset=%2288%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.50%22/%3E%3Cstop offset=%22100%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.19%22/%3E%3C/radialGradient%3E%3C/defs%3E%3Ccircle cx=%2282.9%22 cy=%2299.0%22 r=%225.8%22 fill=%22url(%23g0)%22/%3E%3Cellipse cx=%2280.4%22 cy=%2296.3%22 rx=%221.8%22 ry=%221.0%22 transform=%22rotate(-35 80.4 96.3)%22 fill=%22%23fff%22 fill-opacity=%220.9%22/%3E%3Ccircle cx=%2285.2%22 cy=%22101.4%22 r=%221.0%22 fill=%22%23fff%22 fill-opacity=%220.5%22/%3E%3Ccircle cx=%2284.8%22 cy=%2291.2%22 r=%224.8%22 fill=%22url(%23g1)%22/%3E%3Cellipse cx=%2282.8%22 cy=%2289.0%22 rx=%221.5%22 ry=%220.8%22 transform=%22rotate(-35 82.8 89.0)%22 fill=%22%23fff%22 fill-opacity=%220.9%22/%3E%3Ccircle cx=%2286.8%22 cy=%2293.2%22 r=%221.0%22 fill=%22%23fff%22 fill-opacity=%220.5%22/%3E%3Ccircle cx=%2242.7%22 cy=%2291.8%22 r=%224.9%22 fill=%22url(%23g2)%22/%3E%3Cellipse cx=%2240.6%22 cy=%2289.5%22 rx=%221.6%22 ry=%220.8%22 transform=%22rotate(-35 40.6 89.5)%22 fill=%22%23fff%22 fill-opacity=%220.9%22/%3E%3Ccircle cx=%2244.7%22 cy=%2293.8%22 r=%221.0%22 fill=%22%23fff%22 fill-opacity=%220.5%22/%3E%3Ccircle cx=%22133.9%22 cy=%2229.1%22 r=%223.9%22 fill=%22url(%23g3)%22/%3E%3Cellipse cx=%22132.3%22 cy=%2227.3%22 rx=%221.3%22 ry=%220.7%22 transform=%22rotate(-35 132.3 27.3)%22 fill=%22%23fff%22 fill-opacity=%220.9%22/%3E%3Ccircle cx=%22135.5%22 cy=%2230.8%22 r=%221.0%22 fill=%22%23fff%22 fill-opacity=%220.5%22/%3E%3Ccircle cx=%2228.6%22 cy=%22136.4%22 r=%225.1%22 fill=%22url(%23g4)%22/%3E%3Cellipse cx=%2226.5%22 cy=%22134.1%22 rx=%221.6%22 ry=%220.9%22 transform=%22rotate(-35 26.5 134.1)%22 fill=%22%23fff%22 fill-opacity=%220.9%22/%3E%3Ccircle cx=%2230.6%22 cy=%22138.6%22 r=%221.0%22 fill=%22%23fff%22 fill-opacity=%220.5%22/%3E%3C/svg%3E"),
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='260' viewBox='0 0 260 260'%3E%3Cdefs%3E%3CradialGradient id=%22g0%22 cx=%2238%25%22 cy=%2232%25%22 r=%2272%25%22%3E%3Cstop offset=%220%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.02%22/%3E%3Cstop offset=%2262%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.06%22/%3E%3Cstop offset=%2288%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.54%22/%3E%3Cstop offset=%22100%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.21%22/%3E%3C/radialGradient%3E%3CradialGradient id=%22g1%22 cx=%2238%25%22 cy=%2232%25%22 r=%2272%25%22%3E%3Cstop offset=%220%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.02%22/%3E%3Cstop offset=%2262%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.06%22/%3E%3Cstop offset=%2288%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.54%22/%3E%3Cstop offset=%22100%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.21%22/%3E%3C/radialGradient%3E%3CradialGradient id=%22g2%22 cx=%2238%25%22 cy=%2232%25%22 r=%2272%25%22%3E%3Cstop offset=%220%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.02%22/%3E%3Cstop offset=%2262%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.06%22/%3E%3Cstop offset=%2288%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.54%22/%3E%3Cstop offset=%22100%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.21%22/%3E%3C/radialGradient%3E%3CradialGradient id=%22g3%22 cx=%2238%25%22 cy=%2232%25%22 r=%2272%25%22%3E%3Cstop offset=%220%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.02%22/%3E%3Cstop offset=%2262%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.06%22/%3E%3Cstop offset=%2288%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.54%22/%3E%3Cstop offset=%22100%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.21%22/%3E%3C/radialGradient%3E%3CradialGradient id=%22g4%22 cx=%2238%25%22 cy=%2232%25%22 r=%2272%25%22%3E%3Cstop offset=%220%25%22 stop-color=%22%23E8001C%22 stop-opacity=%220.02%22/%3E%3Cstop offset=%2262%25%22 stop-color=%22%23E8001C%22 stop-opacity=%220.06%22/%3E%3Cstop offset=%2288%25%22 stop-color=%22%23E8001C%22 stop-opacity=%220.45%22/%3E%3Cstop offset=%22100%25%22 stop-color=%22%23E8001C%22 stop-opacity=%220.17%22/%3E%3C/radialGradient%3E%3C/defs%3E%3Ccircle cx=%2229.2%22 cy=%22236.1%22 r=%2213.8%22 fill=%22url(%23g0)%22/%3E%3Cellipse cx=%2223.4%22 cy=%22229.7%22 rx=%224.4%22 ry=%222.3%22 transform=%22rotate(-35 23.4 229.7)%22 fill=%22%23fff%22 fill-opacity=%220.9%22/%3E%3Ccircle cx=%2234.7%22 cy=%22241.9%22 r=%221.0%22 fill=%22%23fff%22 fill-opacity=%220.5%22/%3E%3Ccircle cx=%22163.9%22 cy=%22155.4%22 r=%228.9%22 fill=%22url(%23g1)%22/%3E%3Cellipse cx=%22160.1%22 cy=%22151.3%22 rx=%222.9%22 ry=%221.5%22 transform=%22rotate(-35 160.1 151.3)%22 fill=%22%23fff%22 fill-opacity=%220.9%22/%3E%3Ccircle cx=%22167.4%22 cy=%22159.2%22 r=%221.0%22 fill=%22%23fff%22 fill-opacity=%220.5%22/%3E%3Ccircle cx=%2223.3%22 cy=%22136.2%22 r=%228.4%22 fill=%22url(%23g2)%22/%3E%3Cellipse cx=%2219.8%22 cy=%22132.4%22 rx=%222.7%22 ry=%221.4%22 transform=%22rotate(-35 19.8 132.4)%22 fill=%22%23fff%22 fill-opacity=%220.9%22/%3E%3Ccircle cx=%2226.6%22 cy=%22139.8%22 r=%221.0%22 fill=%22%23fff%22 fill-opacity=%220.5%22/%3E%3Ccircle cx=%2261.8%22 cy=%2273.2%22 r=%228.2%22 fill=%22url(%23g3)%22/%3E%3Cellipse cx=%2258.4%22 cy=%2269.5%22 rx=%222.6%22 ry=%221.4%22 transform=%22rotate(-35 58.4 69.5)%22 fill=%22%23fff%22 fill-opacity=%220.9%22/%3E%3Ccircle cx=%2265.1%22 cy=%2276.7%22 r=%221.0%22 fill=%22%23fff%22 fill-opacity=%220.5%22/%3E%3Ccircle cx=%22122.8%22 cy=%22118.1%22 r=%2211.0%22 fill=%22url(%23g4)%22/%3E%3Cellipse cx=%22118.2%22 cy=%22113.0%22 rx=%223.5%22 ry=%221.9%22 transform=%22rotate(-35 118.2 113.0)%22 fill=%22%23fff%22 fill-opacity=%220.9%22/%3E%3Ccircle cx=%22127.2%22 cy=%22122.7%22 r=%221.0%22 fill=%22%23fff%22 fill-opacity=%220.5%22/%3E%3C/svg%3E"),
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='420' height='420' viewBox='0 0 420 420'%3E%3Cdefs%3E%3CradialGradient id=%22g0%22 cx=%2238%25%22 cy=%2232%25%22 r=%2272%25%22%3E%3Cstop offset=%220%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.02%22/%3E%3Cstop offset=%2262%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.06%22/%3E%3Cstop offset=%2288%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.45%22/%3E%3Cstop offset=%22100%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.17%22/%3E%3C/radialGradient%3E%3CradialGradient id=%22g1%22 cx=%2238%25%22 cy=%2232%25%22 r=%2272%25%22%3E%3Cstop offset=%220%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.02%22/%3E%3Cstop offset=%2262%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.06%22/%3E%3Cstop offset=%2288%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.45%22/%3E%3Cstop offset=%22100%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.17%22/%3E%3C/radialGradient%3E%3CradialGradient id=%22g2%22 cx=%2238%25%22 cy=%2232%25%22 r=%2272%25%22%3E%3Cstop offset=%220%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.02%22/%3E%3Cstop offset=%2262%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.06%22/%3E%3Cstop offset=%2288%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.45%22/%3E%3Cstop offset=%22100%25%22 stop-color=%22%23FFFFFF%22 stop-opacity=%220.17%22/%3E%3C/radialGradient%3E%3C/defs%3E%3Ccircle cx=%22326.4%22 cy=%22216.5%22 r=%2229.7%22 fill=%22url(%23g0)%22/%3E%3Cellipse cx=%22314.0%22 cy=%22202.8%22 rx=%229.5%22 ry=%225.0%22 transform=%22rotate(-35 314.0 202.8)%22 fill=%22%23fff%22 fill-opacity=%220.9%22/%3E%3Ccircle cx=%22338.3%22 cy=%22229.0%22 r=%222.1%22 fill=%22%23fff%22 fill-opacity=%220.5%22/%3E%3Ccircle cx=%22209.9%22 cy=%22265.2%22 r=%2227.5%22 fill=%22url(%23g1)%22/%3E%3Cellipse cx=%22198.4%22 cy=%22252.6%22 rx=%228.8%22 ry=%224.7%22 transform=%22rotate(-35 198.4 252.6)%22 fill=%22%23fff%22 fill-opacity=%220.9%22/%3E%3Ccircle cx=%22220.9%22 cy=%22276.8%22 r=%221.9%22 fill=%22%23fff%22 fill-opacity=%220.5%22/%3E%3Ccircle cx=%22134.6%22 cy=%22379.2%22 r=%2233.9%22 fill=%22url(%23g2)%22/%3E%3Cellipse cx=%22120.3%22 cy=%22363.6%22 rx=%2210.9%22 ry=%225.8%22 transform=%22rotate(-35 120.3 363.6)%22 fill=%22%23fff%22 fill-opacity=%220.9%22/%3E%3Ccircle cx=%22148.2%22 cy=%22393.5%22 r=%222.4%22 fill=%22%23fff%22 fill-opacity=%220.5%22/%3E%3C/svg%3E");
  background-size: 180px 180px, 260px 260px, 420px 420px;
  animation: coke-fizz 14s linear infinite;
}
.coke-page > * {
  position: relative;
  z-index: 1;
}
@keyframes coke-fizz {
  from { background-position: 0 0, 0 0, 0 0; }
  to { background-position: 0 -900px, 0 -1040px, 0 -840px; }
}
@media (prefers-reduced-motion: reduce) {
  .coke-page::after { animation: none; }
}
`;

const POLAROID_TILTS = [-2, 1.5, -1, 2, -1.5, 1];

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

  const scrap = c.style === "scrapbook";
  const coke = c.style === "cocacola";
  const hsbc = c.style === "hsbc";
  const themed = coke || hsbc;
  const tea = c.slug === "tea";
  const label = "font-mono text-[11px] uppercase tracking-[0.14em] opacity-70";

  return (
    <main
      className={scrap ? "scrap-lines min-h-screen" : coke ? "coke-page min-h-screen" : hsbc ? "hsbc-page min-h-screen" : tea ? "tea-page min-h-screen" : "min-h-screen"}
      style={scrap ? { color: c.tone.fg } : { background: c.tone.bg, color: c.tone.fg }}
    >
      {scrap && <style dangerouslySetInnerHTML={{ __html: SCRAP_CSS }} />}
      {coke && <style dangerouslySetInnerHTML={{ __html: COKE_CSS }} />}
      {hsbc && <style dangerouslySetInnerHTML={{ __html: HSBC_CSS }} />}
      {tea && <style dangerouslySetInnerHTML={{ __html: TEA_CSS }} />}
      <div className="mx-auto w-full max-w-[1200px] px-6 pb-24 pt-28 sm:px-12">
        <header className={themed ? "mx-auto mt-16 w-full max-w-[52rem]" : "mt-16 max-w-[52rem]"}>
          {scrap ? (
            <span className="scrap-tape font-mono text-[11px] uppercase tracking-[0.14em]">{c.label}</span>
          ) : themed ? (
            <span className="coke-tag font-mono text-[11px] uppercase tracking-[0.14em]">{c.label}</span>
          ) : (
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] opacity-80">{c.label}</p>
          )}
          {hsbc && c.logo ? (
            <h1 className="mt-4">
              <img src={c.logo} alt={c.client} className="hsbc-wordmark" />
            </h1>
          ) : (
          <h1 className="mt-4 font-serif text-[clamp(44px,8vw,112px)] font-light leading-[0.95]" style={{ color: c.tone.accent, textWrap: "balance" }}>
            {c.client}
          </h1>
          )}
          <p className="mt-8 font-serif text-[clamp(22px,3vw,36px)] font-light leading-[1.2]">“{c.quote}”</p>
          <p className="mt-6 font-serif text-[clamp(18px,2vw,24px)] font-light leading-snug opacity-90">{c.title}</p>
        </header>

        <section className={themed ? "mx-auto mt-16 grid w-full max-w-[52rem] gap-10 md:grid-cols-2" : "mt-16 grid gap-10 md:grid-cols-2"}>
          <div className={scrap ? "scrap-paper" : ""} style={scrap ? { color: "#1F1F1C", transform: "rotate(-0.6deg)" } : undefined}>
            <p className={label}>Structure</p>
            <p className="mt-3 text-justify font-sans text-[17px] leading-relaxed opacity-90">{c.structure}</p>
          </div>
          <div className={scrap ? "scrap-paper" : ""} style={scrap ? { color: "#1F1F1C", transform: "rotate(0.8deg)" } : undefined}>
            <p className={label}>Narrative</p>
            <p className="mt-3 text-justify font-sans text-[17px] leading-relaxed opacity-90">{c.narrative}</p>
          </div>
        </section>

        <section className={themed ? "mx-auto mt-16 w-full max-w-[52rem]" : "mt-16"}>
          <p className={label}>Highlights</p>
          {scrap ? (
            <ul className="mt-4 grid gap-6 sm:grid-cols-2">
              {c.highlights.map((h, i) => (
                <li key={h} className="scrap-sticky text-justify font-sans text-[16px]" style={{ transform: `rotate(${i % 2 ? 1.2 : -1.2}deg)` }}>
                  {h}
                </li>
              ))}
            </ul>
          ) : (
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {c.highlights.map((h) => (
                <li key={h} className="border-t pt-3 text-justify font-sans text-[16px]" style={{ borderColor: `${c.tone.fg}33` }}>
                  {h}
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* The theme names, why they were chosen, and where they carry through the experience. */}
        {c.theme && (
          <section className={scrap ? "scrap-paper mt-16 max-w-[52rem]" : themed ? "mx-auto mt-16 w-full max-w-[52rem]" : "mt-16 max-w-[52rem]"} style={scrap ? { color: "#1F1F1C", transform: "rotate(-0.4deg)" } : undefined}>
            {c.theme.images && (
              <div className={scrap ? "mb-10 grid grid-cols-1 gap-8 sm:grid-cols-2" : "mb-10 grid grid-cols-1 gap-3 sm:grid-cols-2"}>
                {c.theme.images.map((src, i) =>
                  scrap ? (
                    <div key={src} className="scrap-polaroid" style={{ transform: `rotate(${POLAROID_TILTS[i % POLAROID_TILTS.length]}deg)` }}>
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <Image src={src} alt={`${c.theme?.names.join(", ")}, ${c.client}`} fill unoptimized sizes="(min-width: 768px) 33vw, 100vw" className={c.theme.fit === "contain" ? "object-contain" : "object-cover"} />
                      </div>
                    </div>
                  ) : (
                    <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-[6px]">
                      <Image src={src} alt={`${c.theme?.names.join(", ")}, ${c.client}`} fill unoptimized sizes="(min-width: 768px) 33vw, 100vw" className={c.theme.fit === "contain" ? "object-contain" : "object-cover"} />
                    </div>
                  ),
                )}
              </div>
            )}
            <p className={label}>Theme</p>
            <p className={scrap ? "mt-4 font-serif text-[clamp(24px,3vw,36px)] font-light leading-tight scrap-underline inline-block" : "mt-4 font-serif text-[clamp(24px,3vw,36px)] font-light leading-tight"} style={{ color: c.tone.accent }}>
              {c.theme.names.join("  ·  ")}
            </p>
            <p className="mt-4 text-justify font-sans text-[17px] leading-relaxed opacity-90">{c.theme.why}</p>
            <ul className="mt-5 grid gap-3">
              {c.theme.translation.map((t) => (
                <li key={t} className="border-t pt-3 text-justify font-sans text-[16px] leading-relaxed" style={{ borderColor: scrap ? "#1F1F1C33" : `${c.tone.fg}33` }}>
                  {t}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* The walkthrough reads as one note; its pictures sit below as polaroids. */}
        {c.walkthrough && (
          <section className={scrap ? "scrap-paper mt-16 max-w-[52rem]" : themed ? "mx-auto mt-16 w-full max-w-[52rem]" : "mt-16 max-w-[52rem]"} style={scrap ? { color: "#1F1F1C", transform: "rotate(0.5deg)" } : undefined}>
            <p className={label}>Walkthrough</p>
            <p className="mt-4 whitespace-pre-line text-justify font-sans text-[17px] leading-relaxed opacity-90">{c.walkthrough}</p>
            <div className={scrap ? "mt-10 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3" : themed ? "mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3" : "mt-8 grid grid-cols-2 gap-3 md:grid-cols-3"}>
              {c.moodBoard.flatMap((m) => m.images.map((src) => ({ src, fit: m.fit }))).map(({ src, fit }, i) =>
                scrap ? (
                  <div key={i} className="scrap-polaroid" style={{ transform: `rotate(${POLAROID_TILTS[i % POLAROID_TILTS.length]}deg)` }}>
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <ZoomPicture src={src} alt={`${c.client} concept image`} fit={fit}>
                        <Image src={src} alt={`${c.client} concept image`} fill sizes="(min-width: 768px) 33vw, 50vw" className={src.includes("stage-elle-o-gate") || fit === "contain" ? "object-contain" : "object-cover"} />
                      </ZoomPicture>
                    </div>
                  </div>
                ) : (
                  <div key={i} className={themed ? "relative aspect-[4/3] overflow-hidden rounded-[10px] border-t-4 border-[#E8001C] bg-white p-3 shadow-[0_10px_24px_rgba(0,0,0,0.35)]" : "relative aspect-[4/3] overflow-hidden rounded-[6px]"}>
                    <ZoomPicture src={src} alt={`${c.client} concept image`} fit={fit}>
                        <Image src={src} alt={`${c.client} concept image`} fill sizes="(min-width: 768px) 33vw, 50vw" className={themed ? "object-contain p-3" : src.includes("stage-elle-o-gate") || fit === "contain" ? "object-contain" : "object-cover"} />
                      </ZoomPicture>
                  </div>
                ),
              )}
            </div>
          </section>
        )}

        {/* Back returns to the concepts section; next is a placeholder until the next section is built. */}
        <div className="mt-16">
          <BackPrompt question="Want to see more of the concepts, or move on to the next section?" back="/#concepts" next="/contact" previous="/?case=tata-one-world#selected-work" />
        </div>

      </div>
    </main>
  );
}
