import React from 'react';
import { CLINIC_DATA, CLINIC_IMAGES } from '../data/clinicData';
import { ScrollReveal } from './ScrollReveal';
import { Sparkles, HeartHandshake, ShieldCheck, Calendar } from 'lucide-react';

interface DoctorSectionProps {
  onOpenBooking: () => void;
}

export const DoctorSection: React.FC<DoctorSectionProps> = ({ onOpenBooking }) => {
  return (
    <section id="doctor" className="py-20 sm:py-28 relative bg-[#F7F3EA] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Content Left */}
          <div className="lg:col-span-6 order-2 lg:order-1 flex flex-col items-start text-left">
            <ScrollReveal type="fade-up" delay={0}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[rgba(255,255,255,0.7)] border border-[rgba(22,58,52,0.12)] text-[#163A34] text-xs font-bold uppercase tracking-wider mb-4 backdrop-blur-md shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-[#B56F5B]" />
                <span>MEET THE DENTIST</span>
              </div>
            </ScrollReveal>

            <ScrollReveal type="fade-up" delay={90}>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#163A34] mb-3">
                {CLINIC_DATA.doctorName}
              </h2>

              <p className="text-sm font-bold uppercase tracking-widest text-[#B56F5B] mb-6">
                Practicing Dentist · Malabar Hill, Mumbai
              </p>
            </ScrollReveal>

            <ScrollReveal type="fade-up" delay={180}>
              <p className="text-base sm:text-lg text-[#163A34]/85 leading-relaxed mb-5">
                Dr. Deepal provides gentle, patient-first dental care in Malabar Hill with an emphasis on attentive listening, patient comfort, and thorough diagnostic communication.
              </p>

              <p className="text-sm sm:text-base text-[#163A34]/75 leading-relaxed mb-8">
                Every consultation is conducted in a calm, welcoming environment where treatment recommendations are clearly explained with zero rush.
              </p>
            </ScrollReveal>

            {/* Core Practice Values */}
            <ScrollReveal type="fade-up" delay={260}>
              <div className="space-y-3 w-full mb-8">
                <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white/70 border border-[rgba(22,58,52,0.08)] backdrop-blur-md">
                  <div className="w-9 h-9 rounded-xl bg-[#163A34] text-[#F7F3EA] flex items-center justify-center shrink-0">
                    <HeartHandshake className="w-5 h-5 text-[#B56F5B]" />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-[#163A34]">
                    Attentive, gentle care for every patient
                  </span>
                </div>

                <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white/70 border border-[rgba(22,58,52,0.08)] backdrop-blur-md">
                  <div className="w-9 h-9 rounded-xl bg-[#163A34] text-[#F7F3EA] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5 text-[#B56F5B]" />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-[#163A34]">
                    Strict hygiene standards and modern sterilization protocols
                  </span>
                </div>
              </div>

              <button
                onClick={onOpenBooking}
                id="doctor-book-consult-btn"
                className="btn-primary inline-flex items-center gap-2.5 px-8 py-4 rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>CONSULT WITH DR. DEEPAL</span>
              </button>
            </ScrollReveal>
          </div>

          {/* Portrait Right with Floating Glass Info Card */}
          <div className="lg:col-span-6 order-1 lg:order-2 relative">
            <ScrollReveal type="slide-right" delay={0}>
              <div className="relative rounded-3xl overflow-hidden shadow-[0_24px_70px_rgba(22,58,52,0.14)] border border-white/60 group">
                <img
                  src={CLINIC_IMAGES.doctor}
                  alt="Dr. Deepal - Dentist at Malabar Hill, Mumbai"
                  className="w-full h-[420px] sm:h-[520px] object-cover object-top image-hover-zoom"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#163A34]/60 via-transparent to-transparent pointer-events-none" />
                
                <div className="absolute bottom-6 left-6 right-6 text-white sm:hidden">
                  <h3 className="text-2xl font-bold">{CLINIC_DATA.doctorName}</h3>
                  <p className="text-xs text-[#F7F3EA]/90">Dentist • Malabar Hill, Mumbai</p>
                </div>
              </div>
            </ScrollReveal>

            {/* Floating Glass Info Card */}
            <div className="absolute -bottom-6 -left-4 sm:-left-6 hidden sm:block">
              <ScrollReveal type="glass-card" delay={200}>
                <div className="glass-panel hover-lift glass-shimmer rounded-3xl p-6 max-w-xs shadow-2xl">
                  <div className="flex items-center gap-3.5 mb-2.5">
                    <div className="w-10 h-10 rounded-full bg-[#163A34] text-[#B56F5B] flex items-center justify-center font-bold text-base shadow-sm">
                      ★
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#163A34]">
                        5.0 Google Rating
                      </h4>
                      <p className="text-[11px] text-[#163A34]/70">
                        83 Verified Reviews
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-[#163A34]/85 italic leading-relaxed">
                    "Gentle approach, clear diagnosis, and unhurried patient care in Malabar Hill."
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
