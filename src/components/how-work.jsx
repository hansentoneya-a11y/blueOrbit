import { Link } from "react-router-dom";
import { data } from "../data/data";
import SectionHeader from "./section-header";
import SectionLayout from "./section-layout";
import { ArrowRight, ChevronRight } from "lucide-react";

export default function HowWeWorkSection() {
  return (
    <SectionLayout className="relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"></div>

      <div className="relative z-10">
        <SectionHeader
          subtitle="Our Process"
          title="From Concept to Reality"
          description="A proven streamlined methodology designed to minimize friction and maximize results."
        />

        <div className="relative max-w-6xl mx-auto mt-20">
          {/* Glowing Connection Line (Desktop) */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-0.5 bg-white/10">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary to-transparent w-1/2 animate-shimmer"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {data.process.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="relative group pt-10 lg:pt-0">
                  {/* Step Number Badge - Floats on line */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 lg:top-16 lg:-translate-y-1/2 w-10 h-10 rounded-full bg-background border-2 border-primary shadow-[0_0_20px_rgba(59,130,246,0.5)] flex items-center justify-center z-20 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-primary font-bold text-sm">
                      0{index + 1}
                    </span>
                  </div>

                  {/* Card Content */}
                  <div className="mt-8 lg:mt-24 min-h-[280px] p-8 rounded-3xl bg-secondary/20 border border-white/5 backdrop-blur-sm hover:bg-secondary/40 hover:border-primary/30 transition-all duration-500 group-hover:-translate-y-2">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-transparent flex items-center justify-center mb-6 text-white group-hover:text-primary transition-colors border border-white/10">
                      <Icon size={28} />
                    </div>

                    <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-muted text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <div className="mt-32 p-1 rounded-3xl bg-gradient-to-r from-white/5 via-primary/20 to-white/5">
            <div className="bg-background/80 backdrop-blur-xl rounded-[1.3rem] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-center md:text-left">
                <h3 className="text-2xl font-bold text-white mb-2">
                  Ready to start your journey?
                </h3>
                <p className="text-muted">
                  Book a free consultation call to discuss your project.
                </p>
              </div>
              <Link
                to="/contact-us"
                className="px-8 py-4 bg-primary text-white rounded-xl font-bold hover:bg-accent transition-all shadow-lg shadow-primary/20 flex items-center gap-2 whitespace-nowrap"
              >
                Start Now
                <ChevronRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </SectionLayout>
  );
}
