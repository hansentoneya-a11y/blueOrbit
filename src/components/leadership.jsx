import { Mail, Phone, Quote } from "lucide-react";
import SectionLayout from "./section-layout";
import { data } from "../data/data";

export default function LeadershipSection() {
  const { leadership } = data.about;

  return (
    <SectionLayout>
      <div className="max-w-4xl mx-auto relative">
        {/* Abstract Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/20 blur-[100px] rounded-full -z-10"></div>

        <div className="bg-secondary/40 backdrop-blur-2xl rounded-[3rem] p-10 md:p-16 shadow-2xl border border-white/10 relative overflow-hidden text-center">
          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>

          <div className="relative inline-block mb-8">
            <div className="absolute inset-0 bg-primary/30 blur-xl rounded-full"></div>
            <div className="relative w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-white shadow-lg">
              <Quote size={32} fill="currentColor" />
            </div>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">
            {leadership.name}
          </h2>
          <p className="text-lg text-primary font-medium tracking-wide uppercase mb-8">
            {leadership.position}
          </p>

          <div className="relative max-w-2xl mx-auto mb-12">
            <p className="text-xl text-white/80 leading-relaxed font-light italic">
              "{leadership.bio}"
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={`mailto:${leadership.contact.email}`}
              className="flex items-center gap-3 px-6 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-white transition-all group"
            >
              <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center text-primary group-hover:text-white group-hover:bg-primary transition-colors">
                <Mail size={16} />
              </div>
              <span className="font-medium text-sm">
                {leadership.contact.email}
              </span>
            </a>

            <a
              href={`tel:${leadership.contact.phone}`}
              className="flex items-center gap-3 px-6 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-white transition-all group"
            >
              <div className="w-8 h-8 bg-accent/20 rounded-lg flex items-center justify-center text-accent group-hover:text-white group-hover:bg-accent transition-colors">
                <Phone size={16} />
              </div>
              <span className="font-medium text-sm">
                {leadership.contact.phone}
              </span>
            </a>
          </div>
        </div>
      </div>
    </SectionLayout>
  );
}
