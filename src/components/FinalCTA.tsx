import React from 'react';
import { CLINIC_DATA, CLINIC_IMAGES } from '../data/clinicData';
import { ScrollReveal } from './ScrollReveal';
import { Phone, Calendar, ArrowRight, Sparkles } from 'lucide-react';

interface FinalCTAProps {
  onOpenBooking: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onOpenBooking }) => {
  return (
    <section className="py-20 sm:py-28 relative overflow-hidden bg-[#F7F3EA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <ScrollReveal type="img-mask" delay={0}>
          <div className="relative rounded-3xl overflow-hidden shadow-[0_24px_70px_rgba(22,58,52,0.12)] border border-white/60 p-8 sm:p-16 lg:p-20 text-center">
            {/* Background Image G & Gradient Overlay */}
            <img
              src={CLINIC_IMAGES.finalCta}
              alt="Dental clinic suite detail in Malabar Hill"
              className="absolute inset-0 w-full h-full object-cover image-hover-zoom"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#163A34]/92 via-[#163A34]/85 to-[#163A34]/92 backdrop-blur-[1px] pointer-events-none" />

            {/* Content */}
            <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-[#F7F3EA] text-xs font-bold uppercase tracking-wider mb-6 backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5 text-[#B56F5B]" />
                <span>YOUR VISIT</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6">
                Ready to book your visit?
              </h2>

              <p className="text-base sm:text-lg text-[#F7F3EA]/85 leading-relaxed max-w-xl mb-10">
                Experience thoughtful, high-standard oral care personalized to your comfort at Malabar Hill.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
                <button
                  onClick={onOpenBooking}
                  id="final-cta-book-btn"
                  className="btn-primary w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-xs font-bold uppercase tracking-wider shadow-xl cursor-pointer group"
                >
                  <Calendar className="w-4 h-4" />
                  <span>BOOK AN APPOINTMENT</span>
                  <ArrowRight className="w-4 h-4 arrow-micro" />
                </button>

                <a
                  href={CLINIC_DATA.phone.telLink}
                  id="final-cta-call-btn"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold tracking-wider transition-all duration-300 border border-white/20 hover:-translate-y-0.5"
                >
                  <Phone className="w-4 h-4 text-[#B56F5B]" />
                  <span>CALL {CLINIC_DATA.phone.display}</span>
                </a>
              </div>

            </div>

          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};
