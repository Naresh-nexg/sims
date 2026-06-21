import { ArrowUpRight } from "lucide-react";
import { servicesData } from "../data";
import { AnimatedSection } from "./AnimatedSection";

export function Services() {
  return (
    <section id="services" className="py-24">
      <div className="px-6 md:px-12 max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <AnimatedSection>
            <h2 className="text-3xl md:text-5xl font-semibold text-primary mb-8 tracking-tight">
              Premium Services
            </h2>
            <p className="text-lg text-secondary leading-relaxed">
              We offer a curated suite of medical services that prioritize
              efficiency without compromising the human touch.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={1} className="flex flex-col">
            {servicesData.map((service) => (
              <div
                key={service.title}
                className="group py-8 border-b border-outline-variant flex justify-between items-center hover:px-4 transition-all duration-500 cursor-pointer"
              >
                <div>
                  <h4 className="text-2xl font-medium text-primary mb-2 tracking-tight">
                    {service.title}
                  </h4>
                  <p className="text-base text-secondary">{service.description}</p>
                </div>
                <ArrowUpRight className="w-6 h-6 text-primary opacity-0 group-hover:opacity-100 transition-opacity shrink-0 ml-4" />
              </div>
            ))}
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
