import React from "react";
import { Link } from "react-router-dom";
import { Check, Zap, ArrowRight, Sparkles } from "lucide-react";
import SectionLayout from "./section-layout";
import SectionHeader from "./section-header";
import { data } from "../data/data";

export default function PricingSection() {
  const { header, tiers } = data.pricing;

  return (
    <SectionLayout className="relative">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl max-h-[800px] bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>

      <SectionHeader
        subtitle={header.subtitle}
        title={header.title}
        description={header.description}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10 items-stretch">
        {tiers.map((tier) => (
          <div
            key={tier.id}
            className={`
              relative flex flex-col p-8 rounded-[2rem] transition-all duration-500 group
              ${
                tier.isPopular
                  ? "bg-secondary/60 backdrop-blur-2xl border-2 border-primary/50 shadow-[0_0_40px_rgba(59,130,246,0.3)] z-10 scale-105"
                  : "bg-secondary/20 backdrop-blur-xl border border-white/5 hover:bg-secondary/40 hover:border-white/10"
              }
            `}
          >
            {/* Popular Badge */}
            {tier.isPopular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-accent text-white px-6 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest flex items-center shadow-lg shadow-primary/40 ring-4 ring-background">
                <Sparkles size={12} className="mr-2" />
                Most Popular
              </div>
            )}

            {/* Header */}
            <div className="mb-8 border-b border-white/10 pb-8">
              <h3 className={`text-xl font-bold mb-2 text-white`}>
                {tier.name}
              </h3>
              <p className="text-sm text-muted mb-6 h-10">{tier.description}</p>
              <div className="flex items-baseline">
                <span className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white to-white/60">
                  {tier.price === "Custom" ? "" : "$"}
                  {tier.price}
                </span>
                <span className="ml-2 text-sm text-muted font-medium uppercase">
                  {tier.period}
                </span>
              </div>
            </div>

            {/* Features List */}
            <ul className="flex-1 space-y-5 mb-10">
              {tier.features.map((feature, idx) => (
                <li key={idx} className="flex items-start group/item">
                  <div
                    className={`
                    mt-0.5 w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mr-3 transition-colors
                    ${
                      tier.isPopular
                        ? "bg-primary text-white"
                        : "bg-white/10 text-white group-hover:bg-primary/20 group-hover:text-primary"
                    }
                  `}
                  >
                    <Check size={12} strokeWidth={3} />
                  </div>
                  <span className="text-sm text-white/80 group-hover/item:text-white transition-colors">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            {/* CTA Button */}
            <Link
              to="/contact-us"
              className={`
                w-full py-4 rounded-xl font-bold text-center transition-all duration-300 flex items-center justify-center gap-2
                ${
                  tier.isPopular
                    ? "bg-primary text-white hover:bg-white hover:text-background hover:shadow-lg hover:shadow-primary/50"
                    : "bg-white/5 border border-white/10 text-white hover:bg-white hover:text-background"
                }
              `}
            >
              {tier.buttonText}
              <ArrowRight size={18} />
            </Link>
          </div>
        ))}
      </div>

      {/* Trust Indicator */}
      <div className="mt-20 text-center border-t border-white/5 pt-10">
        <p className="text-muted text-sm mb-6 uppercase tracking-widest font-semibold">
          Trusted by innovative teams at
        </p>
        <div className="flex flex-wrap justify-center gap-12 opacity-30">
          {/* Simple text placeholders styled to look like logos */}
          {["ACME Corp", "GlobalTech", "Nebula", "Circle"].map((logo, i) => (
            <span
              key={i}
              className="text-xl font-black text-white hover:text-primary transition-colors cursor-default"
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
    </SectionLayout>
  );
}
