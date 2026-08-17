import React, { useState } from 'react';
import { CLINIC_DATA, VERIFIED_REVIEWS_SHOWCASE } from '../data/clinicData';
import { AnimatedCounter } from './AnimatedCounter';
import { ScrollReveal } from './ScrollReveal';
import { Star, ExternalLink, ChevronLeft, ChevronRight, Sparkles, CheckCircle2 } from 'lucide-react';

export const ReviewsSection: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % VERIFIED_REVIEWS_SHOWCASE.length);
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + VERIFIED_REVIEWS_SHOWCASE.length) % VERIFIED_REVIEWS_SHOWCASE.length);
  };

  return (
    <section id="reviews" className="py-20 sm:py-28 relative bg-[#F7F3EA] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section with Animated Counters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 sm:mb-16 gap-6">
          <div>
            <ScrollReveal type="fade-up" delay={0}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[rgba(255,255,255,0.7)] border border-[rgba(22,58,52,0.12)] text-[#163A34] text-xs font-bold uppercase tracking-wider mb-4 backdrop-blur-md shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-[#B56F5B]" />
                <span>PATIENT TRUST</span>
              </div>
            </ScrollReveal>

            <ScrollReveal type="fade-up" delay={90}>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#163A34]">
                Verified Google Reviews
              </h2>
            </ScrollReveal>
          </div>

          {/* Rating Badge with Animated Counts */}
          <ScrollReveal type="glass-card" delay={180}>
            <div className="flex items-center gap-4 glass-panel px-6 py-4 rounded-2xl shadow-sm">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#B56F5B] text-[#B56F5B]" />
                ))}
              </div>
              <div className="h-8 w-px bg-[rgba(22,58,52,0.12)]" />
              <div>
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-extrabold text-[#163A34]">
                    <AnimatedCounter end={CLINIC_DATA.rating.score} decimals={1} duration={1600} />
                  </span>
                  <span className="text-xs text-[#B56F5B] font-bold">/ 5.0</span>
                </div>
                <p className="text-[11px] text-[#163A34]/70 font-semibold">
                  <AnimatedCounter end={CLINIC_DATA.rating.reviewCount} decimals={0} duration={1800} /> Google Reviews
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Desktop Review Cards Grid (Staggered Entrance) */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {VERIFIED_REVIEWS_SHOWCASE.map((review, index) => {
            const delayVal = (index * 100) as 0 | 100 | 200 | 300;
            return (
              <ScrollReveal key={review.id} type="fade-up" delay={delayVal}>
                <div
                  id={`review-card-${review.id}`}
                  className="glass-panel hover-lift glass-shimmer rounded-3xl p-6 h-full flex flex-col justify-between"
                >
                  <div>
                    {/* Rating & Tag */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-0.5">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-[#B56F5B] text-[#B56F5B]" />
                        ))}
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#E8E4DC] text-[#163A34]">
                        {review.tag}
                      </span>
                    </div>

                    {/* Review Body */}
                    <p className="text-xs sm:text-sm text-[#163A34]/85 leading-relaxed italic mb-6">
                      "{review.content}"
                    </p>
                  </div>

                  {/* Author & Verification */}
                  <div className="pt-4 border-t border-[rgba(22,58,52,0.08)] flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-[#163A34]">{review.author}</h4>
                      <p className="text-[10px] text-[#163A34]/60">{review.date}</p>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-[#163A34]" />
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden relative mb-10">
          <div className="glass-panel rounded-3xl p-6 min-h-[220px] flex flex-col justify-between shadow-lg">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-0.5">
                  {[...Array(VERIFIED_REVIEWS_SHOWCASE[activeSlide].rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#B56F5B] text-[#B56F5B]" />
                  ))}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#E8E4DC] text-[#163A34]">
                  {VERIFIED_REVIEWS_SHOWCASE[activeSlide].tag}
                </span>
              </div>

              <p className="text-sm text-[#163A34]/85 leading-relaxed italic mb-6">
                "{VERIFIED_REVIEWS_SHOWCASE[activeSlide].content}"
              </p>
            </div>

            <div className="pt-4 border-t border-[rgba(22,58,52,0.08)] flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold text-[#163A34]">{VERIFIED_REVIEWS_SHOWCASE[activeSlide].author}</h4>
                <p className="text-[10px] text-[#163A34]/60">{VERIFIED_REVIEWS_SHOWCASE[activeSlide].date}</p>
              </div>
              <CheckCircle2 className="w-4 h-4 text-[#163A34]" />
            </div>
          </div>

          {/* Carousel Navigation */}
          <div className="flex items-center justify-between mt-4">
            <button
              onClick={prevSlide}
              className="p-2 rounded-full glass-panel text-[#163A34] shadow-sm"
              aria-label="Previous Review"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-1.5">
              {VERIFIED_REVIEWS_SHOWCASE.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-2 rounded-full transition-all ${
                    activeSlide === idx ? 'w-6 bg-[#B56F5B]' : 'w-2 bg-[rgba(22,58,52,0.2)]'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="p-2 rounded-full glass-panel text-[#163A34] shadow-sm"
              aria-label="Next Review"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* View on Google Action */}
        <div className="text-center">
          <ScrollReveal type="fade-up" delay={200}>
            <a
              href={CLINIC_DATA.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="reviews-view-google-link"
              className="btn-secondary-outline inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider"
            >
              <span>View All 83 Reviews on Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#B56F5B]" />
            </a>
          </ScrollReveal>
        </div>

      </div>
    </section>
  );
};
