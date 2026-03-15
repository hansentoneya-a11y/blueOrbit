import { Sparkles } from "lucide-react";

export default function SectionHeader({
  subtitle,
  title,
  description,
  centered = true,
}) {
  return (
    <div className={`mb-20 ${centered ? "text-center max-w-3xl mx-auto" : ""}`}>
      {subtitle && (
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-md mb-6">
          <Sparkles size={14} className="text-primary" />
          <span className="text-primary text-xs font-bold uppercase tracking-widest">
            {subtitle}
          </span>
        </div>
      )}
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground mb-6 tracking-tight leading-[1.1]">
        {title}
      </h2>
      {description && (
        <p className="text-lg md:text-xl text-muted leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
