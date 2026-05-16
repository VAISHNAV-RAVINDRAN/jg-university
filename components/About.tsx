import { Award, Users, Globe, BookOpen } from "lucide-react";

const pillars = [
  {
    Icon: Award,
    title: "Academic Excellence",
    desc: "UGC-approved programmes built on 58 years of educational legacy through the ASIA Charitable Trust.",
  },
  {
    Icon: Globe,
    title: "Global Curriculum",
    desc: "Industry-relevant syllabi co-crafted with global partners and Fortune 500 corporations.",
  },
  {
    Icon: Users,
    title: "Mentorship-Driven",
    desc: "One-to-one faculty mentoring that guides students from classroom to career milestones.",
  },
  {
    Icon: BookOpen,
    title: "Research & Innovation",
    desc: "Active doctoral programmes across commerce, computing, management, law, and interdisciplinary sciences.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 bg-navy-950 overflow-hidden">
      {/* Subtle background element */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(212,160,23,0.07) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-4 reveal">
          <span className="h-px w-10 bg-gold-500" />
          <span className="text-gold-400 text-xs font-body font-medium tracking-[0.2em] uppercase">
            About JG University
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left — editorial text block */}
          <div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-white leading-[1.1] mb-6 reveal delay-100">
              Education that moves
              <br />
              <em className="not-italic gold-text">beyond the textbook</em>
            </h2>
            <p className="font-body text-white/55 text-lg leading-relaxed mb-5 reveal delay-200">
              Founded under the ASIA Charitable Trust — a 58-year institution managing
              17 colleges and 3 schools — JG University was built for a generation that
              refuses to learn within limits. We are a new-age, tech-driven university
              where every programme evolves in step with industry demand.
            </p>
            <p className="font-body text-white/55 leading-relaxed mb-8 reveal delay-300">
              Our pedagogy blends cognitive knowledge with hands-on experience, preparing
              students not just for employment, but for leadership. We equip knowledge
              seekers with the skills, values, and confidence to become global change leaders.
            </p>

            {/* Horizontal divider detail */}
            <div className="flex items-center gap-4 reveal delay-400">
              <div className="h-12 w-px bg-gold-500/40" />
              <div>
                <p className="text-white font-display font-semibold text-lg">
                  "Excellence is a matter of choice."
                </p>
                <p className="text-white/40 text-sm font-body mt-0.5">
                  — JG University Charter
                </p>
              </div>
            </div>
          </div>

          {/* Right — pillar cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {pillars.map(({ Icon, title, desc }, i) => (
              <div
                key={title}
                className={`reveal delay-${(i + 1) * 100} group p-6 rounded-2xl border border-white/8 bg-navy-900/50 hover:border-gold-500/30 hover:bg-navy-800/60 transition-all duration-300 cursor-default`}
              >
                <div className="w-10 h-10 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center mb-4 group-hover:bg-gold-500/20 transition-colors duration-300">
                  <Icon size={18} className="text-gold-400" />
                </div>
                <h3 className="font-body font-semibold text-white text-sm mb-2">{title}</h3>
                <p className="font-body text-white/45 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
