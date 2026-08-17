import React from 'react';
import { CLINIC_DATA, CLINIC_IMAGES } from '../data/clinicData';
import { ScrollReveal } from './ScrollReveal';
import { MapPin, Navigation, Phone, Sparkles, Clock, Compass } from 'lucide-react';

export const LocationSection: React.FC = () => {
  return (
    <section id="location" className="py-20 sm:py-28 relative bg-[#F7F3EA] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          <ScrollReveal type="fade-up" delay={0}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[rgba(255,255,255,0.7)] border border-[rgba(22,58,52,0.12)] text-[#163A34] text-xs font-bold uppercase tracking-wider mb-4 backdrop-blur-md shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#B56F5B]" />
              <span>VISIT THE CLINIC</span>
            </div>
          </ScrollReveal>

          <ScrollReveal type="fade-up" delay={90}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#163A34] mb-4">
              Location & Operating Schedule
            </h2>
          </ScrollReveal>

          <ScrollReveal type="fade-up" delay={180}>
            <p className="text-base sm:text-lg text-[#163A34]/80 leading-relaxed">
              Located near Priyadarshini Park on L.D. Ruparel Marg in Malabar Hill, Mumbai.
            </p>
          </ScrollReveal>
        </div>

        {/* Location & Hours Bento Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          
          {/* Left Column: Interactive Map & Clinic Area Image F */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Interactive Map */}
            <ScrollReveal type="slide-left" delay={0}>
              <div className="rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(22,58,52,0.1)] border border-white/70 h-[320px] sm:h-[360px] relative bg-[#E8E4DC]">
                <iframe
                  title="Dr. Deepal's Dental Clinic Location Map"
                  src={CLINIC_DATA.mapEmbedSrc}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full grayscale-[10%] contrast-[105%]"
                />
              </div>
            </ScrollReveal>

            {/* Location Image F with Glass Caption */}
            <ScrollReveal type="fade-up" delay={100}>
              <div className="relative rounded-3xl overflow-hidden shadow-lg border border-white/60 h-[180px] sm:h-[220px] group">
                <img
                  src={CLINIC_IMAGES.location}
                  alt="Malabar Hill Priyadarshini Park vicinity"
                  className="w-full h-full object-cover image-hover-zoom"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#163A34]/70 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between text-white">
                  <div className="flex items-center gap-2 text-xs font-semibold">
                    <Compass className="w-4 h-4 text-[#B56F5B]" />
                    <span>L.D. Ruparel Marg, Near Priyadarshini Park, Gate No. 2</span>
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-md">
                    Malabar Hill
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Glass Address Card & Hours */}
          <div className="lg:col-span-5 flex flex-col justify-between glass-panel hover-lift rounded-3xl p-7 sm:p-9 shadow-xl border border-white/80">
            <div>
              {/* Address Header */}
              <div className="flex items-center gap-3.5 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-[#163A34] text-[#F7F3EA] flex items-center justify-center shadow-md">
                  <MapPin className="w-6 h-6 text-[#B56F5B]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#163A34]">
                    Clinic Address
                  </h3>
                  <p className="text-xs text-[#B56F5B] font-bold uppercase tracking-wider">
                    Dr. Deepal's Dental Clinic
                  </p>
                </div>
              </div>

              {/* Exact Address Format */}
              <div className="space-y-1.5 mb-6 text-[#163A34] text-sm sm:text-base leading-relaxed">
                <p className="font-bold">{CLINIC_DATA.address.line1}</p>
                <p className="font-medium">{CLINIC_DATA.address.line2}</p>
                <p className="text-[#B56F5B] font-semibold">{CLINIC_DATA.address.landmark}</p>
                <p className="font-medium">{CLINIC_DATA.address.locality}, {CLINIC_DATA.address.city}</p>
                <p className="font-medium">{CLINIC_DATA.address.state} {CLINIC_DATA.address.pincode}</p>
              </div>

              {/* Operating Hours Box */}
              <div className="p-4 sm:p-5 rounded-2xl bg-white/75 border border-[rgba(22,58,52,0.08)] mb-6 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="w-4 h-4 text-[#B56F5B]" />
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#163A34]">
                    Operating Hours
                  </h4>
                </div>
                <div className="space-y-2 text-xs sm:text-sm">
                  <div className="flex justify-between items-center py-1 border-b border-[rgba(22,58,52,0.06)]">
                    <span className="font-medium text-[#163A34]">Monday – Friday</span>
                    <span className="font-bold text-[#163A34]">{CLINIC_DATA.hours.weekdays}</span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="font-medium text-[#163A34]">Saturday</span>
                    <span className="font-bold text-[#163A34]">{CLINIC_DATA.hours.saturday}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-4 border-t border-[rgba(22,58,52,0.1)]">
              <a
                href={CLINIC_DATA.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="location-directions-btn"
                className="btn-primary w-full py-4 px-6 rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
              >
                <Navigation className="w-4 h-4" />
                <span>GET DIRECTIONS</span>
              </a>

              <a
                href={CLINIC_DATA.phone.telLink}
                id="location-call-btn"
                className="btn-secondary-outline w-full py-4 px-6 rounded-full text-xs font-bold tracking-wider flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-[#B56F5B]" />
                <span>CALL NOW {CLINIC_DATA.phone.display}</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
