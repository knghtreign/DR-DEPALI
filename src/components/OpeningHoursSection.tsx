import React from 'react';
import { CLINIC_DATA } from '../data/clinicData';
import { Clock, Calendar, Sparkles, AlertCircle } from 'lucide-react';

export const OpeningHoursSection: React.FC = () => {
  return (
    <section id="hours" className="py-16 sm:py-24 relative bg-[#F8F7F3]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="glass-panel glass-card-hover rounded-3xl p-8 sm:p-12 shadow-xl border border-white/80 text-center">
          {/* Label */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAF0EC] border border-[rgba(21,50,44,0.08)] text-[#15322C] text-xs font-bold uppercase tracking-wider mb-4">
            <Clock className="w-3.5 h-3.5 text-[#AD9A74]" />
            <span>CLINIC SCHEDULE</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#17201D] mb-4">
            Consultation & Clinic Hours
          </h2>

          <p className="text-sm sm:text-base text-[#17201D]/75 leading-relaxed max-w-xl mx-auto mb-8">
            Planned appointments and walk-in consultations during dedicated operating hours.
          </p>

          {/* Schedule Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 max-w-2xl mx-auto mb-8">
            {/* Weekdays */}
            <div className="p-6 rounded-2xl bg-[#EAF0EC]/70 border border-[rgba(21,50,44,0.08)] text-left flex flex-col justify-between">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#15322C]">
                  Monday – Friday
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
              </div>
              <div className="text-xl sm:text-2xl font-bold text-[#15322C]">
                {CLINIC_DATA.hours.weekdays}
              </div>
              <p className="text-[11px] text-[#17201D]/60 mt-2">
                Morning & Evening Consultations
              </p>
            </div>

            {/* Saturday */}
            <div className="p-6 rounded-2xl bg-[#EAF0EC]/70 border border-[rgba(21,50,44,0.08)] text-left flex flex-col justify-between">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#15322C]">
                  Saturday
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
              </div>
              <div className="text-xl sm:text-2xl font-bold text-[#15322C]">
                {CLINIC_DATA.hours.saturday}
              </div>
              <p className="text-[11px] text-[#17201D]/60 mt-2">
                Afternoon Session
              </p>
            </div>
          </div>

          <p className="text-xs text-[#17201D]/70 max-w-md mx-auto">
            Please call <strong className="text-[#15322C]">{CLINIC_DATA.phone.display}</strong> prior to your visit to confirm prompt scheduling.
          </p>

        </div>

      </div>
    </section>
  );
};
