export default function SectionLayout({
  children,
  className = "",
  fullWidth = false,
  id = "",
}) {
  return (
    <section id={id} className={`relative py-24 ${className}`}>
      {/* Dynamic Background Glows for every section */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[100px] -z-10 pointer-events-none"></div>

      <div
        className={
          fullWidth ? "w-full" : "max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8"
        }
      >
        {children}
      </div>
    </section>
  );
}
