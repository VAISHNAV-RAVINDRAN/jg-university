"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

type Category = "Undergraduate" | "Postgraduate" | "Doctoral" | "Certificate";

const programmes: Record<Category, { name: string; duration: string; highlight?: boolean }[]> = {
  Undergraduate: [
    { name: "B.Tech — Artificial Intelligence & Data Science", duration: "4 Years", highlight: true },
    { name: "B.Tech — Computer Science & Engineering", duration: "4 Years" },
    { name: "BBA / BBA (Hons)", duration: "3–4 Years", highlight: true },
    { name: "iMBA — Integrated Management", duration: "5 Years" },
    { name: "B.Com / B.Com (Hons) with ACCA", duration: "3–4 Years" },
    { name: "BCA / BCA (Hons)", duration: "3–4 Years" },
    { name: "B.Sc. — Quantum Computing", duration: "3–5 Years", highlight: true },
    { name: "B.Sc. — Cyber & Digital Forensics", duration: "3–5 Years" },
    { name: "LL.B.", duration: "3 Years" },
  ],
  Postgraduate: [
    { name: "MBA — General & Specialisations", duration: "2 Years", highlight: true },
    { name: "Masters in International Trade & Finance", duration: "2 Years" },
    { name: "MCA — AI & Full Stack Development", duration: "2 Years", highlight: true },
    { name: "M.Sc. — Cyber Security & Digital Forensics", duration: "2 Years" },
    { name: "M.Com (Hons)", duration: "2 Years" },
    { name: "Masters in Aviation, Hospitality & Travel", duration: "2 Years" },
    { name: "M.Sc. — Forensic Science & Technology", duration: "2 Years" },
    { name: "LL.M.", duration: "2 Years" },
  ],
  Doctoral: [
    { name: "Ph.D. — Management", duration: "3–5 Years", highlight: true },
    { name: "Ph.D. — Commerce", duration: "3–5 Years" },
    { name: "Ph.D. — Computing", duration: "3–5 Years" },
    { name: "Ph.D. — Law", duration: "3–5 Years" },
    { name: "Ph.D. — Interdisciplinary", duration: "3–5 Years" },
  ],
  Certificate: [
    { name: "Data Science, AI & Machine Learning", duration: "6 Months", highlight: true },
    { name: "Cyber Security", duration: "6 Months" },
    { name: "Blockchain Technology", duration: "3 Months" },
    { name: "Digital Marketing", duration: "3 Months" },
    { name: "Full Stack Architecture", duration: "6 Months", highlight: true },
    { name: "Industrial IoT", duration: "3 Months" },
    { name: "Azure DevOps", duration: "3 Months" },
    { name: "Robotic Process Automation", duration: "3 Months" },
  ],
};

const tabs: Category[] = ["Undergraduate", "Postgraduate", "Doctoral", "Certificate"];

export default function Programmes() {
  const [active, setActive] = useState<Category>("Undergraduate");
  const list = programmes[active];

  return (
    <section id="programmes" className="relative py-28 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #06091a 0%, #0a0f2e 50%, #06091a 100%)" }}
    >
      {/* Left gold bar */}
      <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-transparent via-gold-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <div className="flex items-center gap-3 mb-4 reveal">
            <span className="h-px w-10 bg-gold-500" />
            <span className="text-gold-400 text-xs font-body font-medium tracking-[0.2em] uppercase">
              Academic Programmes
            </span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white leading-[1.1] mb-4 reveal delay-100">
            Build your career on a{" "}
            <em className="not-italic gold-text">solid foundation</em>
          </h2>
          <p className="font-body text-white/50 leading-relaxed reveal delay-200">
            40+ programmes across six schools of study, each designed to make
            graduates employment-ready from day one.
          </p>
        </div>

        {/* Tab switcher */}
        <div className="flex flex-wrap gap-2 mb-10 reveal delay-200">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActive(tab)}
              className={`px-5 py-2 rounded-full font-body text-sm font-medium transition-all duration-250 ${
                active === tab
                  ? "bg-gold-500 text-navy-950"
                  : "bg-navy-800/60 text-white/60 hover:text-white border border-white/10 hover:border-white/25"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Programme grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {list.map(({ name, duration, highlight }) => (
            <div
              key={name}
              className={`group flex items-center justify-between gap-4 p-5 rounded-2xl border transition-all duration-250 cursor-pointer hover:-translate-y-0.5 ${
                highlight
                  ? "border-gold-500/25 bg-gold-500/5 hover:border-gold-500/50 hover:bg-gold-500/10"
                  : "border-white/8 bg-navy-900/40 hover:border-white/20 hover:bg-navy-900/80"
              }`}
            >
              <div className="min-w-0">
                <p className={`font-body font-medium text-sm leading-snug truncate ${highlight ? "text-white" : "text-white/80"}`}>
                  {name}
                </p>
                <p className="text-white/35 text-xs font-body mt-1">{duration}</p>
              </div>
              <ArrowUpRight
                size={14}
                className={`shrink-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                  highlight ? "text-gold-400" : "text-white/25 group-hover:text-white/50"
                }`}
              />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center reveal">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 border border-gold-500/40 text-gold-400 hover:bg-gold-500/10 font-body font-medium px-8 py-3 rounded-full transition-all duration-250"
          >
            Request a Programme Brochure
          </a>
        </div>
      </div>
    </section>
  );
}
