import { data } from "../data/data";
import SectionHeader from "./section-header";
import SectionLayout from "./section-layout";

export default function WhyUsSection() {
  return (
    <SectionLayout className="relative">
      {/* Background divider */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-secondary/30 pointer-events-none"></div>

      <div className="relative z-10">
        <SectionHeader
          subtitle="Why Choose Us"
          title="Driven by Results, Fueled by Passion"
          description="We are not just a service provider; we are your strategic partner in digital excellence."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {data.whyUs.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="group p-8 rounded-3xl bg-secondary/20 border border-white/5 hover:border-primary/50 hover:bg-secondary/40 transition-all duration-300 hover:-translate-y-2"
              >
                <div className="relative mb-8">
                  <div className="absolute -inset-2 bg-primary/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="relative w-16 h-16 rounded-2xl bg-secondary border border-white/10 flex items-center justify-center group-hover:border-primary/50 transition-colors">
                    <Icon
                      className="text-white group-hover:text-primary transition-colors"
                      size={32}
                    />
                  </div>
                  <div className="absolute -top-3 -right-3 w-8 h-8 bg-background rounded-full border border-white/10 flex items-center justify-center text-xs font-bold text-muted">
                    0{index + 1}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-muted leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>

        {/* Stats Strip */}
        <div className="rounded-[2rem] bg-gradient-to-r from-secondary to-secondary/50 border border-white/10 p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Projects Completed", value: "500+" },
              { label: "Happy Clients", value: "98%" },
              { label: "Years Experience", value: "10+" },
              { label: "Team Members", value: "25+" },
            ].map((stat, i) => (
              <div
                key={i}
                className="text-center md:text-left md:border-l md:border-white/10 md:pl-8 first:border-0 first:pl-0"
              >
                <div className="text-4xl md:text-5xl font-extrabold text-white mb-2 tracking-tight">
                  {stat.value}
                </div>
                <div className="text-accent font-medium uppercase tracking-wider text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionLayout>
  );
}
