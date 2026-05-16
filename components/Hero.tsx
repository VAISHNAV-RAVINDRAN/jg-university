"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";

const stats = [
  { value: "58+", label: "Years of Legacy" },
  { value: "17K+", label: "Alumni Network" },
  { value: "40+", label: "Programmes" },
  { value: "95%", label: "Placement Rate" },
];

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const onMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      const orb1 = el.querySelector<HTMLElement>(".orb-1");
      const orb2 = el.querySelector<HTMLElement>(".orb-2");

      if (orb1) {
        orb1.style.transform = `translate(${x * 30}px, ${y * 20}px)`;
      }
      if (orb2) {
        orb2.style.transform = `translate(${-x * 20}px, ${-y * 15}px)`;
      }
    };

    el.addEventListener("mousemove", onMouseMove);
    return () => el.removeEventListener("mousemove", onMouseMove);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-navy-950"
    >
      {/* Background ambient orbs */}
      <div
        className="orb-1 absolute top-1/4 -left-40 w-[600px] h-[600px] rounded-full opacity-20 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, #d4a017 0%, transparent 70%)",
          transition: "transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      />
      <div
        className="orb-2 absolute bottom-1/4 -right-40 w-[500px] h-[500px] rounded-full opacity-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, #3a5abd 0%, transparent 70%)",
          transition: "transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
          backgroundSize: "72px 72px",
        }}
      />

      {/* Diagonal gold line accent */}
      <div className="absolute top-0 right-0 w-px h-full opacity-20 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, #d4a017 40%, transparent)" }}
      />

      <div className="max-w-7xl mx-auto px-6 w-full pt-32 pb-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left column — text content */}
          <div>
            {/* Tag */}
            <div className="inline-flex items-center gap-2 border border-gold-500/30 bg-gold-500/8 rounded-full px-4 py-1.5 mb-8"
              style={{ animationDelay: "0.1s" }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse" />
              <span className="text-gold-400 text-xs font-body font-medium tracking-widest uppercase">
                Admissions Open 2026–27
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-display text-5xl sm:text-6xl xl:text-7xl font-bold leading-[1.06] text-white mb-6">
              Where{" "}
              <em className="not-italic gold-text">Knowledge</em>
              <br />
              Meets{" "}
              <span className="relative inline-block">
                Ambition
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 300 10"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2 7 C80 2, 220 2, 298 7"
                    stroke="#d4a017"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              </span>
            </h1>

            <p className="font-body text-white/60 text-lg leading-relaxed max-w-lg mb-10">
              JG University is a UGC-approved, tech-driven institution in Ahmedabad
              offering 40+ programmes across commerce, technology, law, and sciences —
              designed for the world of tomorrow.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-4">
              <a
                href="#programmes"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#programmes")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group inline-flex items-center gap-2.5 bg-gold-500 hover:bg-gold-400 text-navy-950 font-body font-semibold px-7 py-3.5 rounded-full transition-all duration-300 hover:shadow-xl hover:shadow-gold-500/30 hover:-translate-y-0.5"
              >
                Explore Programmes
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform duration-200"
                />
              </a>
              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 border border-white/20 hover:border-gold-400/50 text-white/80 hover:text-gold-400 font-body font-medium px-7 py-3.5 rounded-full transition-all duration-300"
              >
                Our Story
              </a>
            </div>
          </div>

          {/* Right column — visual card stack */}
          <div className="relative hidden lg:block">
            {/* Background card */}
            <div
              className="absolute top-6 right-6 w-full h-full rounded-3xl border border-white/5"
              style={{ background: "rgba(255,255,255,0.02)", transform: "rotate(2deg)" }}
            />

            {/* Main card */}
            <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-navy-900">
              {/* Gradient header */}
              <div
                className="h-48 relative overflow-hidden"
                style={{
                  background: "linear-gradient(135deg, #0f1845 0%, #1a2660 50%, #0a0f2e 100%)",
                }}
              >
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage:
                      "radial-gradient(ellipse at 80% 50%, rgba(212,160,23,0.3) 0%, transparent 60%)",
                  }}
                />
                {/* Geometric lines */}
                <svg
                  className="absolute bottom-0 left-0 w-full"
                  viewBox="0 0 500 80"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0 80 L0 40 Q250 0 500 40 L500 80 Z"
                    fill="#0a0f2e"
                    opacity="0.4"
                  />
                </svg>
                <div className="absolute top-6 left-6">
                  <p className="text-gold-400 text-xs tracking-[0.2em] uppercase font-body font-medium mb-1">
                    JG University
                  </p>
                  <p className="text-white font-display text-xl font-semibold">
                    Class of 2026–27
                  </p>
                </div>
                {/* UGC badge */}
                <div className="absolute top-6 right-6 bg-gold-500/15 border border-gold-400/30 rounded-lg px-3 py-1.5">
                  <p className="text-gold-400 text-[10px] font-body font-semibold tracking-wider uppercase">
                    UGC Approved
                  </p>
                </div>
              </div>

              {/* Stats grid */}
              <div className="grid grid-cols-2 gap-px bg-white/5">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-navy-900 px-6 py-5 hover:bg-navy-800 transition-colors duration-200"
                  >
                    <p className="font-display text-3xl font-bold gold-text mb-0.5">
                      {stat.value}
                    </p>
                    <p className="text-white/50 text-xs font-body tracking-wide">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Bottom tag strip */}
              <div className="px-6 py-4 flex items-center justify-between border-t border-white/5">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-white/50 text-xs font-body">Applications open</span>
                </div>
                <span className="text-gold-400 text-xs font-body font-medium">
                  Est. 1965 Legacy
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats row — mobile */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-16 lg:hidden">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-display text-3xl font-bold gold-text">{stat.value}</p>
              <p className="text-white/50 text-xs font-body mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/30">
        <span className="text-[10px] font-body tracking-[0.2em] uppercase">Scroll</span>
        <ChevronDown size={14} className="animate-bounce" />
      </div>
    </section>
  );
}
