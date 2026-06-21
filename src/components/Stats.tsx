import { statsData } from "../data";
import { AnimatedSection } from "./AnimatedSection";

export function Stats() {
  return (
    <section className="py-20 bg-surface-lowest border-y border-outline-variant/30">
      <div className="px-6 md:px-12 max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {statsData.map((stat, i) => (
            <AnimatedSection key={stat.label} delay={i}>
              <div className="text-4xl md:text-5xl font-semibold text-primary mb-2 tracking-tight">
                {stat.value}
              </div>
              <div className="text-[13px] font-semibold text-secondary uppercase tracking-widest">
                {stat.label}
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
