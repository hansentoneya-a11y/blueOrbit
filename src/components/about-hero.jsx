import SectionLayout from "./section-layout";
import { Zap, ArrowUpRight } from "lucide-react";
import { data } from "../data/data";
import contactInfo from "../data/contactInfo";

export default function AboutHero() {
  const { hero } = data.about;

  return (
    <SectionLayout className="relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] -z-10 animate-pulse"></div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Text Content */}
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/30 bg-accent/10 mb-8 backdrop-blur-md">
            <Zap size={14} className="text-accent" />
            <span className="text-accent text-xs font-bold uppercase tracking-widest">
              {hero.subtitle}
            </span>
          </div>

          <h2 className="text-5xl md:text-6xl font-bold text-white mb-8 leading-tight tracking-tight">
            We are{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              {contactInfo.companyNameShort}
            </span>
            <br />
            <span className="text-white/60">{hero.title}</span>
          </h2>

          <p className="text-lg text-muted mb-10 leading-relaxed border-l-2 border-white/10 pl-6">
            {hero.description}
          </p>

          <div className="flex gap-12">
            {[
              { val: "10+", label: "Years Experience" },
              { val: "500+", label: "Projects Done" },
            ].map((stat, i) => (
              <div key={i}>
                <span className="block text-4xl font-bold text-white mb-1">
                  {stat.val}
                </span>
                <span className="text-sm font-medium text-primary uppercase tracking-wider">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Visual Composition */}
        <div className="relative">
          <div className="grid grid-cols-2 gap-4">
            {/* Column 1 */}
            <div className="space-y-4 translate-y-8">
              <div className="group relative overflow-hidden rounded-[2rem] border border-white/10">
                <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=600"
                  alt="Team"
                  className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-6 rounded-[2rem] bg-secondary/40 backdrop-blur-md border border-white/10 text-center">
                <p className="text-3xl font-bold text-white mb-1">98%</p>
                <p className="text-xs text-muted uppercase">Retention Rate</p>
              </div>
            </div>

            {/* Column 2 */}
            <div className="space-y-4">
              <div className="group relative h-80 overflow-hidden rounded-[2rem] border border-white/10">
                <img
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=600"
                  alt="Meeting"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 z-20">
                  <div className="flex items-center gap-2 text-white font-bold text-lg group-hover:text-accent transition-colors">
                    Join the team <ArrowUpRight size={18} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Element */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[80%] bg-accent/20 blur-[80px] -z-10 pointer-events-none"></div>
        </div>
      </div>
    </SectionLayout>
  );
}
