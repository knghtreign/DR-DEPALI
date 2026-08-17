import React from 'react';
import { CLINIC_DATA } from '../data/clinicData';
import { MapPin, Phone, Clock, Star } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#163A34] text-[#F7F3EA] pt-16 pb-24 md:pb-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          
          {/* Brand & Doctor Info */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-white/10 text-[#F7F3EA] flex items-center justify-center font-bold text-base border border-white/20">
                D
              </div>
              <div>
                <h3 className="font-bold text-lg text-white tracking-tight">
                  {CLINIC_DATA.name}
                </h3>
                <p className="text-xs text-[#B56F5B] uppercase tracking-wider font-bold">
                  Dentist: {CLINIC_DATA.doctorName}
                </p>
              </div>
            </div>

            <p className="text-sm text-[#F7F3EA]/75 leading-relaxed max-w-sm mb-6">
              Thoughtful dental care in Malabar Hill, Mumbai. Providing gentle, personalized oral healthcare in a tranquil environment.
            </p>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-[#F7F3EA]/80">
              <Star className="w-3.5 h-3.5 fill-[#B56F5B] text-[#B56F5B]" />
              <span>5.0 Rating • 83 Google Reviews</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#B56F5B] mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm text-[#F7F3EA]/75">
              <li>
                <a href="#hero" className="hover:text-[#B56F5B] transition-colors">Home</a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#B56F5B] transition-colors">About Clinic</a>
              </li>
              <li>
                <a href="#treatments" className="hover:text-[#B56F5B] transition-colors">Treatments</a>
              </li>
              <li>
                <a href="#doctor" className="hover:text-[#B56F5B] transition-colors">Dr. Deepal</a>
              </li>
              <li>
                <a href="#experience" className="hover:text-[#B56F5B] transition-colors">Patient Experience</a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#B56F5B] transition-colors">Google Reviews</a>
              </li>
              <li>
                <a href="#location" className="hover:text-[#B56F5B] transition-colors">Clinic Location</a>
              </li>
              <li>
                <a href="#appointment" className="hover:text-[#B56F5B] transition-colors">Book Appointment</a>
              </li>
            </ul>
          </div>

          {/* Contact & Hours Information */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#B56F5B] mb-3">
                Address
              </h4>
              <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F7F3EA]/75 leading-relaxed">
                <MapPin className="w-4 h-4 text-[#B56F5B] shrink-0 mt-1" />
                <span>
                  {CLINIC_DATA.address.line1}, {CLINIC_DATA.address.line2}, {CLINIC_DATA.address.landmark}, {CLINIC_DATA.address.locality}, {CLINIC_DATA.address.city} {CLINIC_DATA.address.pincode}
                </span>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#B56F5B] mb-3">
                Phone Contact
              </h4>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#F7F3EA]/75">
                <Phone className="w-4 h-4 text-[#B56F5B] shrink-0" />
                <a href={CLINIC_DATA.phone.telLink} className="hover:text-white font-semibold">
                  {CLINIC_DATA.phone.display}
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#B56F5B] mb-3">
                Working Hours
              </h4>
              <div className="flex items-start gap-2.5 text-xs text-[#F7F3EA]/75 space-y-1">
                <Clock className="w-4 h-4 text-[#B56F5B] shrink-0 mt-0.5" />
                <div>
                  <p>Mon–Fri: {CLINIC_DATA.hours.weekdays}</p>
                  <p>Sat: {CLINIC_DATA.hours.saturday}</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Copyright & Disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#F7F3EA]/60 gap-4">
          <p>© {new Date().getFullYear()} {CLINIC_DATA.name}. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Dedicated to gentle & professional dental healthcare in Malabar Hill
          </p>
        </div>

      </div>
    </footer>
  );
};
