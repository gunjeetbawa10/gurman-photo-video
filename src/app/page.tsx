"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Camera,
  Check,
  Film,
  Mail,
  Phone,
  Sparkles,
  Star,
  Tv,
} from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function GurmanHome() {
  const [billboardNames, setBillboardNames] = useState("ELENA & MARCUS");
  const [billboardDate, setBillboardDate] = useState("NEW YORK CITY · 2026");
  const [selectedAddons, setSelectedAddons] = useState<string[]>([
    "photo",
    "cinema",
    "billboard",
  ]);
  const [submitted, setSubmitted] = useState(false);
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const PACKAGES = [
    {
      id: "photo",
      name: "Full-Day Editorial Photography",
      price: 2400,
      desc: "High-fashion lighting, Manhattan & Brooklyn locations, full retouched gallery.",
    },
    {
      id: "cinema",
      name: "4K Wedding Cinema & Drone",
      price: 2200,
      desc: "Multi-cam ceremony & reception film, aerial skyline shots, custom colour grade.",
    },
    {
      id: "billboard",
      name: "Times Square Digital Billboard Feature",
      price: 950,
      desc: "See your portrait lit up live in the heart of Times Square with full street-level photo/video proof.",
    },
  ];

  const totalEstimate = PACKAGES.filter((p) =>
    selectedAddons.includes(p.id)
  ).reduce((acc, p) => acc + p.price, 0);

  return (
    <div className="min-h-screen bg-[#060608] text-[#FAFAFA]">
      {/* High-Fashion NYC Header */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#060608]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <a href="#" className="flex flex-col">
            <span className="font-serif text-xl font-semibold tracking-[0.12em] uppercase">
              GURMAN
            </span>
            <span className="text-[10px] uppercase tracking-[0.26em] text-[#F5B700]">
              Photo · Cinema · Times Square
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-xs font-medium uppercase tracking-[0.18em] text-white/70 md:flex">
            <a href="#billboard" className="transition hover:text-[#F5B700]">
              Times Square
            </a>
            <a href="#packages" className="transition hover:text-[#F5B700]">
              Build Package
            </a>
            <a href="#book" className="transition hover:text-[#F5B700]">
              Book NYC Date
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <a
              href="tel:+19178258225"
              className="hidden text-xs font-medium tracking-wider text-white/80 hover:text-[#F5B700] sm:block"
            >
              +1 (917) 825-8225
            </a>
            <a
              href="#book"
              className="rounded-full bg-[#F5B700] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#060608] transition hover:bg-[#ffd040]"
            >
              Inquire Now
            </a>
          </div>
        </div>
      </header>

      {/* Split Editorial Hero */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="inline-flex items-center gap-2 rounded-full border border-[#F5B700]/35 bg-[#F5B700]/10 px-4 py-1.5 text-xs font-medium text-[#F5B700]"
              >
                <Star className="h-3.5 w-3.5 fill-[#F5B700] text-[#F5B700]" />
                <span>4.9★ · 274 Verified Reviews in New York City</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.08, ease: EASE }}
                className="mt-6 font-serif text-5xl leading-[1.02] font-normal tracking-tight sm:text-7xl"
              >
                New York weddings, shot for the{" "}
                <span className="italic text-[#F5B700]">brightest lights</span>{" "}
                on Earth.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.16, ease: EASE }}
                className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg"
              >
                Led by Brooklyn photographer and filmmaker Alexander Gurman.
                Editorial wedding photography, 4K drone cinema, and our
                signature Times Square digital billboard showcases — trusted by
                over 270 New York couples.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.24, ease: EASE }}
                className="mt-9 flex flex-wrap items-center gap-4"
              >
                <a
                  href="#billboard"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#F5B700] px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-[#060608] transition hover:bg-[#ffd040]"
                >
                  Preview Your Times Square Billboard
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href="https://instagram.com/gurmanfashion"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-white transition hover:border-[#F5B700]"
                >
                  <Camera className="h-4 w-4 text-[#F5B700]" />
                  @gurmanfashion
                </a>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.95, delay: 0.15, ease: EASE }}
              className="lg:col-span-6"
            >
              <div className="relative overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl shadow-[#F5B700]/10">
                <img
                  src="/images/gurman-hero.jpg"
                  alt="Luxury fashion editorial wedding couple in Manhattan at dusk"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-transparent to-transparent" />
                <div className="absolute right-6 bottom-6 left-6 flex items-end justify-between">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.22em] text-[#F5B700]">
                      Brooklyn · Manhattan · Tri-State
                    </p>
                    <p className="font-serif text-2xl">
                      Alexander Gurman Studio
                    </p>
                  </div>
                  <span className="rounded-full border border-white/20 bg-black/60 px-3 py-1 text-xs font-semibold backdrop-blur-md">
                    274 ★ Reviews
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Interactive Times Square Billboard Live Preview */}
      <section
        id="billboard"
        className="border-y border-white/10 bg-[#0D0D12] py-24 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#FF3B30]">
                <Tv className="h-4 w-4" />
                Signature NYC Experience
              </div>
              <h2 className="mt-3 font-serif text-4xl font-normal sm:text-5xl">
                Put your love story on a{" "}
                <span className="italic text-[#F5B700]">Times Square</span>{" "}
                billboard.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/70">
                Surprise your partner after a proposal, celebrate your wedding
                night, or launch a fashion brand right in Midtown Manhattan.
                Type your names below to preview how it lights up Broadway.
              </p>

              <div className="mt-8 space-y-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.2em] text-white/55">
                    Headline / Couple Names
                  </label>
                  <input
                    type="text"
                    maxLength={28}
                    value={billboardNames}
                    onChange={(e) =>
                      setBillboardNames(e.target.value.toUpperCase())
                    }
                    className="mt-2 w-full rounded-xl border border-white/15 bg-[#060608] px-4 py-3 text-sm font-semibold tracking-wider text-white outline-none focus:border-[#F5B700]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.2em] text-white/55">
                    Subline / Date
                  </label>
                  <input
                    type="text"
                    maxLength={32}
                    value={billboardDate}
                    onChange={(e) =>
                      setBillboardDate(e.target.value.toUpperCase())
                    }
                    className="mt-2 w-full rounded-xl border border-white/15 bg-[#060608] px-4 py-3 text-sm tracking-wider text-white outline-none focus:border-[#F5B700]"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-[2rem] border border-[#F5B700]/30 shadow-2xl shadow-black">
                <img
                  src="/images/gurman-billboard.jpg"
                  alt="Times Square digital billboard display at night"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <motion.div
                  key={billboardNames + billboardDate}
                  initial={{ opacity: 0.6, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute right-6 bottom-6 left-6 rounded-2xl border border-[#F5B700]/50 bg-black/75 p-6 text-center backdrop-blur-md"
                >
                  <p className="text-[10px] font-bold uppercase tracking-[0.34em] text-[#FF3B30]">
                    ● LIVE BROADWAY PREVIEW
                  </p>
                  <p className="mt-2 font-serif text-3xl tracking-widest text-white sm:text-4xl">
                    {billboardNames || "YOUR NAMES HERE"}
                  </p>
                  <p className="mt-1 text-xs font-medium tracking-[0.26em] text-[#F5B700]">
                    {billboardDate || "NEW YORK CITY"}
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Package Builder */}
      <section id="packages" className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#F5B700]">
                Custom NYC Coverage
              </span>
              <h2 className="mt-3 font-serif text-4xl font-normal sm:text-5xl">
                Build your wedding & media suite.
              </h2>
            </div>
            <div className="rounded-2xl border border-[#F5B700]/35 bg-[#F5B700]/10 px-6 py-4 text-right">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#F5B700]">
                Estimated Guide
              </p>
              <p className="font-serif text-3xl text-white">
                ${totalEstimate.toLocaleString()}
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {PACKAGES.map((pkg) => {
              const active = selectedAddons.includes(pkg.id);
              return (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => toggleAddon(pkg.id)}
                  className={`flex flex-col justify-between rounded-3xl border p-8 text-left transition ${
                    active
                      ? "border-[#F5B700] bg-[#14120C] shadow-lg shadow-[#F5B700]/10"
                      : "border-white/10 bg-[#0D0D11] opacity-75 hover:opacity-100"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#F5B700]">
                        From ${pkg.price.toLocaleString()}
                      </span>
                      <div
                        className={`flex h-6 w-6 items-center justify-center rounded-full border ${
                          active
                            ? "border-[#F5B700] bg-[#F5B700] text-[#060608]"
                            : "border-white/30"
                        }`}
                      >
                        {active && <Check className="h-3.5 w-3.5" />}
                      </div>
                    </div>
                    <h3 className="mt-5 font-serif text-2xl text-white">
                      {pkg.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/65">
                      {pkg.desc}
                    </p>
                  </div>
                  <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-white/80">
                    {active ? "Selected in your package" : "Click to add"}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Direct Booking Section */}
      <section id="book" className="border-t border-white/10 bg-[#0C0C10] py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <div className="rounded-[2.25rem] border border-white/15 bg-[#060608] p-8 sm:p-12">
            <div className="text-center">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#F5B700]">
                2704 Batchelder St, Brooklyn, NY 11235
              </span>
              <h2 className="mt-3 font-serif text-4xl font-normal sm:text-5xl">
                Lock in your New York date.
              </h2>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-6 text-xs text-white/70">
                <a
                  href="tel:+19178258225"
                  className="flex items-center gap-1.5 hover:text-[#F5B700]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#F5B700]" />
                  +1 (917) 825-8225
                </a>
                <a
                  href="mailto:support@agurman.com"
                  className="flex items-center gap-1.5 hover:text-[#F5B700]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#F5B700]" />
                  support@agurman.com
                </a>
              </div>
            </div>

            {submitted ? (
              <div className="mt-10 rounded-2xl border border-[#F5B700]/40 bg-[#12100B] p-8 text-center">
                <Sparkles className="mx-auto h-9 w-9 text-[#F5B700]" />
                <h3 className="mt-4 font-serif text-3xl">
                  Request Received, {clientName}.
                </h3>
                <p className="mt-2 text-sm text-white/70">
                  Alexander Gurman&apos;s team will contact you at {clientPhone}{" "}
                  with your custom quote (${totalEstimate.toLocaleString()}{" "}
                  guide).
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="mt-10 grid gap-5 sm:grid-cols-2"
              >
                <input
                  required
                  type="text"
                  placeholder="Your full name"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="rounded-xl border border-white/15 bg-[#101016] px-4 py-3.5 text-sm text-white outline-none focus:border-[#F5B700]"
                />
                <input
                  required
                  type="tel"
                  placeholder="Phone / Text number"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  className="rounded-xl border border-white/15 bg-[#101016] px-4 py-3.5 text-sm text-white outline-none focus:border-[#F5B700]"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#F5B700] py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#060608] transition hover:bg-[#ffd040] sm:col-span-2"
                >
                  Request Custom NYC Quote (${totalEstimate.toLocaleString()}{" "}
                  Selected)
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-10 text-xs text-white/45">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 sm:flex-row lg:px-10">
          <p>
            © {new Date().getFullYear()} Gurman Photo Video · Alexander Gurman
            Studio
          </p>
          <p>2704 Batchelder St, Brooklyn, NY 11235 · +1 (917) 825-8225</p>
        </div>
      </footer>
    </div>
  );
}
