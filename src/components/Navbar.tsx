import { useEffect, useState } from "react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-slate-50/90 backdrop-blur-md border-b border-slate-200/50"
          : "bg-transparent"
      }`}
    >
      <div
        className={`flex justify-between items-center px-6 md:px-12 max-w-[1280px] mx-auto transition-all duration-500 ${
          scrolled ? "h-16" : "h-20"
        }`}
      >
        <div className="text-2xl font-medium tracking-tighter text-primary">
          SIMS Healthcare
        </div>
        <div className="hidden md:flex items-center gap-8">
          {["Departments", "Doctors", "Services", "Facilities", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-base text-secondary hover:text-primary transition-colors"
            >
              {item}
            </a>
          ))}
        </div>
        <button className="bg-primary text-on-primary px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider hover:opacity-90 transition-all active:scale-95">
          Book Appointment
        </button>
      </div>
    </nav>
  );
}
