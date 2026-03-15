import { data } from "../data/data";
import SectionHeader from "./section-header";
import SectionLayout from "./section-layout";
import { ArrowRight, Check } from "lucide-react";

export default function ServicesSection() {
  return (
    <SectionLayout className="bg-background">
      <SectionHeader
        subtitle="Our Expertise"
        title="Solutions for Scalable Growth"
        description="We combine creativity with technical expertise to deliver results that matter."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.services.map((service, index) => {
          const Icon = service.icon;
          // Span the first item to full width on large screens for a 'Bento' look
          const isFeatured = index === 0;

          return (
            <div
              key={service.id}
              className={`
                group relative p-8 rounded-[2rem] border border-white/5 bg-secondary/20 
                hover:bg-secondary/40 transition-all duration-500 overflow-hidden
                ${
                  isFeatured
                    ? "lg:col-span-2 lg:flex lg:items-center lg:gap-12"
                    : ""
                }
              `}
            >
              {/* Hover Gradient Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className={`relative z-10 ${isFeatured ? "lg:w-1/2" : ""}`}>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6 shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="text-white" size={28} />
                </div>

                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted leading-relaxed mb-6">
                  {service.description}
                </p>

                <ul className="space-y-3 mb-8">
                  {service.features.slice(0, 3).map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm text-foreground/80"
                    >
                      <div className="mt-0.5 p-0.5 rounded-full bg-primary/20 text-primary">
                        <Check size={10} strokeWidth={4} />
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button className="flex items-center text-sm font-bold text-white hover:text-accent transition-colors gap-2 group/btn">
                  Learn More
                  <ArrowRight
                    size={16}
                    className="group-hover/btn:translate-x-1 transition-transform"
                  />
                </button>
              </div>

              {/* Decorative graphic for featured item */}
              {isFeatured && (
                <div className="hidden lg:block relative flex-1 h-64 rounded-2xl overflow-hidden border border-white/10 bg-black/20">
                  <div className="absolute inset-0 bg-grid-white/5 [mask-image:linear-gradient(to_bottom,transparent,black)]"></div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-primary/40 blur-[50px] animate-pulse"></div>
                  {/* Mock UI elements */}
                  <div className="absolute top-6 left-6 right-6 bottom-6 border border-white/10 rounded-xl bg-secondary/50 backdrop-blur-sm p-4">
                    <div className="space-y-2">
                      <div className="h-2 w-2/3 bg-white/20 rounded"></div>
                      <div className="h-2 w-1/2 bg-white/10 rounded"></div>
                    </div>
                  </div>
                </div>
              )}

              {/* Corner accent for non-featured */}
              {!isFeatured && (
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-accent/5 rounded-full blur-3xl group-hover:bg-accent/10 transition-colors"></div>
              )}
            </div>
          );
        })}
      </div>
    </SectionLayout>
  );
}
