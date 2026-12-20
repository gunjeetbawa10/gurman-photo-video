"use client";

import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function GurmanEditorialMonograph() {
  const [names, setNames] = useState("ELENA & MARCUS");
  const [subline, setSubline] = useState("MANHATTAN · 2026");
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", date: "" });

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1.08, 1]);

  return (
    <div className="min-h-screen bg-[#070708] text-[#F6F5F2] selection:bg-[#D8B26E] selection:text-[#070708]">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#070708]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 text-[11px] uppercase tracking-[0.26em] lg:px-12">
          <a href="#" className="font-serif text-base tracking-[0.2em]">
            GURMAN
          </a>
          <span className="hidden text-white/45 md:block">
            ALEXANDER GURMAN · BROOKLYN &amp; MANHATTAN · 274 REVIEWS
          </span>
          <a
            href="#inquire"
            className="border-b border-[#D8B26E] pb-0.5 text-[#D8B26E] hover:text-white"
          >
            Inquire
          </a>
        </div>
      </header>

      {/* High-Fashion NYC Magazine Cover Hero */}
      <section ref={heroRef} className="pt-10 pb-20 lg:pt-16 lg:pb-28">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/12 pb-4 text-[10px] uppercase tracking-[0.26em] text-white/45">
            <span>4.9★ · 274 VERIFIED NEW YORK REVIEWS</span>
            <span>WEDDINGS · 4K DRONE · TIMES SQUARE BILLBOARDS</span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, ease: EASE }}
            className="font-serif mt-8 text-[clamp(3.2rem,9vw,8.6rem)] leading-[0.9] font-normal tracking-[-0.03em]"
          >
            New York weddings, lit like{" "}
            <span className="italic text-[#D8B26E]">cinema</span>.
          </motion.h1>

          <div className="mt-12 overflow-hidden bg-[#121215]">
            <div className="aspect-[16/10] w-full overflow-hidden lg:aspect-[21/9]">
              <motion.img
                style={{ scale }}
                src="/images/gurman-hero.jpg"
                alt="Editorial Manhattan wedding couple at twilight"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-white/45">
            <span>PLATE 01 — MIDTOWN DUSK EDITORIAL</span>
            <span>BROOKLYN · MANHATTAN · TRI-STATE</span>
          </div>
        </div>
      </section>

      {/* Editorial Times Square Installation Preview */}
      <section className="border-y border-white/12 bg-[#0D0D10] py-24 lg:py-36">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#D8B26E]">
                SIGNATURE NYC INSTALLATION
              </p>
              <h2 className="font-serif mt-4 text-4xl font-normal leading-[1.08] sm:text-5xl">
                Preview your portrait live above Times Square.
              </h2>
              <p className="mt-5 text-sm leading-[1.8] text-white/65">
                Type your names below to see how your wedding night or proposal
                portrait illuminates Broadway — photographed from street level
                by our Manhattan team.
              </p>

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

            <div className="relative lg:col-span-7">
              <div className="relative overflow-hidden bg-black">
                <img
                  src="/images/gurman-billboard.jpg"
                  alt="Times Square digital billboard display at night"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute right-8 bottom-8 left-8 border-t border-[#D8B26E]/50 pt-5 text-center">
                  <p className="font-serif text-3xl tracking-[0.18em] text-white sm:text-4xl">
                    {names || "YOUR NAMES"}
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.32em] text-[#D8B26E]">
                    {subline || "NEW YORK CITY"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Direct NYC Studio Desk */}
      <section id="inquire" className="py-24 lg:py-32">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#D8B26E]">
            2704 BATCHELDER ST, BROOKLYN NY · (917) 825-8225
          </p>
          <h2 className="font-serif mt-3 text-4xl font-normal sm:text-5xl">
            Inquire with Alexander Gurman.
          </h2>

          {sent ? (
            <p className="font-serif mt-8 border-t border-[#D8B26E] pt-6 text-2xl italic">
              Received, {form.name}. Our Brooklyn studio will reply to{" "}
              {form.email} shortly.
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
                Request NYC Availability
              </button>
            </form>
          )}
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-[10px] uppercase tracking-[0.24em] text-white/40">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-3 px-6 sm:flex-row lg:px-12">
          <span>© {new Date().getFullYear()} GURMAN PHOTO VIDEO · NEW YORK</span>
          <span>SUPPORT@AGURMAN.COM · @GURMANFASHION</span>
        </div>
      </footer>
    </div>
  );
}
