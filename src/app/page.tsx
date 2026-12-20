"use client";

import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export default function GurmanClipPathNYC() {
  const [names, setNames] = useState("ELENA & MARCUS");
  const [subline, setSubline] = useState("MANHATTAN · 2026");
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", date: "" });

  // Curtain-Wipe Scroll Reveal (Unique to Gurman — zero blank screen!)
  const curtainRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: curtainRef,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 100, damping: 28 });
  const clipInset = useTransform(smooth, [0.05, 0.48], ["inset(14% 12% 14% 12%)", "inset(0% 0% 0% 0%)"]);
  const imgScale = useTransform(smooth, [0.05, 0.6], [1.18, 1]);

  return (
    <div className="min-h-screen bg-[#070708] text-[#F6F5F2] selection:bg-[#D8B26E] selection:text-[#070708]">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#070708]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 text-[11px] uppercase tracking-[0.26em] lg:px-12">
          <a href="#" className="font-serif text-lg tracking-[0.2em]">GURMAN</a>
          <span className="hidden text-white/45 md:block">ALEXANDER GURMAN · 274 REVIEWS · NEW YORK</span>
          <a href="#inquire" className="border-b border-[#D8B26E] pb-0.5 text-[#D8B26E]">Inquire</a>
        </div>
      </header>

      {/* Immediate Impact Manhattan Hero — Zero Scroll Delay */}
      <section className="pt-14 pb-16 lg:pt-20">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#D8B26E]">
                4.9★ (274 GOOGLE REVIEWS) · BROOKLYN &amp; MANHATTAN
              </p>
              <h1 className="font-serif mt-4 text-[clamp(3.2rem,8.5vw,8.2rem)] leading-[0.9] font-normal">
                New York weddings, lit like <span className="italic text-[#D8B26E]">cinema</span>.
              </h1>
            </div>
            <div className="lg:col-span-4 lg:pb-2">
              <p className="text-sm leading-[1.8] text-white/70">
                Full-day fashion-editorial wedding photography, 4K skyline drone cinema, and our signature Times Square digital billboard showcases.
              </p>
              <a href="#times-square" className="mt-6 inline-block border-b border-[#D8B26E] pb-1 text-[11px] uppercase tracking-[0.22em] text-[#D8B26E]">
                Preview Times Square Billboard ↓
              </a>
            </div>
          </div>
        </div>

        {/* Scroll-Wiping Clip-Path Cinema Frame */}
        <div ref={curtainRef} className="mt-12 px-4 lg:px-12">
          <motion.div style={{ clipPath: clipInset }} className="relative aspect-[16/9] w-full overflow-hidden bg-black lg:aspect-[21/9]">
            <motion.img style={{ scale: imgScale }} src="/images/gurman-hero.jpg" alt="Manhattan twilight wedding editorial" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute right-8 bottom-6 left-8 flex justify-between text-[10px] uppercase tracking-[0.26em] text-white/75">
              <span>MIDTOWN MANHATTAN · DUSK EDITORIAL</span>
              <span>@GURMANFASHION</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Interactive Times Square Billboard Simulator */}
      <section id="times-square" className="border-y border-white/10 bg-[#0E0E12] py-24 lg:py-32">
        <div className="mx-auto max-w-[1360px] px-6 lg:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#D8B26E]">SIGNATURE BROADWAY EXPERIENCE</p>
              <h2 className="font-serif mt-4 text-4xl sm:text-5xl">Type your names. See Times Square light up.</h2>
              <p className="mt-4 text-sm leading-relaxed text-white/65">
                Surprise your partner after a proposal or celebrate your wedding night above Broadway, photographed live from street level.
              </p>
              <div className="mt-9 space-y-6">
                <input type="text" maxLength={26} value={names} onChange={(e) => setNames(e.target.value.toUpperCase())} className="w-full border-b border-white/25 bg-transparent pb-3 text-sm tracking-[0.2em] text-white outline-none focus:border-[#D8B26E]" />
                <input type="text" maxLength={30} value={subline} onChange={(e) => setSubline(e.target.value.toUpperCase())} className="w-full border-b border-white/25 bg-transparent pb-3 text-sm tracking-[0.2em] text-white outline-none focus:border-[#D8B26E]" />
              </div>
            </div>
            <div className="relative overflow-hidden bg-black shadow-2xl lg:col-span-7">
              <img src="/images/gurman-billboard.jpg" alt="Times Square billboard at night" className="aspect-[4/3] w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute right-8 bottom-8 left-8 border-t border-[#D8B26E]/60 pt-5 text-center">
                <p className="font-serif text-3xl tracking-[0.18em] sm:text-4xl">{names || "YOUR NAMES"}</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.32em] text-[#D8B26E]">{subline || "NEW YORK CITY"}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="inquire" className="py-24">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#D8B26E]">SUPPORT@AGURMAN.COM · (917) 825-8225</p>
          <h2 className="font-serif mt-3 text-4xl sm:text-5xl">Inquire with Alexander Gurman.</h2>
          {sent ? <p className="font-serif mt-8 border-t border-[#D8B26E] pt-6 text-2xl italic">Received, {form.name}. We will reply to {form.email} shortly.</p> : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-10 grid gap-8 sm:grid-cols-2">
              <input required type="text" placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="border-b border-white/25 bg-transparent pb-3 text-sm text-white outline-none focus:border-[#D8B26E]" />
              <input required type="email" placeholder="Email address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="border-b border-white/25 bg-transparent pb-3 text-sm text-white outline-none focus:border-[#D8B26E]" />
              <input type="text" placeholder="Wedding date & NYC venue" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="border-b border-white/25 bg-transparent pb-3 text-sm text-white outline-none focus:border-[#D8B26E] sm:col-span-2" />
              <button type="submit" className="w-fit border border-[#D8B26E] bg-[#D8B26E] px-10 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#070708] transition hover:bg-transparent hover:text-[#D8B26E]">Request Availability</button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
