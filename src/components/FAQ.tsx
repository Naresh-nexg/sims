import { ChevronDown } from "lucide-react";
import { faqData } from "../data";
import { AnimatedSection } from "./AnimatedSection";

export function FAQ() {
  return (
    <section className="py-24 bg-surface-lowest">
      <div className="px-6 md:px-12 max-w-[800px] mx-auto">
        <AnimatedSection>
          <h2 className="text-3xl md:text-5xl font-semibold text-primary mb-12 text-center tracking-tight">
            General Inquiries
          </h2>
        </AnimatedSection>

        <div className="space-y-4">
          {faqData.map((faq, i) => (
            <AnimatedSection key={i} delay={i}>
              <details className="group p-6 border border-outline-variant/30 rounded-2xl bg-white [&_summary::-webkit-details-marker]:hidden">
                <summary className="list-none cursor-pointer flex justify-between items-center text-xl font-medium text-primary">
                  {faq.question}
                  <ChevronDown className="w-5 h-5 text-primary transition-transform group-open:rotate-180 shrink-0 ml-4" />
                </summary>
                <div className="pt-4 text-base text-secondary leading-relaxed">
                  {faq.answer}
                </div>
              </details>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
