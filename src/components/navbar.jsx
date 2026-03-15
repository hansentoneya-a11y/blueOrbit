import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { data } from "../data/data";
import { X, Menu, ArrowRight } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "py-4" : "py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`
            relative flex justify-between items-center px-6 py-3 rounded-2xl transition-all duration-300
            ${
              scrolled
                ? "bg-secondary/70 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/20"
                : "bg-transparent border border-transparent"
            }
          `}
          >
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <img
                src="logo.png"
                alt="Logo"
                className="w-auto h-14 rounded-lg"
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {data.navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
                >
                  {item.name}
                </Link>
              ))}
              <Link
                to="/contact-us"
                className="group pl-5 pr-4 py-2.5 bg-foreground text-background rounded-xl font-bold text-sm hover:bg-primary hover:text-white transition-all duration-300 flex items-center gap-2"
              >
                Let's Talk
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-foreground hover:bg-white/10 rounded-lg transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-background/95 backdrop-blur-xl transition-transform duration-300 md:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full space-y-8 p-8">
          {data.navigation.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className="text-3xl font-bold text-foreground hover:text-primary transition-colors"
            >
              {item.name}
            </Link>
          ))}
          <Link
            to="/contact-us"
            onClick={() => setIsOpen(false)}
            className="px-8 py-4 bg-primary text-white text-xl font-bold rounded-2xl hover:bg-accent transition-colors"
          >
            Start a Project
          </Link>
        </div>
      </div>
    </>
  );
}
