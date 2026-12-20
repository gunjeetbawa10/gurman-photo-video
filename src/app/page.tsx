"use client";

import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export default function GurmanKineticNYC() {
  const [names, setNames] = useState("ELENA & MARCUS");
  const [subline, setSubline] = useState("MANHATTAN · 2026");
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", date: "" });

  // Sticky Scroll-Expanding Manhattan Cinema Frame
  const expandRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: expandRef,
    offset: ["start start", "end end"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 95, damping: 26 });
  const frameW = useTransform(smooth, [0, 0.72], ["44vw", "100vw"]);
  const frameH = useTransform(smooth, [0, 0.72], ["52vh", "100vh"]);
  const imgScale = useTransform(smooth, [0, 1], [1.22, 1]);
  const titleFade = useTransform(smooth, [0, 0.42], [1, 0]);
  const captionIn = useTransform(smooth, [0.58, 0.86], [0, 1]);

  // Scattered-to-Aligned Times Square Reveal
  const tsRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: tsProg } = useScroll({
    target: tsRef,
    offset: ["start end", "end start"],
  });
  const smoothTs = useSpring(tsProg, { stiffness: 90, damping: 25 });
  const tsScale = useTransform(smoothTs, [0.05, 0.5], [0.84, 1]);
  const tsRotate = useTransform(smoothTs, [0.05, 0.5], [-4, 0]);

  return (
    <div className="min-h-screen bg-[#070708] text-[#F6F5F2] selection:bg-[#D8B26E] selection:text-[#070708]">
      <header className="fixed top-0 right-0 left-0 z-50 mix-blend-difference">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-6 text-[11px] uppercase tracking-[0.26em] text-white lg:px-12">
          <a href="#" className="font-serif text-base tracking-[0.2em]">
            GURMAN
          </a>
          <a href="#inquire" className="underline underline-offset-4">
            NYC Desk
          </a>
        </div>
      </header>

      {/* Sticky Expanding Manhattan Hero */}
      <section ref={expandRef} className="relative h-[240vh] bg-[#070708]">
        <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
          <motion.div
            style={{ opacity: titleFade }}
            className="pointer-events-none absolute top-24 z-20 text-center"
          >
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#D8B26E]">
              ALEXANDER GURMAN · 274 NEW YORK REVIEWS
            </p>
            <h1 className="font-serif mt-2 text-4xl font-normal sm:text-6xl">
              Gurman Photo Video
            </h1>
          </motion.div>

          <motion.div
            style={{ width: frameW, height: frameH }}
            className="relative z-10 min-w-[300px] overflow-hidden bg-black shadow-2xl"
          >
            <motion.img
              style={{ scale: imgScale }}
              src="/images/gurman-hero.jpg"
              alt="Luxury Manhattan wedding couple at dusk"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />

            <motion.div
              style={{ opacity: captionIn }}
              className="absolute right-8 bottom-12 left-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end lg:right-14 lg:left-14"
            >
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#D8B26E]">
                  MANHATTAN · BROOKLYN · TIMES SQUARE
                </p>
                <p className="font-serif mt-2 text-4xl sm:text-6xl">
                  New York weddings, lit like cinema.
                </p>
              </div>
              <a
                href="#times-square"
                className="w-fit border border-[#D8B26E] px-7 py-3.5 text-[10px] uppercase tracking-[0.24em] text-[#D8B26E] transition hover:bg-[#D8B26E] hover:text-[#070708]"
              >
                Test Billboard ↓
              </a>
            </motion.div>
          </motion.div>

          <motion.p
            style={{ opacity: titleFade }}
            className="pointer-events-none absolute bottom-8 text-[10px] uppercase tracking-[0.3em] text-white/50"
          >
            SCROLL TO EXPAND ↓
          </motion.p>
        </div>
      </section>

      {/* Scroll-Tilting Times Square Interactive Preview */}
      <section
        id="times-square"
        ref={tsRef}
        className="overflow-hidden border-y border-white/10 bg-[#0D0D10] py-28 lg:py-40"
      >
        <div className="mx-auto max-w-[1360px] px-6 lg:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#D8B26E]">
                SIGNATURE NYC INSTALLATION
              </p>
              <h2 className="font-serif mt-4 text-4xl font-normal sm:text-5xl">
                See your names above Broadway.
              </h2>
              <div className="mt-10 space-y-6">
                <input
                  type="text"
                  maxLength={26}
                  value={names}
                  onChange={(e) => setNames(e.target.value.toUpperCase())}
                  className="w-full border-b border-white/25 bg-transparent pb-3 text-sm tracking-[0.2em] text-white outline-none focus:border-[#D8B26E]"
                />
                <input
                  type="text"
                  maxLength={30}
                  value={subline}
                  onChange={(e) => setSubline(e.target.value.toUpperCase())}
                  className="w-full border-b border-white/25 bg-transparent pb-3 text-sm tracking-[0.2em] text-white outline-none focus:border-[#D8B26E]"
                />
              </div>
            </div>

            <motion.div
              style={{ scale: tsScale, rotate: tsRotate }}
              className="relative overflow-hidden bg-black shadow-2xl lg:col-span-7"
            >
              <img
                src="/images/gurman-billboard.jpg"
                alt="Times Square digital billboard display"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute right-8 bottom-8 left-8 border-t border-[#D8B26E]/50 pt-5 text-center">
                <p className="font-serif text-3xl tracking-[0.18em] sm:text-4xl">
                  {names || "YOUR NAMES"}
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.32em] text-[#D8B26E]">
                  {subline || "NEW YORK CITY"}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="inquire" className="py-24 lg:py-32">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#D8B26E]">
            SUPPORT@AGURMAN.COM · (917) 825-8225
          </p>
          <h2 className="font-serif mt-3 text-4xl font-normal sm:text-5xl">
            Inquire with Alexander Gurman.
          </h2>
          {sent ? (
            <p className="font-serif mt-8 border-t border-[#D8B26E] pt-6 text-2xl italic">
              Received, {form.name}. We will reply to {form.email} shortly.
            </p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="mt-10 grid gap-8 sm:grid-cols-2"
            >
              <input
                required
                type="text"
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="border-b border-white/25 bg-transparent pb-3 text-sm text-white outline-none focus:border-[#D8B26E]"
              />
              <input
                required
                type="email"
                placeholder="Email address"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="border-b border-white/25 bg-transparent pb-3 text-sm text-white outline-none focus:border-[#D8B26E]"
              />
              <input
                type="text"
                placeholder="Event date & NYC venue"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="border-b border-white/25 bg-transparent pb-3 text-sm text-white outline-none focus:border-[#D8B26E] sm:col-span-2"
              />
              <button
                type="submit"
                className="w-fit border border-[#D8B26E] bg-[#D8B26E] px-10 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#070708] transition hover:bg-transparent hover:text-[#D8B26E]"
              >
                Request Availability
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
