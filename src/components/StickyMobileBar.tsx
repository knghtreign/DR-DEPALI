import React from 'react';
import { CLINIC_DATA } from '../data/clinicData';
import { Phone, Calendar } from 'lucide-react';

interface StickyMobileBarProps {
  onOpenBooking: () => void;
}

export const StickyMobileBar: React.FC<StickyMobileBarProps> = ({ onOpenBooking }) => {
  return (
    <div
      id="sticky-mobile-action-bar"
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden p-3 bg-[rgba(255,255,255,0.75)] backdrop-blur-[24px] border-t border-white/60 shadow-[0_-8px_30px_rgba(22,58,52,0.12)]"
    >
      <div className="max-w-md mx-auto grid grid-cols-2 gap-3">
        {/* Call Button */}
        <a
          href={CLINIC_DATA.phone.telLink}
          id="mobile-sticky-call-btn"
          className="btn-secondary-outline flex items-center justify-center gap-2 py-3 px-4 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm"
        >
          <Phone className="w-3.5 h-3.5 text-[#B56F5B]" />
          <span>CALL</span>
        </a>

        {/* Book Appointment Button */}
        <button
          onClick={onOpenBooking}
          id="mobile-sticky-book-btn"
          className="btn-primary flex items-center justify-center gap-2 py-3 px-4 rounded-full text-xs font-bold uppercase tracking-wider shadow-md cursor-pointer"
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>BOOK APPOINTMENT</span>
        </button>
      </div>
    </div>
  );
};
