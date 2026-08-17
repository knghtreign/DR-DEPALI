import React from 'react';
import { CLINIC_IMAGES } from '../data/clinicData';
import { ScrollReveal } from './ScrollReveal';
import { Sparkles, CheckCircle2, Shield, HeartHandshake } from 'lucide-react';

export const AboutClinic: React.FC = () => {
  return (
    <section id="about" className="py-20 sm:py-28 relative overflow-hidden bg-[#F7F3EA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left: Premium Clinic Image with Reveal Mask & Floating Glass Card */}
          <div className="lg:col-span-6 relative">
            <ScrollReveal type="slide-left" delay={0}>
              <div className="relative rounded-3xl overflow-hidden shadow-[0_22px_55px_rgba(22,58,52,0.12)] border border-white/60 group">
                <img
                  src={CLINIC_IMAGES.about}
                  alt="Dr. Deepal's Dental Clinic Modern Treatment Suite in Malabar Hill"
                  className="w-full h-[380px] sm:h-[480px] object-cover image-hover-zoom"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#163A34]/30 via-transparent to-transparent pointer-events-none" />
              </div>
            </ScrollReveal>

            {/* Floating Glass Accent */}
            <div className="absolute -bottom-6 -right-4 sm:-right-6 hidden sm:block">
              <ScrollReveal type="glass-card" delay={180}>
                <div className="glass-panel hover-lift glass-shimmer rounded-2xl p-5 max-w-xs shadow-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-[#163A34] text-[#F7F3EA] flex items-center justify-center shrink-0 shadow-sm">
                      <Shield className="w-5 h-5 text-[#B56F5B]" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#163A34]">
                        Pristine Hygiene
                      </h4>
                      <p className="text-[11px] text-[#163A34]/75 mt-0.5">
                        Strict sterilization and patient safety
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>

          {/* Right: Content */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            <ScrollReveal type="fade-up" delay={0}>
              {/* Small Label */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[rgba(255,255,255,0.7)] border border-[rgba(22,58,52,0.12)] text-[#163A34] text-xs font-bold uppercase tracking-wider mb-4 shadow-sm backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5 text-[#B56F5B]" />
                <span>ABOUT THE CLINIC</span>
              </div>
            </ScrollReveal>

            <ScrollReveal type="fade-up" delay={90}>
              {/* Main Heading */}
              <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-[#163A34] leading-[1.18] mb-6">
                Dedicated dental care in the heart of{' '}
                <span className="text-[#B56F5B] italic font-serif">Malabar Hill.</span>
              </h2>
            </ScrollReveal>

            <ScrollReveal type="fade-up" delay={180}>
              {/* Short Natural Copy */}
              <p className="text-base sm:text-lg text-[#163A34]/85 leading-relaxed mb-5">
                Conveniently located near Priyadarshini Park on L.D. Ruparel Marg, Dr. Deepal's Dental Clinic provides a calm, refined space focused on personalized dental wellness.
              </p>
              <p className="text-sm sm:text-base text-[#163A34]/75 leading-relaxed mb-8">
                Every consultation is conducted with gentle care, transparent guidance, and dedicated time for your individual oral health needs.
              </p>
            </ScrollReveal>

            {/* Verified Key Highlights */}
            <ScrollReveal type="fade-up" delay={260}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full pt-4 border-t border-[rgba(22,58,52,0.1)]">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#B56F5B] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-bold text-[#163A34]">Calm & Private Setting</h3>
                    <p className="text-xs text-[#163A34]/70 mt-0.5">Quiet clinic designed for comfortable visits</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <HeartHandshake className="w-5 h-5 text-[#B56F5B] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-bold text-[#163A34]">Unhurried Consultations</h3>
                    <p className="text-xs text-[#163A34]/70 mt-0.5">Thorough evaluations with Dr. Deepal</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

          </div>

        </div>
      </div>
    </section>
  );
};
