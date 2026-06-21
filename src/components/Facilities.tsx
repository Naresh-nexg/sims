import { AnimatedSection } from "./AnimatedSection";

export function Facilities() {
  return (
    <section id="facilities" className="py-24 bg-surface-lowest">
      <div className="px-6 md:px-12 max-w-[1280px] mx-auto">
        <AnimatedSection>
          <h2 className="text-3xl md:text-5xl font-semibold text-primary mb-12 tracking-tight">
            Modern Clinical Spaces
          </h2>
        </AnimatedSection>
        
        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-6 h-[800px]">
          <AnimatedSection className="md:col-span-2 md:row-span-2 rounded-3xl overflow-hidden relative" delay={0}>
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDBHaodwckQu5mzyhpMmR1h4Nu7RL3qkqyxQGbxdX2eFZ6DdojtYi5Emp6UmUKOkDSk5_eH0OzetVkiC_wq40OsmNCsB1-tyhsYtWOmDqPk346dKM2fWKUe0-m41nMCbJab0_Ybsu0EFBxMpq373WlcY3NsdHQMceYeWh207yqus7QU88TBFSQQzKEs_0V-PrAlKxGSPnkkRAanbLTw0FE7AWF6YQYnpxwp7wH3rW2-W0mgkL3Nu0cTfZ1M5xLBPFkW-2OoXhGy26ID"
              alt="Advanced Surgical Suites"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black/70 via-black/30 to-transparent">
              <h4 className="text-2xl font-medium text-white tracking-tight">8 Advanced Modular OTs</h4>
            </div>
          </AnimatedSection>
          
          <AnimatedSection className="md:col-span-2 md:row-span-1 rounded-3xl overflow-hidden relative" delay={1}>
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBWZqggi82ovDR4Ha6icYdyE5n2ez6j3jFw9F7AQIqU5Q36D32lkQ-GJlIkpWnnQt_n8leGdW5rQ35urO_k-cQPp0w--Bbo9MHsoHhtzMEOl4SLpEANiUBNVhUn8bGa8iRgMQynjRXsggk0bkaBagUCdaal7GJhpVvngtf0IbWxCr5NMS4ZtVLe7r-qMnWze2Vfjm2XQM1a1hqWH2xN2Ujo2x32BjmcOl520QJQAe7t-l8Daiy_4x5Z6gjNdt6CDn712FycA61xLr9z"
              alt="Private Recovery Suites"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/70 via-black/30 to-transparent">
              <h4 className="text-2xl font-medium text-white tracking-tight">120-Bed Intensive Care Unit</h4>
            </div>
          </AnimatedSection>
          
          <AnimatedSection className="md:col-span-1 md:row-span-1 rounded-3xl overflow-hidden relative" delay={2}>
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBOZtk57gjOEYnqB4syo-KEwG-mnEmOQeyiZCrFbHqlGyvXQmmBqsy0YjHbJYIdV2TQ6xAtmCfxHrT58Pchbw2Ejkn3BBPdskv1TVBwh8ncgYKz2mPjVEKQqWPEZug8SEykc0hC3shwb2oclXBZS-dZ8EH7IaNF2J9vJHZBngjU9MIrX2PNStrJbnDfT9wYczdGaDtPPtNIVSXLFGAvTlOB7dV9G52PoqMwdGd5ZI6UPRc80Kg3JvnGD-0yrtvhPF3mUu1QixyEt3tB"
              alt="Diagnostic Lab"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/70 via-black/30 to-transparent">
              <h4 className="text-2xl font-medium text-white tracking-tight">24/7 Siemens Diagnostic Lab</h4>
            </div>
          </AnimatedSection>
          
          <AnimatedSection className="md:col-span-1 md:row-span-1 rounded-3xl overflow-hidden relative" delay={3}>
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdUM3MIo_11wqkWfOCACxoR2ECl7SOSKDI2FsA6T_VAK4YEQZtM6L6el5c-0t8mqqR7eHcYTFky_WbgjmwI3GQucXO8fW2GRPKgJgiRpO3epe1VqGiEqVbv6A-_fnBLnTWxCYDQC-zzcYxL3GvMP0eVBLd5FIKSwNSKIP52GFFk8Nr1uKWhnhOXpUSdZ2b-ekPO_CtnwSI6DsGc2MCpxXoug2O40v5h-esI2rVwSHbCHKw2RcDsA_GG-jtUmZNqwm_xCpmGTOJfKJw"
              alt="Wellness Center"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/70 via-black/30 to-transparent">
              <h4 className="text-2xl font-medium text-white tracking-tight">Specialized Trauma & Emergency Wing</h4>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
