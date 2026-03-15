import SectionLayout from "./section-layout";
import { data } from "../data/data";
import { Link } from "react-router-dom";
import { ArrowUpRight, PlayCircle, Star } from "lucide-react";

export default function HeroSection() {
  return (
    <SectionLayout
      className="pt-0 pb-0 min-h-screen flex items-center relative overflow-hidden"
      fullWidth
    >
      {/* 1. Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"
          alt="Digital Background"
          className="w-full h-full object-cover"
        />
        {/* Dark Gradient Overlay to ensure text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/40"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
      </div>

      <div className="relative z-10 w-full max-w-[95rem] mx-auto px-4 sm:px-6 lg:px-8 pt-32 md:pt-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/20 bg-white/5 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
              <span className="text-sm font-medium text-white/80">
                Available for new projects
              </span>
            </div>

            <h1 className="text-5xl font-bold text-white leading-tight">
              {data.company.tagline.split(" ").slice(0, 2).join(" ")} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary animate-gradient bg-300%">
                {data.company.tagline.split(" ").slice(2).join(" ")}
              </span>
            </h1>

            <p className="text-xl text-white/60 max-w-lg leading-relaxed">
              {data.company.description}
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/contact-us"
                className="px-8 py-4 bg-primary text-white rounded-xl font-bold text-lg hover:bg-primary/90 hover:-translate-y-1 transition-all shadow-lg shadow-primary/25 flex items-center gap-2"
              >
                Get Started
                <ArrowUpRight size={20} />
              </Link>
              <Link
                to="/service"
                className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white border border-white/20 rounded-xl font-bold text-lg hover:bg-white/20 transition-all flex items-center gap-2"
              >
                <PlayCircle size={20} />
                View Work
              </Link>
            </div>

            <div className="pt-8 flex items-center gap-8 border-t border-white/10">
              <div>
                <div className="flex -space-x-3 mb-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full border-2 border-background bg-slate-700 overflow-hidden"
                    >
                      <img
                        src={`https://i.pravatar.cc/100?img=${i + 10}`}
                        alt="User"
                      />
                    </div>
                  ))}
                  <div className="w-10 h-10 rounded-full border-2 border-background bg-accent flex items-center justify-center text-xs font-bold text-white">
                    +2k
                  </div>
                </div>
                <p className="text-sm text-white/50">
                  Trusted by brands worldwide
                </p>
              </div>
              <div className="h-10 w-px bg-white/10"></div>
              <div>
                <div className="flex gap-1 text-yellow-400 mb-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="text-sm text-white/50">4.9/5 Average Rating</p>
              </div>
            </div>
          </div>

          {/* Right: Floating Glass Cards (Visuals) */}
          <div className="hidden lg:block relative h-[600px] perspective-1000">
            {/* Abstract decorative blobs */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/30 rounded-full blur-[100px] animate-pulse"></div>

            {/* Main Floating Card */}
            <div className="absolute top-10 right-10 w-80 bg-secondary/80 backdrop-blur-2xl border border-white/20 p-6 rounded-3xl shadow-2xl transform rotate-y-12 hover:rotate-0 transition-all duration-700 z-20">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <p className="text-sm text-muted-foreground">Total Revenue</p>
                  <h3 className="text-3xl font-bold text-white">$124,500</h3>
                </div>
                <div className="bg-green-500/20 text-green-400 text-xs font-bold px-2 py-1 rounded-lg">
                  +14%
                </div>
              </div>
              <div className="space-y-3">
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full w-[70%] bg-primary"></div>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full w-[45%] bg-accent"></div>
                </div>
              </div>
            </div>

            {/* Secondary Card */}
            <div className="absolute bottom-20 left-10 w-72 bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-3xl shadow-2xl transform -rotate-6 hover:rotate-0 transition-all duration-700 z-10">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center text-accent">
                  <ArrowUpRight />
                </div>
                <div>
                  <p className="text-white font-bold">Growth</p>
                  <p className="text-xs text-white/50">Analytics Report</p>
                </div>
              </div>
              <div className="grid grid-cols-4 gap-2 items-end h-24">
                {[40, 70, 45, 90].map((h, i) => (
                  <div
                    key={i}
                    style={{ height: `${h}%` }}
                    className="bg-gradient-to-t from-accent to-primary/50 rounded-t-md w-full opacity-80 hover:opacity-100 transition-opacity"
                  ></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionLayout>
  );
}
