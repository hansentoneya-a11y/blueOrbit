import { useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { data } from "../data/data";
import SectionHeader from "./section-header";
import SectionLayout from "./section-layout";

export default function TestimonialSection() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((current + 1) % data.testimonials.length);
  const prev = () =>
    setCurrent(
      (current - 1 + data.testimonials.length) % data.testimonials.length
    );

  const testimonial = data.testimonials[current];

  return (
    <SectionLayout className="relative">
      <SectionHeader
        subtitle="Client Feedback"
        title="Trusted by Industry Leaders"
        description="See what our partners have to say about our collaboration."
      />

      <div className="max-w-5xl mx-auto relative">
        {/* Glow behind main card */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-primary/20 blur-[100px] rounded-full"></div>

        {/* Main Card */}
        <div className="relative z-10 bg-secondary/40 backdrop-blur-xl border border-white/10 rounded-[3rem] p-8 md:p-16 text-center shadow-2xl">
          <div className="absolute top-8 left-8 text-primary/20">
            <Quote size={64} fill="currentColor" />
          </div>

          <div className="flex justify-center gap-1 mb-8">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className="text-yellow-500 fill-yellow-500"
                size={24}
              />
            ))}
          </div>

          <blockquote className="text-2xl md:text-4xl font-medium text-white leading-tight mb-12">
            "{testimonial.quote}"
          </blockquote>

          <div className="flex flex-col items-center">
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-primary to-accent p-1 mb-4">
              <div className="w-full h-full rounded-full bg-secondary flex items-center justify-center text-2xl font-bold text-white uppercase">
                {testimonial.author.charAt(0)}
              </div>
            </div>
            <h4 className="text-xl font-bold text-white">
              {testimonial.author}
            </h4>
            <p className="text-primary">{testimonial.position}</p>
            <p className="text-sm text-muted mt-1">{testimonial.company}</p>
          </div>

          {/* Navigation Buttons (Absolute centered on sides) */}
          <button
            onClick={prev}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-background/50 backdrop-blur-md border border-white/10 text-white flex items-center justify-center hover:bg-primary hover:border-primary transition-all md:-left-6"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={next}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-background/50 backdrop-blur-md border border-white/10 text-white flex items-center justify-center hover:bg-primary hover:border-primary transition-all md:-right-6"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-12">
          {data.testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === current
                  ? "w-8 bg-primary"
                  : "w-2 bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>
    </SectionLayout>
  );
}
