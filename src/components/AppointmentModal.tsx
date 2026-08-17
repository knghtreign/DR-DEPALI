import React, { useState } from 'react';
import { CLINIC_DATA } from '../data/clinicData';
import { BookingFormData } from '../types';
import { X, Calendar, Phone, User, CheckCircle2, Send, Sparkles } from 'lucide-react';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTreatment?: string;
}

export const AppointmentModal: React.FC<AppointmentModalProps> = ({
  isOpen,
  onClose,
  defaultTreatment = '',
}) => {
  const [formData, setFormData] = useState<BookingFormData>({
    name: '',
    phone: '',
    preferredDate: '',
    preferredTime: '11:00 AM',
    reasonForVisit: defaultTreatment || 'General Consultation',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  const handleWhatsApp = () => {
    const text = `Hello Dr. Deepal's Dental Clinic, my name is ${formData.name || 'Patient'}. I would like to request an appointment on ${formData.preferredDate || 'soon'} for ${formData.reasonForVisit}. Phone: ${formData.phone}`;
    window.open(`https://wa.me/917977776136?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div
      id="global-appointment-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#163A34]/75 backdrop-blur-md animate-in fade-in duration-300"
    >
      <div className="relative w-full max-w-lg glass-panel rounded-3xl p-6 sm:p-9 shadow-2xl border border-white/80 max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-[#E8E4DC] text-[#163A34] hover:bg-white transition-colors focus:outline-none"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-6">
            <div className="w-14 h-14 rounded-full bg-[#B56F5B]/20 border border-[#B56F5B] text-[#B56F5B] flex items-center justify-center mx-auto mb-5 shadow-lg">
              <CheckCircle2 className="w-7 h-7" />
            </div>

            <h3 className="text-2xl font-bold text-[#163A34] mb-2">
              Appointment Request Sent
            </h3>

            <p className="text-sm text-[#163A34]/80 leading-relaxed mb-6">
              Thank you, <strong>{formData.name}</strong>. Dr. Deepal's clinic has received your request. We will connect with you at <strong className="text-[#B56F5B]">{formData.phone}</strong> shortly.
            </p>

            <div className="space-y-3">
              <button
                onClick={handleWhatsApp}
                className="btn-primary w-full py-3.5 px-6 rounded-full text-xs font-bold uppercase tracking-wider shadow-md"
              >
                Send via WhatsApp for Fast Confirmation
              </button>

              <button
                onClick={onClose}
                className="btn-secondary-outline w-full py-3 px-6 rounded-full text-xs font-semibold uppercase tracking-wider"
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-6 text-left">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E8E4DC] text-[#163A34] text-[11px] font-bold uppercase tracking-wider mb-2">
                <Sparkles className="w-3 h-3 text-[#B56F5B]" />
                <span>DR. DEEPAL'S DENTAL CLINIC</span>
              </div>
              <h3 className="text-2xl font-bold text-[#163A34]">
                Book Your Visit
              </h3>
              <p className="text-xs text-[#163A34]/75">
                Malabar Hill, Mumbai • Near Priyadarshini Park
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#163A34] mb-1.5">
                  Your Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white border border-[rgba(22,58,52,0.15)] text-sm text-[#163A34] focus:outline-none focus:border-[#B56F5B]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#163A34] mb-1.5">
                  Phone Number *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 079777 76136"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white border border-[rgba(22,58,52,0.15)] text-sm text-[#163A34] focus:outline-none focus:border-[#B56F5B]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#163A34] mb-1.5">
                  Preferred Date *
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
                  <input
                    type="date"
                    required
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white border border-[rgba(22,58,52,0.15)] text-sm text-[#163A34] focus:outline-none focus:border-[#B56F5B]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#163A34] mb-1.5">
                  Reason for Visit *
                </label>
                <select
                  value={formData.reasonForVisit}
                  onChange={(e) => setFormData({ ...formData, reasonForVisit: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[rgba(22,58,52,0.15)] text-sm text-[#163A34] focus:outline-none focus:border-[#B56F5B]"
                >
                  <option value="General Consultation">General Consultation</option>
                  <option value="Preventive Care & Hygiene">Preventive Care & Hygiene</option>
                  <option value="Restorative Treatments">Restorative Treatments</option>
                  <option value="Aesthetic Dentistry">Aesthetic Dentistry</option>
                  <option value="Tooth Discomfort / Checkup">Tooth Discomfort / Checkup</option>
                </select>
              </div>

              <div className="pt-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full py-3.5 px-6 rounded-full text-xs font-bold uppercase tracking-wider shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  {loading ? (
                    <span>Submitting...</span>
                  ) : (
                    <>
                      <span>CONFIRM APPOINTMENT REQUEST</span>
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>

              <div className="text-center pt-2">
                <a
                  href={CLINIC_DATA.phone.telLink}
                  className="text-xs text-[#163A34] font-semibold hover:underline"
                >
                  Or call directly: {CLINIC_DATA.phone.display}
                </a>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
