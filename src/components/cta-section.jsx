import { ArrowRight, Mail } from "lucide-react";
import SectionLayout from "./section-layout";
import { Link } from "react-router-dom";

export default function CTASection() {
  return (
    <SectionLayout className="relative py-32 overflow-hidden" fullWidth>
      {/* Intense Background */}
      <div className="absolute inset-0 bg-background">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.15)_0,transparent_70%)]"></div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
        <h2 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tighter">
          Ready to scale your <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary animate-gradient bg-300%">
            Digital Presence?
          </span>
        </h2>

        <p className="text-xl text-muted mb-12 max-w-2xl mx-auto">
          Join 500+ companies that have transformed their business with our
          strategic digital solutions.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link
            to="/contact-us"
            className="w-full sm:w-auto px-10 py-5 bg-white text-background rounded-2xl font-bold text-lg hover:scale-105 transition-transform shadow-[0_0_40px_rgba(255,255,255,0.3)] flex items-center justify-center gap-3"
          >
            Start a Project
            <ArrowRight size={20} />
          </Link>

          <Link
            to="/service"
            className="w-full sm:w-auto px-10 py-5 bg-transparent border border-white/20 text-white rounded-2xl font-bold text-lg hover:bg-white/10 transition-all flex items-center justify-center gap-3"
          >
            <Mail size={20} />
            Contact Sales
          </Link>
        </div>

        <div className="mt-16 flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm font-medium text-muted/60">
          <span className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
            Free Consultation
          </span>
          <span className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
            No Strings Attached
          </span>
          <span className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
            24h Response Time
          </span>
        </div>
      </div>
    </SectionLayout>
  );
}
