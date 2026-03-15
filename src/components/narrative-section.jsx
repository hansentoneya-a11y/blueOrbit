import SectionLayout from "./section-layout";
import SectionHeader from "./section-header";
import { data } from "../data/data";

export default function NarrativeSection() {
  return (
    <SectionLayout className="relative">
      <SectionHeader
        subtitle="The Vision"
        title="Driving Future Growth"
        description="We don't just follow trends; we set the pace for what's next in digital marketing."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
        {data.about.narrative.map((item, index) => (
          <div key={index} className="relative group h-full">
            {/* Glass Card */}
            <div className="bg-secondary/20 backdrop-blur-md rounded-3xl p-10 h-full border border-white/5 overflow-hidden hover:bg-secondary/40 hover:border-primary/30 transition-all duration-500 hover:-translate-y-2">
              {/* Giant Background Number */}
              <div className="absolute -right-4 -bottom-8 text-[12rem] font-black text-white/[0.02] group-hover:text-primary/[0.05] transition-colors leading-none select-none pointer-events-none">
                0{index + 1}
              </div>

              {/* Decorative gradient line */}
              <div className="w-12 h-1 bg-gradient-to-r from-primary to-accent rounded-full mb-8"></div>

              <div className="relative z-10">
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-muted leading-relaxed text-sm md:text-base">
                  {item.title === "Our Story" && (
                    <span className="font-bold text-white">
                      {data.company.name}
                    </span>
                  )}
                  {item.content}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionLayout>
  );
}
