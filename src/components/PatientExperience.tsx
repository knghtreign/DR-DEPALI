import React from 'react';
import { CLINIC_IMAGES } from '../data/clinicData';
import { ScrollReveal } from './ScrollReveal';
import { Sparkles, Sun, Smile, Clock } from 'lucide-react';

export const PatientExperience: React.FC = () => {
  return (
    <section id="experience" className="py-20 sm:py-28 relative bg-[#F7F3EA] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <ScrollReveal type="fade-up" delay={0}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[rgba(255,255,255,0.7)] border border-[rgba(22,58,52,0.12)] text-[#163A34] text-xs font-bold uppercase tracking-wider mb-4 backdrop-blur-md shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#B56F5B]" />
              <span>THE EXPERIENCE</span>
            </div>
          </ScrollReveal>

          <ScrollReveal type="fade-up" delay={90}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#163A34] mb-4">
              A Calm, Reassuring Visit
            </h2>
          </ScrollReveal>

          <ScrollReveal type="fade-up" delay={180}>
            <p className="text-base sm:text-lg text-[#163A34]/80 leading-relaxed">
              Dental visits should be free of stress, rushed appointments, and clinical apprehension.
            </p>
          </ScrollReveal>
        </div>

        {/* Large Visual Section with Translucent Glass Overlay */}
        <ScrollReveal type="img-mask" delay={0}>
          <div className="relative rounded-3xl overflow-hidden shadow-[0_24px_70px_rgba(22,58,52,0.12)] border border-white/60 min-h-[460px] sm:min-h-[520px] flex items-center justify-end p-6 sm:p-12">
            {/* Background Image E */}
            <img
              src={CLINIC_IMAGES.patientExperience}
              alt="Tranquil dental clinic lounge and patient care setting in Malabar Hill"
              className="absolute inset-0 w-full h-full object-cover image-hover-zoom"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#163A34]/35 to-[#163A34]/80 sm:block hidden pointer-events-none" />
            <div className="absolute inset-0 bg-[#163A34]/60 sm:hidden pointer-events-none" />

            {/* Glass Overlay with 3 Concise Points */}
            <div className="relative z-10 w-full max-w-lg glass-panel hover-lift glass-shimmer rounded-3xl p-6 sm:p-9 shadow-2xl">
              <h3 className="text-xl sm:text-2xl font-bold text-[#163A34] mb-6">
                Comfort at Every Step
              </h3>

              <div className="space-y-5">
                {/* Point 1 */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#163A34] text-[#F7F3EA] flex items-center justify-center shrink-0 shadow-sm">
                    <Sun className="w-5 h-5 text-[#B56F5B]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#163A34]">
                      Quiet, Relaxed Atmosphere
                    </h4>
                    <p className="text-xs text-[#163A34]/80 leading-relaxed mt-0.5">
                      A peaceful private setting designed to alleviate dental anxiety and promote calm.
                    </p>
                  </div>
                </div>

                {/* Point 2 */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#163A34] text-[#F7F3EA] flex items-center justify-center shrink-0 shadow-sm">
                    <Smile className="w-5 h-5 text-[#B56F5B]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#163A34]">
                      Gentle, Attentive Touch
                    </h4>
                    <p className="text-xs text-[#163A34]/80 leading-relaxed mt-0.5">
                      Procedures are paced to your comfort with clear, reassuring communication.
                    </p>
                  </div>
                </div>

                {/* Point 3 */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#163A34] text-[#F7F3EA] flex items-center justify-center shrink-0 shadow-sm">
                    <Clock className="w-5 h-5 text-[#B56F5B]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#163A34]">
                      Punctual Appointments
                    </h4>
                    <p className="text-xs text-[#163A34]/80 leading-relaxed mt-0.5">
                      We value your time with structured, unhurried treatment sessions.
                    </p>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};
