import { Link } from "react-router-dom";
import { data } from "../data/data";
import contactInfo from "../data/contactInfo";
import { Building2, User, Mail, Phone, MapPin, ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-background border-t border-white/5 relative overflow-hidden pt-24 pb-12">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
      <div className="absolute -top-[200px] left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {/* Brand Column */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2 group">
              <img
                src="logo.png"
                alt="Logo"
                className="w-auto h-20 rounded-lg"
              />
            </Link>
            <p className="text-muted text-sm leading-relaxed max-w-xs">
              {contactInfo.description}
            </p>
          </div>

          {/* Navigation Columns */}
          {[
            { title: "Explore", links: data.navigation },
            { title: "Legal", links: data.footer.quickLinks },
          ].map((col, idx) => (
            <div key={idx}>
              <h3 className="font-bold text-white mb-6 text-sm uppercase tracking-wider">
                {col.title}
              </h3>
              <ul className="space-y-3">
                {col.links.map((item) => (
                  <li key={item.name}>
                    <Link
                      to={item.path}
                      className="text-muted hover:text-white transition-colors flex items-center group text-sm"
                    >
                      <ArrowRight
                        size={14}
                        className="mr-2 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 text-primary transition-all duration-300"
                      />
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-white mb-6 text-sm uppercase tracking-wider">
              Contact
            </h3>
            <div className="space-y-5 text-sm">
              {[
                { icon: Building2, text: contactInfo.companyName, href: null },
                { icon: User, text: contactInfo.contactPerson, href: null },
                {
                  icon: Mail,
                  text: contactInfo.email,
                  href: `mailto:${contactInfo.email}`,
                },
                {
                  icon: Phone,
                  text: contactInfo.phone,
                  href: `tel:${contactInfo.phone}`,
                },
                { icon: MapPin, text: contactInfo.address, href: null },
              ].map((item, i) => {
                const Content = (
                  <div className="flex items-start gap-3 group">
                    <div className="mt-0.5 w-5 h-5 rounded flex items-center justify-center text-muted group-hover:text-primary transition-colors">
                      <item.icon size={18} />
                    </div>
                    <span className="text-muted group-hover:text-white transition-colors leading-relaxed">
                      {item.text}
                    </span>
                  </div>
                );
                return item.href ? (
                  <a key={i} href={item.href} className="block">
                    {Content}
                  </a>
                ) : (
                  <div key={i}>{Content}</div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-muted text-xs text-center md:text-left">
            &copy; {new Date().getFullYear()} {contactInfo.companyNameShort}.
            Crafted with precision.
          </p>

          {/* Payment Icons */}
          <div className="flex items-center gap-3 g transition-all duration-500">
            {[
              { name: "Visa", image: "visa.svg" },
              { name: "Mastercard", image: "mastercard.svg" },
            ].map((card) => (
              <div
                key={card.name}
                className="px-2 py-1 bg-card border border-border rounded text-[10px] font-bold text-muted uppercase tracking-wider"
              >
                <img src={card.image} alt={card.name} className="h-5 w-auto " />
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
