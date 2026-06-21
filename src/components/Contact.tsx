import { MapPin, Phone } from "lucide-react";
import { AnimatedSection } from "./AnimatedSection";

export function Contact() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="px-6 md:px-12 max-w-[1280px] mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <AnimatedSection>
            <h2 className="text-3xl md:text-5xl font-semibold text-primary mb-8 tracking-tight">
              Let's Discuss Your Health.
            </h2>
            <p className="text-lg text-secondary mb-12">
              Our patient coordinators are ready to assist you with any questions
              or appointment requests.
            </p>
            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-[13px] font-semibold text-secondary uppercase tracking-widest">
                    Visit Us
                  </p>
                  <p className="text-base text-primary mt-1">
                    Bellary-Uravakonda-Anantapur Highway Road, Beside Roots Public School, Syndicate Nagar, Anantapur, Andhra Pradesh - 515004
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-[13px] font-semibold text-secondary uppercase tracking-widest">
                    Call Directly
                  </p>
                  <p className="text-base text-primary mt-1">+91 85542 23222</p>
                </div>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={2}>
            <div className="bg-surface-lowest p-8 md:p-12 rounded-3xl shadow-xl border border-outline-variant/30">
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[13px] font-semibold text-secondary uppercase tracking-widest">
                      Full Name
                    </label>
                    <input
                      type="text"
                      placeholder="Enter your name"
                      className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary transition-colors py-3 px-0 text-base placeholder:text-outline focus:outline-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[13px] font-semibold text-secondary uppercase tracking-widest">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary transition-colors py-3 px-0 text-base placeholder:text-outline focus:outline-none"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[13px] font-semibold text-secondary uppercase tracking-widest">
                    Department Interest
                  </label>
                  <select className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary transition-colors py-3 px-0 text-base focus:outline-none appearance-none">
                    <option>Select a department</option>
                    <option>Cardiology</option>
                    <option>Neurology</option>
                    <option>Oncology</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[13px] font-semibold text-secondary uppercase tracking-widest">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us how we can help"
                    className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary transition-colors py-3 px-0 text-base resize-none placeholder:text-outline focus:outline-none"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-primary text-on-primary py-4 rounded-full text-[13px] font-semibold uppercase tracking-widest hover:opacity-90 transition-all mt-4"
                >
                  Send Request
                </button>
              </form>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
