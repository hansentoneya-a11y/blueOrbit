import { ChevronRight, Home } from "lucide-react";
import { Link } from "react-router-dom";

export default function PageHeader({ title, breadcrumb }) {
  return (
    <div className="relative pt-40 pb-24 overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-background z-0">
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]"></div>

        {/* Glow Effects */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight">
          {title}
        </h1>

        <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-secondary/30 backdrop-blur-md border border-white/10 hover:border-primary/30 transition-colors">
          <Link
            to="/"
            className="text-white/60 hover:text-white transition-colors flex items-center gap-2 text-sm"
          >
            <Home size={14} />
            Home
          </Link>
          <ChevronRight size={14} className="text-white/20" />
          <span className="text-primary font-medium text-sm">
            {breadcrumb || title}
          </span>
        </div>
      </div>
    </div>
  );
}
