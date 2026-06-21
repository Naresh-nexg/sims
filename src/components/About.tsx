import { CheckCircle2 } from "lucide-react";
import { AnimatedSection } from "./AnimatedSection";

export function About() {
  return (
    <section className="py-24 overflow-hidden">
      <div className="px-6 md:px-12 max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-5xl font-semibold text-primary mb-8 leading-tight tracking-tight">
              The Modern Way of Healing.
            </h2>
            <p className="text-lg text-secondary mb-8 leading-relaxed">
              At SIMS Healthcare, we believe time and technology save lives. Our massive
              multi-speciality facility is purpose-built to provide immediate, high-fidelity
              medical intervention, ensuring you don't have to travel to metro cities for elite care.
            </p>
            <ul className="space-y-6">
              {[
                "State-of-the-art infrastructure optimized for zero-delay trauma and critical care movement.",
                "Advanced integrated diagnostic suites featuring high-resolution Siemens MRI and Cardiac CT.",
              ].map((text, i) => (
                <li key={i} className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-primary mt-0.5 shrink-0" />
                  <span className="text-base text-secondary">{text}</span>
                </li>
              ))}
            </ul>
          </AnimatedSection>

          <AnimatedSection delay={2} className="relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBEsQQYi74otkY30jAH_M5lWB9mISeN1eeal4B6LtSSTpiLx95y6J1VaS2yHbK1mKxHpNf0FDUOvbC_LQialZzdqktHVxT1DiaZMoDk7Cp-Yg9lLRhHnqmmHWFkAF-mozs9XWvcN_Mz0kySeGA62cEQFf0RaEsn5zl1YRh9so9GQa_Fz212W6WYurEmwBxWLVG6t1sdb4seKLe8gV3BJTyWIC-_qrrqgP-8OFCGEfQnf15TWTHCGm9cr9w9GbjxO8ZG1uish4bT8CtK"
                alt="Doctor portrait"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -left-4 lg:-bottom-12 lg:-left-12 bg-white p-6 lg:p-10 rounded-2xl shadow-xl max-w-xs border border-outline-variant/30">
              <p className="text-base italic text-primary mb-4 font-serif">
                "We don't just perform complex surgeries; we focus on precision, transparency,
                and complete patient recovery."
              </p>
              <p className="text-[13px] font-semibold text-secondary uppercase tracking-widest">
                — Dr. N. Mohammed Shahid
              </p>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
