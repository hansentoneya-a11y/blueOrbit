import { Check, Sparkles, Zap } from "lucide-react";
import { data } from "../data/data";
import SectionLayout from "./section-layout";

export default function FeaturedServicesDeep() {
  return (
    <SectionLayout className="relative">
      <div className="space-y-32 relative z-10">
        {data.featuredServices.map((service, index) => {
          const isReversed = index % 2 === 1;

          return (
            <div
              key={index}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center`}
            >
              {/* Text Content */}
              <div className={isReversed ? "lg:order-2" : "lg:order-1"}>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/30 bg-accent/10 mb-6">
                  <Zap size={14} className="text-accent" />
                  <span className="text-accent text-xs font-bold uppercase tracking-widest">
                    {service.category}
                  </span>
                </div>

                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                  {service.title}
                </h2>

                <p className="text-lg text-muted mb-8 leading-relaxed">
                  {service.description}
                </p>

                <div className="space-y-6">
                  {service.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex gap-4 group">
                      <div className="mt-1 w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white text-primary transition-all duration-300">
                        <Check size={16} strokeWidth={3} />
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-lg mb-1 group-hover:text-primary transition-colors">
                          {benefit.title}
                        </h4>
                        <p className="text-sm text-muted">
                          {benefit.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Visual Side - Abstract Tech Representation */}
              <div
                className={`relative ${
                  isReversed ? "lg:order-1" : "lg:order-2"
                }`}
              >
                {/* Glow behind */}
                <div className="absolute inset-0 bg-primary/20 blur-[80px] rounded-full"></div>

                {/* Main Glass Container */}
                <div className="relative bg-secondary/40 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 shadow-2xl overflow-hidden group hover:border-primary/30 transition-all duration-500">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-b from-primary/10 to-transparent rounded-full blur-3xl"></div>

                  {/* Stat Highlight */}
                  <div className="relative z-10 text-center mb-10 p-6 rounded-2xl bg-white/5 border border-white/5">
                    <span className="block text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent mb-2">
                      {service.stat.value}
                    </span>
                    <span className="text-sm font-medium text-white/60 uppercase tracking-widest">
                      {service.stat.label}
                    </span>
                  </div>

                  {/* Grid of Micro-Stats */}
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { l: "Efficiency", v: "A+", c: "text-green-400" },
                      { l: "Speed", v: "<0.5s", c: "text-accent" },
                      { l: "Uptime", v: "99.9%", c: "text-primary" },
                      { l: "ROI", v: "3.5x", c: "text-white" },
                    ].map((item, i) => (
                      <div
                        key={i}
                        className="bg-background/50 rounded-xl p-4 border border-white/5 hover:bg-white/5 transition-colors"
                      >
                        <div className={`text-xl font-bold ${item.c} mb-1`}>
                          {item.v}
                        </div>
                        <div className="text-xs text-muted">{item.l}</div>
                      </div>
                    ))}
                  </div>

                  {/* Floating Elements Animation */}
                  <div className="absolute bottom-4 right-4 flex gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-white/20 animate-pulse"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-white/20 animate-pulse delay-75"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-white/20 animate-pulse delay-150"></div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </SectionLayout>
  );
}
