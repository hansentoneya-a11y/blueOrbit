import SectionLayout from "./section-layout";
import SectionHeader from "./section-header";
import { Send, Sparkles } from "lucide-react";
import { data } from "../data/data";

export default function ContactSection() {
  const { section, info } = data.contactPage;

  return (
    <SectionLayout className="relative">
      <SectionHeader
        subtitle={section.subtitle}
        title={section.title}
        description={section.description}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start relative z-10">
        {/* Left Column: Contact Cards */}
        <div className="lg:col-span-1 space-y-6">
          {info.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.id}
                href={item.link}
                className="flex items-start p-6 rounded-2xl bg-secondary/20 border border-white/5 hover:bg-secondary/40 hover:border-primary/30 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-background border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-300 shadow-lg">
                  <Icon
                    size={20}
                    className="text-white/70 group-hover:text-white transition-colors"
                  />
                </div>
                <div className="ml-5">
                  <h3 className="font-bold text-white text-lg mb-1 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-white/60 text-sm mb-2">{item.value}</p>
                  <p className="text-xs text-muted font-medium bg-white/5 inline-block px-2 py-1 rounded-md">
                    {item.subtext}
                  </p>
                </div>
              </a>
            );
          })}

          {/* Social Proof Badge */}
          <div className="relative p-8 rounded-3xl overflow-hidden mt-8 group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent opacity-90 transition-opacity"></div>
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/20 blur-3xl rounded-full"></div>

            <div className="relative z-10 text-white">
              <Sparkles className="mb-4 text-white/80" size={24} />
              <h4 className="font-bold text-2xl mb-2">Ready to scale?</h4>
              <p className="text-white/80 text-sm leading-relaxed">
                Join 500+ forward-thinking companies transforming their digital
                presence.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="lg:col-span-2">
          <form className="relative bg-secondary/30 backdrop-blur-xl rounded-[2rem] p-8 md:p-12 border border-white/10 shadow-2xl">
            {/* Form Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[80px] rounded-full pointer-events-none"></div>

            <div className="grid grid-cols-1  gap-6 mb-8 relative z-10">
              {/* Inputs */}
              {[
                { label: "Full Name", type: "text", placeholder: "John Doe" },
                {
                  label: "Email Address",
                  type: "email",
                  placeholder: "john@company.com",
                },
                {
                  label: "Phone (Optional)",
                  type: "tel",
                  placeholder: "+1 (555) 000-0000",
                },
              ].map((field, i) => (
                <div key={i} className="space-y-2">
                  <label className="text-xs font-bold text-muted uppercase tracking-wider ml-1">
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    className="w-full px-5 py-4 rounded-xl bg-background/50 border border-white/10 text-white placeholder:text-white/20 focus:bg-background focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                  />
                </div>
              ))}

              {/* Subject Select */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-muted uppercase tracking-wider ml-1">
                  Subject
                </label>
                <div className="relative">
                  <select className="w-full px-5 py-4 rounded-xl bg-background/50 border border-white/10 text-white focus:bg-background focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all outline-none appearance-none cursor-pointer">
                    <option>General Inquiry</option>
                    <option>Project Proposal</option>
                    <option>Career Opportunity</option>
                    <option>Other</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/50">
                    ▼
                  </div>
                </div>
              </div>
            </div>

            {/* Full Width Inputs */}
            {[{ label: "Company Name", placeholder: "Company Ltd." }].map(
              (field, i) => (
                <div key={i} className="space-y-2 mb-8 relative z-10">
                  <label className="text-xs font-bold text-muted uppercase tracking-wider ml-1">
                    {field.label}
                  </label>
                  <input
                    type="text"
                    placeholder={field.placeholder}
                    className="w-full px-5 py-4 rounded-xl bg-background/50 border border-white/10 text-white placeholder:text-white/20 focus:bg-background focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                  />
                </div>
              )
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 relative z-10">
              <div className="space-y-2">
                <label className="text-xs font-bold text-muted uppercase tracking-wider ml-1">
                  Company Size
                </label>
                <div className="relative">
                  <select className="w-full px-5 py-4 rounded-xl bg-background/50 border border-white/10 text-white focus:bg-background focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all outline-none appearance-none cursor-pointer">
                    <option>2-10 Employees</option>
                    <option>11-50 Employees</option>
                    <option>51-100 Employees</option>
                    <option>100+ Employees</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/50">
                    ▼
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-muted uppercase tracking-wider ml-1">
                  Service Interest
                </label>
                <div className="relative">
                  <select className="w-full px-5 py-4 rounded-xl bg-background/50 border border-white/10 text-white focus:bg-background focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all outline-none appearance-none cursor-pointer">
                    {data.services.map((service) => (
                      <option key={service.id}>{service.title}</option>
                    ))}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/50">
                    ▼
                  </div>
                </div>
              </div>
            </div>

            {/* Message */}
            <div className="space-y-2 mb-10 relative z-10">
              <label className="text-xs font-bold text-muted uppercase tracking-wider ml-1">
                Message
              </label>
              <textarea
                rows="4"
                placeholder="Tell us about your goals..."
                className="w-full px-5 py-4 rounded-xl bg-background/50 border border-white/10 text-white placeholder:text-white/20 focus:bg-background focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all outline-none resize-none"
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="relative z-10 w-full md:w-auto px-10 py-4 bg-primary text-white font-bold rounded-xl hover:bg-accent transition-all hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/25 flex items-center justify-center gap-3 group"
            >
              <span>Send Message</span>
              <Send
                size={18}
                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
              />
            </button>
          </form>
        </div>
      </div>
    </SectionLayout>
  );
}
