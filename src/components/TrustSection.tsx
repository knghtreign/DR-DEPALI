import React from 'react';
import { CLINIC_DATA } from '../data/clinicData';
import { AnimatedCounter } from './AnimatedCounter';
import { ScrollReveal } from './ScrollReveal';
import { Star, MessageSquare, MapPin, ShieldCheck } from 'lucide-react';

export const TrustSection: React.FC = () => {
  return (
    <section id="trust-section" className="py-14 sm:py-18 relative bg-[#E8E4DC]/40 border-y border-[rgba(22,58,52,0.06)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal type="fade-up" delay={0}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {/* Metric 1: 5.0 Google Rating */}
            <div
              id="trust-card-rating"
              className="glass-panel hover-lift glass-shimmer rounded-2xl p-6 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold tracking-wider text-[#B56F5B] uppercase">
                  Google Rating
                </span>
                <div className="w-10 h-10 rounded-xl bg-[#163A34] text-[#F7F3EA] flex items-center justify-center shadow-sm">
                  <Star className="w-5 h-5 fill-[#B56F5B] text-[#B56F5B]" />
                </div>
              </div>
              <div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#163A34]">
                    <AnimatedCounter end={CLINIC_DATA.rating.score} decimals={1} duration={1600} />
                  </span>
                  <span className="text-lg font-bold text-[#B56F5B]">/ 5.0</span>
                </div>
                <p className="text-xs text-[#163A34]/75 mt-1 font-medium">
                  Verified flawless score
                </p>
              </div>
            </div>

            {/* Metric 2: 83 Google Reviews */}
            <div
              id="trust-card-reviews"
              className="glass-panel hover-lift glass-shimmer rounded-2xl p-6 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold tracking-wider text-[#B56F5B] uppercase">
                  Google Reviews
                </span>
                <div className="w-10 h-10 rounded-xl bg-[#163A34] text-[#F7F3EA] flex items-center justify-center shadow-sm">
                  <MessageSquare className="w-5 h-5 text-[#F7F3EA]" />
                </div>
              </div>
              <div>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#163A34]">
                    <AnimatedCounter end={CLINIC_DATA.rating.reviewCount} decimals={0} duration={1800} />
                  </span>
                  <span className="text-lg font-bold text-[#B56F5B]">Verified</span>
                </div>
                <p className="text-xs text-[#163A34]/75 mt-1 font-medium">
                  Genuine patient feedback
                </p>
              </div>
            </div>

            {/* Metric 3: Prime Location */}
            <div
              id="trust-card-location"
              className="glass-panel hover-lift glass-shimmer rounded-2xl p-6 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold tracking-wider text-[#B56F5B] uppercase">
                  Location
                </span>
                <div className="w-10 h-10 rounded-xl bg-[#163A34] text-[#F7F3EA] flex items-center justify-center shadow-sm">
                  <MapPin className="w-5 h-5 text-[#B56F5B]" />
                </div>
              </div>
              <div>
                <span className="text-2xl font-bold tracking-tight text-[#163A34]">
                  Malabar Hill
                </span>
                <p className="text-xs text-[#163A34]/75 mt-1 font-medium">
                  Near Priyadarshini Park, Gate No. 2
                </p>
              </div>
            </div>

            {/* Metric 4: Direct Care by Dr. Deepal */}
            <div
              id="trust-card-care"
              className="glass-panel hover-lift glass-shimmer rounded-2xl p-6 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold tracking-wider text-[#B56F5B] uppercase">
                  Doctor Care
                </span>
                <div className="w-10 h-10 rounded-xl bg-[#163A34] text-[#F7F3EA] flex items-center justify-center shadow-sm">
                  <ShieldCheck className="w-5 h-5 text-[#B56F5B]" />
                </div>
              </div>
              <div>
                <span className="text-2xl font-bold tracking-tight text-[#163A34]">
                  Dr. Deepal
                </span>
                <p className="text-xs text-[#163A34]/75 mt-1 font-medium">
                  Personalized, unhurried care
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
