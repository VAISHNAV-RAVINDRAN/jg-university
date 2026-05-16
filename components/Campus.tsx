import { Wifi, FlaskConical, Building2, Trophy, Laptop, BookMarked } from "lucide-react";

const features = [
  {
    Icon: Laptop,
    title: "Smart Tech Infrastructure",
    desc: "State-of-the-art computer labs, AI research clusters, and high-speed campus connectivity.",
  },
  {
    Icon: FlaskConical,
    title: "Research Laboratories",
    desc: "Dedicated labs for forensics, biotechnology, quantum computing, and cybersecurity research.",
  },
  {
    Icon: Building2,
    title: "Modern Campus",
    desc: "Purpose-built facilities including auditoriums, collaboration spaces, and innovation hubs.",
  },
  {
    Icon: Trophy,
    title: "95% Placement Record",
    desc: "Robust corporate connections drive outstanding placement outcomes year after year.",
  },
  {
    Icon: Wifi,
    title: "Digital-First Learning",
    desc: "Hybrid classrooms, LMS platforms, and live industry case studies integrated into every course.",
  },
  {
    Icon: BookMarked,
    title: "Global Certifications",
    desc: "Programmes designed with international standards — including B.Com (Hons) with ACCA accreditation.",
  },
];

export default function Campus() {
  return (
    <section id="campus" className="relative py-16 bg-navy-950 overflow-hidden">
      {/* Subtle ambient glow — bottom left */}
      <div
        className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(212,160,23,0.06) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left heading */}
          <div>
            <div className="flex items-center gap-3 mb-4 reveal">
              <span className="h-px w-10 bg-gold-500" />
              <span className="text-gold-400 text-xs font-body font-medium tracking-[0.2em] uppercase">
                Campus & Strengths
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-white leading-[1.1] mb-6 reveal delay-100">
              An environment built
              <br />
              for{" "}
              <em className="not-italic gold-text">deep learning</em>
            </h2>
            <p className="font-body text-white/50 leading-relaxed mb-8 reveal delay-200">
              JG University's campus is designed as a living ecosystem — where
              infrastructure, mentorship, and industry connections come together
              to fuel your growth at every step.
            </p>

            {/* Number highlights */}
            <div className="flex gap-8 reveal delay-300">
              <div>
                <p className="font-display text-4xl font-bold gold-text">17</p>
                <p className="text-white/40 text-sm font-body mt-1">Affiliated colleges</p>
              </div>
              <div className="w-px bg-white/10" />
              <div>
                <p className="font-display text-4xl font-bold gold-text">3</p>
                <p className="text-white/40 text-sm font-body mt-1">Schools operated</p>
              </div>
              <div className="w-px bg-white/10" />
              <div>
                <p className="font-display text-4xl font-bold gold-text">58+</p>
                <p className="text-white/40 text-sm font-body mt-1">Years of trust</p>
              </div>
            </div>
          </div>

          {/* Right — feature list */}
          <div className="flex flex-col gap-4">
            {features.map(({ Icon, title, desc }, i) => (
              <div
                key={title}
                className="reveal group flex items-start gap-5 p-6 rounded-2xl border border-white/8 bg-navy-900/40 hover:border-gold-500/25 hover:bg-navy-900/70 transition-all duration-300"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="shrink-0 w-11 h-11 rounded-xl bg-navy-800 border border-white/10 flex items-center justify-center group-hover:border-gold-500/30 group-hover:bg-navy-700 transition-all duration-300">
                  <Icon size={18} className="text-gold-400" />
                </div>
                <div>
                  <h3 className="font-body font-semibold text-white text-sm mb-1.5">{title}</h3>
                  <p className="font-body text-white/45 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}