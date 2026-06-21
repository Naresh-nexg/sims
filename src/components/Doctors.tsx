import { Link, MessageSquare } from "lucide-react";
import { doctorsData } from "../data";
import { AnimatedSection } from "./AnimatedSection";

export function Doctors() {
  return (
    <section id="doctors" className="py-24">
      <div className="px-6 md:px-12 max-w-[1280px] mx-auto">
        <AnimatedSection className="text-center mb-20">
          <span className="text-[13px] font-semibold text-primary/60 uppercase tracking-[0.2em] mb-4 block">
            Our Team
          </span>
          <h2 className="text-3xl md:text-5xl font-semibold text-primary tracking-tight">
            Distinguished Specialists
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {doctorsData.map((doc, i) => (
            <AnimatedSection key={doc.name} delay={i * 1.5}>
              <div className="aspect-[3/4] rounded-3xl overflow-hidden mb-6 border border-outline-variant/20">
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
              <h4 className="text-2xl font-medium text-primary tracking-tight mb-1">
                {doc.name}
              </h4>
              <p className="text-base text-secondary mb-4">{doc.title}</p>
              <div className="flex gap-4 text-secondary">
                <button className="hover:text-primary transition-colors" aria-label={`View ${doc.name}'s profile`}>
                  <Link className="w-5 h-5" />
                </button>
                <button className="hover:text-primary transition-colors" aria-label={`Message ${doc.name}`}>
                  <MessageSquare className="w-5 h-5" />
                </button>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
