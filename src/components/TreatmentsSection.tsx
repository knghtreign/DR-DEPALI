import React, { useState } from 'react';
import { TREATMENTS } from '../data/clinicData';
import { DentalTreatment } from '../types';
import { ScrollReveal } from './ScrollReveal';
import { ArrowRight, Sparkles, Check, Calendar, X } from 'lucide-react';

interface TreatmentsSectionProps {
  onOpenBooking: (treatmentTitle?: string) => void;
}

export const TreatmentsSection: React.FC<TreatmentsSectionProps> = ({ onOpenBooking }) => {
  const [selectedTreatment, setSelectedTreatment] = useState<DentalTreatment | null>(null);

  return (
    <section id="treatments" className="py-20 sm:py-28 relative bg-[#F7F3EA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-20">
          <ScrollReveal type="fade-up" delay={0}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[rgba(255,255,255,0.7)] border border-[rgba(22,58,52,0.12)] text-[#163A34] text-xs font-bold uppercase tracking-wider mb-4 backdrop-blur-md shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#B56F5B]" />
              <span>DENTAL CARE</span>
            </div>
          </ScrollReveal>

          <ScrollReveal type="fade-up" delay={90}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#163A34] mb-5">
              Thoughtful Treatments & Dental Care
            </h2>
          </ScrollReveal>

          <ScrollReveal type="fade-up" delay={180}>
            <p className="text-base sm:text-lg text-[#163A34]/80 leading-relaxed">
              Every procedure is delivered with gentle precision, strict hygiene protocols, and individual patient comfort in Malabar Hill.
            </p>
          </ScrollReveal>
        </div>

        {/* Treatment Visual Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {TREATMENTS.map((treatment, index) => {
            const delayVal = (index * 100) as 0 | 100 | 200 | 300;
            return (
              <ScrollReveal key={treatment.id} type="fade-up" delay={delayVal}>
                <div
                  id={`treatment-card-${treatment.id}`}
                  className="group relative rounded-3xl overflow-hidden glass-panel hover-lift glass-shimmer flex flex-col justify-between"
                >
                  {/* Treatment Image with Hover Zoom */}
                  <div className="relative h-64 sm:h-72 overflow-hidden">
                    <img
                      src={treatment.image}
                      alt={treatment.title}
                      className="w-full h-full object-cover image-hover-zoom"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#163A34]/85 via-[#163A34]/25 to-transparent pointer-events-none" />
                    
                    {/* Category Glass Badge */}
                    <div className="absolute top-4 left-4 glass-panel px-3 py-1 rounded-full text-xs font-bold text-[#163A34] shadow-sm">
                      {treatment.category}
                    </div>

                    {/* Arrow Indicator */}
                    <div className="absolute top-4 right-4 w-10 h-10 rounded-full glass-panel flex items-center justify-center text-[#163A34] transition-all duration-300 group-hover:bg-[#B56F5B] group-hover:text-white shadow-sm">
                      <ArrowRight className="w-4 h-4 arrow-micro" />
                    </div>

                    {/* Bottom Title on Image */}
                    <div className="absolute bottom-4 left-6 right-6">
                      <h3 className="text-2xl font-bold text-white tracking-tight drop-shadow-sm">
                        {treatment.title}
                      </h3>
                    </div>
                  </div>

                  {/* Card Content Body */}
                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-sm sm:text-base text-[#163A34]/85 leading-relaxed mb-6">
                        {treatment.shortDescription}
                      </p>

                      {/* Suitable For Tags */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {treatment.suitableFor.map((item, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#E8E4DC]/70 text-xs font-semibold text-[#163A34]"
                          >
                            <Check className="w-3.5 h-3.5 text-[#B56F5B]" />
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Triggers */}
                    <div className="pt-4 border-t border-[rgba(22,58,52,0.1)] flex items-center justify-between">
                      <button
                        onClick={() => setSelectedTreatment(treatment)}
                        className="text-xs font-bold uppercase tracking-wider text-[#163A34] hover:text-[#B56F5B] transition-colors inline-flex items-center gap-1 cursor-pointer"
                      >
                        View Details
                      </button>

                      <button
                        onClick={() => onOpenBooking(treatment.title)}
                        className="btn-primary inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer"
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Book Visit</span>
                      </button>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

      </div>

      {/* Treatment Overview Modal */}
      {selectedTreatment && (
        <div
          id="treatment-overview-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#163A34]/70 backdrop-blur-md animate-in fade-in duration-300"
        >
          <div className="relative w-full max-w-lg glass-panel rounded-3xl p-7 sm:p-9 shadow-2xl border border-white/80 animate-in zoom-in-95 duration-300">
            <button
              onClick={() => setSelectedTreatment(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/70 hover:bg-white text-[#163A34] transition-colors focus:outline-none"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-2xl font-bold text-[#163A34] mb-2">
              {selectedTreatment.title}
            </h3>
            <span className="inline-block px-3 py-1 rounded-full bg-[#E8E4DC] text-xs font-bold text-[#163A34] mb-4">
              {selectedTreatment.category}
            </span>

            <p className="text-sm sm:text-base text-[#163A34]/85 leading-relaxed mb-6">
              {selectedTreatment.fullDescription}
            </p>

            <div className="mb-6">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#B56F5B] mb-2.5">
                Care Focus
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedTreatment.suitableFor.map((item, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-lg bg-white/80 border border-[rgba(22,58,52,0.1)] text-xs font-medium text-[#163A34]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  const tName = selectedTreatment.title;
                  setSelectedTreatment(null);
                  onOpenBooking(tName);
                }}
                className="btn-primary flex-1 py-3 rounded-full text-xs font-bold uppercase tracking-wider shadow-md"
              >
                Book for {selectedTreatment.title}
              </button>

              <button
                onClick={() => setSelectedTreatment(null)}
                className="btn-secondary-outline px-5 py-3 rounded-full text-xs font-semibold uppercase tracking-wider"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
