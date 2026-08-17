import React from 'react';
import { CLINIC_DATA, CLINIC_IMAGES } from '../data/clinicData';
import { AnimatedCounter } from './AnimatedCounter';
import { Phone, Calendar, Star, MapPin, ArrowRight } from 'lucide-react';

interface HeroProps {
  onOpenBooking: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  return (
    <section
      id="hero"
      className="relative min-h-[92vh] sm:min-h-screen flex items-center justify-center pt-28 pb-16 lg:pt-32 lg:pb-24 overflow-hidden bg-[#F7F3EA]"
    >
      {/* Background Soft Glows */}
      <div className="absolute top-10 right-10 w-96 h-96 rounded-full bg-[#163A34]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 rounded-full bg-[#B56F5B]/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Hero Left Content */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col items-start text-left">
            {/* Small Label */}
            <div
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[rgba(255,255,255,0.7)] border border-[rgba(22,58,52,0.12)] text-[#163A34] text-xs font-bold tracking-wider uppercase mb-5 backdrop-blur-md shadow-sm"
              style={{
                animation: 'heroFadeUp 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.15s both',
              }}
            >
              <MapPin className="w-3.5 h-3.5 text-[#B56F5B]" />
              <span>DR. DEEPAL'S DENTAL CLINIC · MALABAR HILL</span>
            </div>

            {/* Large Clean Headline */}
            <h1
              className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-[#163A34] leading-[1.12] mb-6 max-w-2xl"
              style={{
                animation: 'heroFadeUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.28s both',
              }}
            >
              Thoughtful, gentle dental care in{' '}
              <span className="text-[#B56F5B] italic font-serif font-medium">Malabar Hill.</span>
            </h1>

            {/* Short Supporting Text */}
            <p
              className="text-lg sm:text-xl text-[#163A34]/80 font-normal leading-relaxed mb-8 max-w-xl"
              style={{
                animation: 'heroFadeUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.42s both',
              }}
            >
              Personalized oral care provided with precision, modern hygiene, and quiet comfort by Dr. Deepal near Priyadarshini Park.
            </p>

            {/* CTA Buttons (Staggered Entrance) */}
            <div
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
              style={{
                animation: 'heroFadeUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.58s both',
              }}
            >
              <button
                onClick={onOpenBooking}
                id="hero-primary-book-btn"
                className="btn-primary inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-sm font-bold uppercase tracking-wider cursor-pointer group"
              >
                <Calendar className="w-4 h-4" />
                <span>BOOK AN APPOINTMENT</span>
                <ArrowRight className="w-4 h-4 arrow-micro" />
              </button>

              <a
                href={CLINIC_DATA.phone.telLink}
                id="hero-secondary-call-btn"
                className="btn-secondary-outline inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full text-sm font-bold tracking-wider"
              >
                <Phone className="w-4 h-4 text-[#B56F5B]" />
                <span>CALL {CLINIC_DATA.phone.display}</span>
              </a>
            </div>

            {/* Hours & Location summary micro-pill */}
            <div
              className="mt-7 flex flex-wrap items-center gap-2 text-xs text-[#163A34]/70 font-medium"
              style={{
                animation: 'heroFadeUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.72s both',
              }}
            >
              <span>Mon–Fri 11 AM–7 PM</span>
              <span>•</span>
              <span>Sat 11 AM–4 PM</span>
              <span>•</span>
              <span className="text-[#163A34] font-semibold">Near Priyadarshini Park</span>
            </div>
          </div>

          {/* Hero Right: Large Image with Floating Glass Rating Card */}
          <div className="lg:col-span-6 xl:col-span-6 relative flex justify-center lg:justify-end">
            <div
              className="relative w-full max-w-lg rounded-3xl overflow-hidden shadow-[0_24px_60px_rgba(22,58,52,0.12)] border border-white/60 group"
              style={{
                animation: 'heroImgReveal 1.2s cubic-bezier(0.22, 1, 0.36, 1) 0.25s both',
              }}
            >
              {/* Image A */}
              <img
                src={CLINIC_IMAGES.hero}
                alt="Dr. Deepal's Dental Clinic Modern Suite in Malabar Hill"
                className="w-full h-[400px] sm:h-[480px] lg:h-[520px] object-cover image-hover-zoom"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#163A34]/40 via-transparent to-transparent pointer-events-none" />

              {/* Floating Glass Rating Card */}
              <div
                id="hero-glass-rating-card"
                className="absolute bottom-5 left-5 right-5 sm:left-6 sm:right-auto sm:max-w-xs glass-panel hover-lift glass-shimmer rounded-2xl p-5 sm:p-6"
                style={{
                  animation: 'heroGlassCard 1s cubic-bezier(0.22, 1, 0.36, 1) 0.8s both',
                }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold tracking-wider text-[#B56F5B] uppercase">
                    Google Verified
                  </span>
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#B56F5B] text-[#B56F5B]" />
                    ))}
                  </div>
                </div>

                <div className="flex items-baseline gap-2 mb-1">
                  <div className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#163A34]">
                    <AnimatedCounter end={CLINIC_DATA.rating.score} decimals={1} duration={1600} />
                  </div>
                  <span className="text-sm font-bold text-[#163A34]">★ Rating</span>
                </div>

                <p className="text-xs font-semibold text-[#163A34]/90">
                  Based on{' '}
                  <span className="font-extrabold text-[#163A34]">
                    <AnimatedCounter end={CLINIC_DATA.rating.reviewCount} decimals={0} duration={1700} />
                  </span>{' '}
                  Google Reviews
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Keyframes */}
      <style>{`
        @keyframes heroFadeUp {
          from {
            opacity: 0;
            transform: translateY(35px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes heroGlassCard {
          from {
            opacity: 0;
            transform: translateY(20px) scale(0.92);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes heroImgReveal {
          from {
            opacity: 0;
            transform: scale(1.05);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </section>
  );
};
