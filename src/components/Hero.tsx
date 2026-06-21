import { AnimatedSection } from "./AnimatedSection";

export function Hero() {
  return (
    <section className="relative h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full bg-cover bg-center animate-subtle-zoom"
          style={{
            backgroundImage:
              "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCxpIYnLV25jZaShf3soWsQU0mGvj6PJ3dIZ8hC0oQ4qZliD4b8J4HtNzeY0C7bHNwn5f7ZQF5ES9vseIJ4Kv3XiZXHuOARNpXSnX5G1RUo7IfRMMk2mZPuq9LY80owpTEHdD1bgIsgnvtc3tCDengB_tW5JTGDxklTazE4tMfAzFd4vkWYp93S4P_VI6V0aUH4g_IqYUk8n1rnybaI2tviZvmRV-6IBYDtfzpDyqKfMa7pL2F6yOx0w7uTk0sA2jjMXwu1byBOG3Gw')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/40 to-transparent" />
      </div>

      <div className="relative z-10 px-6 md:px-12 max-w-[1280px] mx-auto w-full">
        <AnimatedSection className="max-w-2xl">
          <span className="text-[13px] font-semibold text-primary/60 uppercase tracking-[0.2em] mb-4 block">
            Super-Speciality Medical Care
          </span>
          <h1 className="text-4xl md:text-5xl font-semibold text-primary leading-tight mb-8 tracking-tight">
            Clinical Precision.<br />Human Care.
          </h1>
          <p className="text-lg text-secondary mb-12 leading-relaxed">
            Experience a new standard of healthcare in Rayalaseema, where cutting-edge
            medical technology meets a 1.2+ lakh sq. ft. infrastructure built around
            patient healing.
          </p>
          <div className="flex flex-wrap gap-6 items-center">
            <button className="bg-primary text-on-primary px-10 py-4 rounded-full text-[13px] font-semibold uppercase tracking-widest hover:shadow-lg transition-all">
              Explore Services
            </button>
            <button className="border border-outline-variant text-primary px-10 py-4 rounded-full text-[13px] font-semibold uppercase tracking-widest hover:bg-surface-container transition-all">
              Virtual Tour
            </button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
