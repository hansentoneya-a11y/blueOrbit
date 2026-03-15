import SectionLayout from "./section-layout";
import { data } from "../data/data";

export default function IdentitySection() {
  return (
    <SectionLayout className="relative">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
        {data.about.identity.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={index}
              className="group relative p-8 rounded-[2rem] bg-secondary/20 border border-white/5 hover:bg-secondary/40 hover:border-primary/30 transition-all duration-500 hover:-translate-y-2 overflow-hidden"
            >
              {/* Internal Glow Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-background border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-primary/50 transition-all duration-300 shadow-lg">
                  <Icon
                    size={26}
                    className="text-white group-hover:text-primary transition-colors"
                  />
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>

                <p className="text-muted text-sm leading-relaxed border-t border-white/5 pt-4 group-hover:border-white/10 transition-colors">
                  {item.description}
                </p>
              </div>

              {/* Decorative Corner */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-white/5 to-transparent rounded-bl-[2rem] opacity-50 group-hover:opacity-100 transition-opacity"></div>
            </div>
          );
        })}
      </div>
    </SectionLayout>
  );
}
