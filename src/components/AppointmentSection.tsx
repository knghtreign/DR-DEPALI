import React, { useState } from 'react';
import { CLINIC_DATA } from '../data/clinicData';
import { BookingFormData } from '../types';
import { ScrollReveal } from './ScrollReveal';
import { Calendar, Phone, User, CheckCircle2, Send, Sparkles } from 'lucide-react';

interface AppointmentSectionProps {
  initialTreatment?: string;
}

export const AppointmentSection: React.FC<AppointmentSectionProps> = ({ initialTreatment = '' }) => {
  const [formData, setFormData] = useState<BookingFormData>({
    name: '',
    phone: '',
    preferredDate: '',
    preferredTime: '11:00 AM',
    reasonForVisit: initialTreatment || 'General Consultation',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  const handleWhatsAppDirect = () => {
    const text = `Hello Dr. Deepal's Dental Clinic, my name is ${formData.name || 'Patient'}. I would like to request an appointment on ${formData.preferredDate || 'soon'} for ${formData.reasonForVisit}. Phone: ${formData.phone}`;
    window.open(`https://wa.me/917977776136?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="appointment" className="py-20 sm:py-28 relative bg-[#163A34] text-[#F7F3EA] overflow-hidden">
      {/* Decorative ambient background accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#B56F5B]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          <ScrollReveal type="fade-up" delay={0}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-[#F7F3EA] text-xs font-bold uppercase tracking-wider mb-4 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-[#B56F5B]" />
              <span>RESERVE YOUR VISIT</span>
            </div>
          </ScrollReveal>

          <ScrollReveal type="fade-up" delay={90}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4">
              Book an Appointment
            </h2>
          </ScrollReveal>

          <ScrollReveal type="fade-up" delay={180}>
            <p className="text-base sm:text-lg text-[#F7F3EA]/75 leading-relaxed">
              Schedule your consultation with Dr. Deepal at our Malabar Hill clinic.
            </p>
          </ScrollReveal>
        </div>

        {/* Large Translucent Glass Booking Panel */}
        <ScrollReveal type="glass-card" delay={100}>
          <div className="max-w-3xl mx-auto glass-panel-deep rounded-3xl p-6 sm:p-10 lg:p-12 shadow-2xl relative border border-white/20">
            {submitted ? (
              <div className="text-center py-8 sm:py-12 animate-in fade-in zoom-in-95 duration-500">
                <div className="w-16 h-16 rounded-full bg-[#B56F5B]/20 border border-[#B56F5B] text-[#B56F5B] flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                  Appointment Request Received
                </h3>

                <p className="text-base text-[#F7F3EA]/80 leading-relaxed max-w-md mx-auto mb-8">
                  Thank you, <strong className="text-white">{formData.name}</strong>. Dr. Deepal's clinic will contact you shortly at <strong className="text-[#B56F5B]">{formData.phone}</strong> to confirm your appointment.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button
                    onClick={handleWhatsAppDirect}
                    className="btn-primary w-full sm:w-auto px-7 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg cursor-pointer"
                  >
                    Confirm via WhatsApp
                  </button>

                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn-secondary-outline w-full sm:w-auto px-7 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider"
                  >
                    New Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div>
                    <label htmlFor="booking-name" className="block text-xs font-bold uppercase tracking-wider text-[#F7F3EA] mb-2">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-[#F7F3EA]/50 absolute left-4 top-3.5" />
                      <input
                        id="booking-name"
                        type="text"
                        required
                        placeholder="e.g. Rahul Mehta"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 text-sm focus:outline-none focus:border-[#B56F5B] focus:ring-1 focus:ring-[#B56F5B] transition-colors"
                      />
                    </div>
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label htmlFor="booking-phone" className="block text-xs font-bold uppercase tracking-wider text-[#F7F3EA] mb-2">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-[#F7F3EA]/50 absolute left-4 top-3.5" />
                      <input
                        id="booking-phone"
                        type="tel"
                        required
                        placeholder="e.g. 079777 76136"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 text-sm focus:outline-none focus:border-[#B56F5B] focus:ring-1 focus:ring-[#B56F5B] transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Preferred Date */}
                  <div>
                    <label htmlFor="booking-date" className="block text-xs font-bold uppercase tracking-wider text-[#F7F3EA] mb-2">
                      Preferred Date *
                    </label>
                    <div className="relative">
                      <Calendar className="w-4 h-4 text-[#F7F3EA]/50 absolute left-4 top-3.5" />
                      <input
                        id="booking-date"
                        type="date"
                        required
                        value={formData.preferredDate}
                        onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                        className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white text-sm focus:outline-none focus:border-[#B56F5B] focus:ring-1 focus:ring-[#B56F5B] transition-colors [color-scheme:dark]"
                      />
                    </div>
                  </div>

                  {/* Reason for Visit */}
                  <div>
                    <label htmlFor="booking-reason" className="block text-xs font-bold uppercase tracking-wider text-[#F7F3EA] mb-2">
                      Reason for Visit *
                    </label>
                    <select
                      id="booking-reason"
                      value={formData.reasonForVisit}
                      onChange={(e) => setFormData({ ...formData, reasonForVisit: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#163A34] border border-white/20 text-white text-sm focus:outline-none focus:border-[#B56F5B] focus:ring-1 focus:ring-[#B56F5B] transition-colors"
                    >
                      <option value="General Consultation">General Consultation</option>
                      <option value="Preventive Care & Hygiene">Preventive Care & Hygiene</option>
                      <option value="Restorative Treatments">Restorative Treatments</option>
                      <option value="Aesthetic Dentistry">Aesthetic Dentistry</option>
                      <option value="Tooth Discomfort / Checkup">Tooth Discomfort / Checkup</option>
                    </select>
                  </div>
                </div>

                {/* Submit Action Button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={loading}
                    id="appointment-submit-btn"
                    className="btn-primary w-full py-4 px-8 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {loading ? (
                      <span>Processing...</span>
                    ) : (
                      <>
                        <span>BOOK AN APPOINTMENT</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>

                {/* Direct Telephone Scheduling Callout */}
                <div className="text-center pt-2">
                  <p className="text-xs text-[#F7F3EA]/70">
                    Prefer direct calling? Contact us at{' '}
                    <a href={CLINIC_DATA.phone.telLink} className="text-[#B56F5B] font-bold underline hover:text-white transition-colors">
                      {CLINIC_DATA.phone.display}
                    </a>
                  </p>
                </div>
              </form>
            )}
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};
