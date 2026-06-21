import { Activity, ArrowRight, Baby, HeartPulse, Stethoscope } from "lucide-react";
import { departmentsData } from "../data";
import { AnimatedSection } from "./AnimatedSection";

const iconMap: Record<string, React.ReactNode> = {
  HeartPulse: <HeartPulse className="w-8 h-8" />,
  Activity: <Activity className="w-8 h-8" />,
  Stethoscope: <Stethoscope className="w-8 h-8" />,
  Baby: <Baby className="w-8 h-8" />,
};

export function Departments() {
  return (
    <section id="departments" className="py-24 bg-surface-low">
      <div className="px-6 md:px-12 max-w-[1280px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-5xl font-semibold text-primary mb-4 tracking-tight">
              Core Specializations
            </h2>
            <p className="text-lg text-secondary">
              World-class expertise across the medical spectrum, delivered with
              boutique attention to detail.
            </p>
          </div>
          <button className="text-[13px] font-semibold text-primary uppercase tracking-widest flex items-center gap-2 hover:gap-4 transition-all">
            View All Departments <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {departmentsData.map((dept, i) => (
            <AnimatedSection key={dept.id} delay={i}>
              <div className="bg-surface-lowest p-8 lg:p-10 rounded-3xl border border-outline-variant/30 hover:shadow-xl transition-all group h-full flex flex-col">
                <div className="w-16 h-16 bg-surface-container rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary transition-colors text-primary group-hover:text-on-primary">
                  {iconMap[dept.icon]}
                </div>
                <h3 className="text-2xl font-medium text-primary mb-4 tracking-tight">
                  {dept.title}
                </h3>
                <p className="text-base text-secondary mb-8 flex-grow">
                  {dept.description}
                </p>
                <a
                  href="#"
                  className="text-[13px] font-semibold text-primary uppercase tracking-widest border-b border-primary/20 pb-1 hover:border-primary transition-colors inline-block w-max"
                >
                  Learn More
                </a>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
