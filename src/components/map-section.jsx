import SectionLayout from "./section-layout";
import { MapPin, Navigation } from "lucide-react";

export default function MapSection() {
  return (
    <div className="w-full h-[500px] relative overflow-hidden bg-secondary border-y border-white/10">
      {/* Map Container with Dark Mode Filter */}
      {/* The filter turns standard Google Maps colors into a cool dark theme */}
      <div className="absolute inset-0 opacity-80 mix-blend-luminosity">
        <iframe
          width="100%"
          height="100%"
          frameBorder="0"
          scrolling="no"
          marginHeight="0"
          marginWidth="0"
          title="Office Location"
          src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=1%20Grafton%20Street,%20Dublin,%20Ireland+(VoxElite)&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
          style={{
            filter:
              "invert(90%) hue-rotate(180deg) contrast(90%) grayscale(20%)",
          }}
          className="relative z-0"
        ></iframe>
      </div>

      {/* Overlay Mesh */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.1)_2px,transparent_2px),linear-gradient(90deg,rgba(0,0,0,0.1)_2px,transparent_2px)] bg-[size:40px_40px] pointer-events-none"></div>

      {/* Vignette */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(2,6,23,0.8)_100%)]"></div>

      {/* Floating HUD Card */}
      <div className="absolute bottom-10 left-4 right-4 md:left-12 md:right-auto md:w-96 bg-background/80 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/10 z-20 group">
        <div className="flex items-start justify-between mb-6">
          <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center text-primary">
            <MapPin size={24} />
          </div>
          <div className="px-3 py-1 bg-green-500/20 text-green-400 text-xs font-bold rounded-full border border-green-500/30 animate-pulse">
            OPEN NOW
          </div>
        </div>

        <h4 className="font-bold text-white text-xl mb-2">
          Global Headquarters
        </h4>
        <p className="text-muted text-sm mb-6 leading-relaxed">
          123 Digital Avenue, Tech District
          <br />
          New York, NY 10012
        </p>

        <a
          href="https://maps.google.com"
          target="_blank"
          rel="noreferrer"
          className="w-full py-3 bg-white text-background rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-primary hover:text-white transition-all"
        >
          <Navigation size={16} />
          Get Directions
        </a>
      </div>
    </div>
  );
}
