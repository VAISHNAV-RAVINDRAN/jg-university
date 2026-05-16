import { ArrowRight, Phone, Mail, MapPin } from "lucide-react";

export default function CTA() {
  return (
    <section id="contact" className="relative py-28 bg-navy-950 overflow-hidden">
      {/* Gold ambient glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, rgba(212,160,23,0.12) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Main CTA block */}
        <div className="relative rounded-3xl border border-gold-500/20 overflow-hidden text-center px-8 py-20 mb-20 reveal"
          style={{
            background: "linear-gradient(135deg, rgba(15,24,69,0.8) 0%, rgba(26,38,96,0.5) 50%, rgba(10,15,46,0.8) 100%)",
          }}
        >
          {/* Top accent line */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500 to-transparent" />
          {/* Bottom accent line */}
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

          {/* Corner decorations */}
          <div className="absolute top-6 left-6 w-12 h-12 border-l-2 border-t-2 border-gold-500/30 rounded-tl-lg" />
          <div className="absolute top-6 right-6 w-12 h-12 border-r-2 border-t-2 border-gold-500/30 rounded-tr-lg" />
          <div className="absolute bottom-6 left-6 w-12 h-12 border-l-2 border-b-2 border-gold-500/30 rounded-bl-lg" />
          <div className="absolute bottom-6 right-6 w-12 h-12 border-r-2 border-b-2 border-gold-500/30 rounded-br-lg" />

          <div className="relative z-10 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 border border-gold-500/30 bg-gold-500/8 rounded-full px-4 py-1.5 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse" />
              <span className="text-gold-400 text-xs font-body font-medium tracking-widest uppercase">
                Limited Seats Available
              </span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.08] mb-6">
              Your future begins
              <br />
              with a{" "}
              <em className="not-italic gold-text">single step</em>
            </h2>

            <p className="font-body text-white/55 text-lg leading-relaxed mb-10">
              Join a university where your ambition is the only prerequisite.
              Applications for 2026–27 are open across all programmes.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="mailto:admissions@jguni.in"
                className="group inline-flex items-center gap-2.5 bg-gold-500 hover:bg-gold-400 text-navy-950 font-body font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-xl hover:shadow-gold-500/30 hover:-translate-y-0.5"
              >
                Apply for Admission
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="tel:+917966000000"
                className="inline-flex items-center gap-2 border border-white/20 hover:border-gold-400/50 text-white/80 hover:text-gold-400 font-body font-medium px-8 py-4 rounded-full transition-all duration-300"
              >
                <Phone size={15} />
                Speak to Admissions
              </a>
            </div>
          </div>
        </div>

        {/* Contact info strip */}
        <div className="grid sm:grid-cols-3 gap-6 reveal delay-200">
          {[
            {
              Icon: Mail,
              label: "Email Us",
              value: "admissions@jguni.in",
              href: "mailto:admissions@jguni.in",
            },
            {
              Icon: Phone,
              label: "Call Admissions",
              value: "+91 79 6600 0000",
              href: "tel:+917966000000",
            },
            {
              Icon: MapPin,
              label: "Visit Campus",
              value: "Ahmedabad, Gujarat, India",
              href: "#",
            },
          ].map(({ Icon, label, value, href }) => (
            <a
              key={label}
              href={href}
              className="group flex items-center gap-4 p-6 rounded-2xl border border-white/8 bg-navy-900/40 hover:border-gold-500/25 hover:bg-navy-900/70 transition-all duration-300"
            >
              <div className="w-11 h-11 rounded-xl bg-navy-800 border border-white/10 group-hover:border-gold-500/30 flex items-center justify-center shrink-0 transition-all duration-300">
                <Icon size={18} className="text-gold-400" />
              </div>
              <div>
                <p className="font-body text-white/40 text-xs mb-0.5">{label}</p>
                <p className="font-body text-white text-sm font-medium">{value}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
