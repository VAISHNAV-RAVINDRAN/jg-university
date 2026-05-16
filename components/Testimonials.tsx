"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    programme: "MBA — Marketing, 2023",
    company: "Senior Manager, HDFC Bank",
    quote:
      "JG University didn't just give me an MBA — it gave me a mindset. The curriculum, the mentors, and the live industry projects shaped how I think about business problems. I walked into HDFC Bank's interview ready, not just qualified.",
  },
  {
    name: "Rahul Mehta",
    programme: "B.Tech — AI & Data Science, 2024",
    company: "Data Engineer, Infosys",
    quote:
      "The AI labs and research exposure at JG are unmatched for an undergraduate setting. By my third year I had already co-authored a paper and built three production-level ML models. Infosys noticed.",
  },
  {
    name: "Ananya Patel",
    programme: "BCA (Hons), 2023",
    company: "Full Stack Developer, Wipro",
    quote:
      "Coming from a small town, I was nervous about competing with students from bigger cities. JG's project-first approach meant skill was the only metric that mattered. I graduated confident in my abilities and got placed in the top cohort.",
  },
  {
    name: "Kiran Joshi",
    programme: "M.Sc. Cyber Security, 2024",
    company: "Security Analyst, TCS",
    quote:
      "The forensics lab and ethical hacking workshops were genuinely eye-opening. I came in knowing theory; I left knowing practice. My team at TCS was surprised by the practical exposure I already had on day one.",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const t = testimonials[index];

  const prev = () => setIndex((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === testimonials.length - 1 ? 0 : i + 1));

  return (
    <section id="testimonials" className="relative py-28 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #06091a 0%, #0d1235 100%)" }}
    >
      {/* Large quote decoration */}
      <div className="absolute top-16 right-16 opacity-5 pointer-events-none">
        <Quote size={200} className="text-gold-400" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-4 reveal">
          <span className="h-px w-10 bg-gold-500" />
          <span className="text-gold-400 text-xs font-body font-medium tracking-[0.2em] uppercase">
            Student Stories
          </span>
        </div>
        <h2 className="font-display text-4xl sm:text-5xl font-bold text-white leading-[1.1] mb-16 max-w-xl reveal delay-100">
          Voices from our{" "}
          <em className="not-italic gold-text">community</em>
        </h2>

        <div className="grid lg:grid-cols-5 gap-12 items-center">
          {/* Left — navigation + meta */}
          <div className="lg:col-span-2 space-y-6 reveal-left delay-100">
            {/* Thumbnail nav */}
            <div className="flex flex-col gap-3">
              {testimonials.map((t, i) => (
                <button
                  key={t.name}
                  onClick={() => setIndex(i)}
                  className={`flex items-center gap-4 p-4 rounded-xl text-left transition-all duration-250 ${
                    i === index
                      ? "bg-navy-800 border border-gold-500/30"
                      : "hover:bg-navy-900/50 border border-transparent"
                  }`}
                >
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center font-display font-bold text-sm shrink-0 ${
                    i === index
                      ? "bg-gold-500 text-navy-950"
                      : "bg-navy-800 text-white/40 border border-white/10"
                  }`}>
                    {t.name.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <p className={`font-body font-medium text-sm truncate ${i === index ? "text-white" : "text-white/50"}`}>
                      {t.name}
                    </p>
                    <p className={`text-xs font-body truncate ${i === index ? "text-gold-400" : "text-white/25"}`}>
                      {t.company}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            {/* Prev / next */}
            <div className="flex gap-3">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full border border-white/15 hover:border-gold-400/50 flex items-center justify-center text-white/50 hover:text-gold-400 transition-all duration-200"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={next}
                className="w-10 h-10 rounded-full border border-white/15 hover:border-gold-400/50 flex items-center justify-center text-white/50 hover:text-gold-400 transition-all duration-200"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* Right — quote */}
          <div className="lg:col-span-3 reveal-right delay-200">
            <div className="relative p-8 sm:p-10 rounded-3xl border border-white/8 bg-navy-900/40 overflow-hidden">
              {/* Gold top border accent */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent" />

              <Quote size={28} className="text-gold-500/30 mb-6" />

              <blockquote className="font-display text-xl sm:text-2xl text-white/85 leading-relaxed mb-8" key={index}>
                "{t.quote}"
              </blockquote>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center font-display font-bold text-navy-950">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="font-body font-semibold text-white text-sm">{t.name}</p>
                  <p className="font-body text-white/40 text-xs">{t.programme}</p>
                </div>
              </div>
            </div>

            {/* Dot indicators */}
            <div className="flex gap-2 mt-5 justify-end">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`rounded-full transition-all duration-250 ${
                    i === index ? "w-6 h-2 bg-gold-500" : "w-2 h-2 bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
