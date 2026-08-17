import React, { useState, useEffect } from 'react';
import { CLINIC_DATA } from '../data/clinicData';
import { Phone, Calendar, Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenBooking: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Treatments', href: '#treatments' },
    { name: 'Doctor', href: '#doctor' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Location', href: '#location' },
    { name: 'Contact', href: '#appointment' },
  ];

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled
          ? 'py-3 sm:py-4'
          : 'py-5 sm:py-7 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled
              ? 'px-5 py-2.5 sm:px-7 sm:py-3 rounded-full bg-[rgba(255,255,255,0.65)] backdrop-blur-[24px] border border-[rgba(255,255,255,0.65)] shadow-[0_16px_45px_rgba(22,58,52,0.08)]'
              : 'px-2 py-1'
          }`}
        >
          {/* Brand Logo & Clinic Title */}
          <a
            href="#hero"
            id="nav-brand-logo"
            className="flex items-center gap-3 group text-left focus:outline-none"
          >
            <div className="w-9 h-9 rounded-full bg-[#163A34] text-[#F7F3EA] flex items-center justify-center font-bold text-sm shadow-sm transition-transform duration-300 group-hover:scale-105">
              D
            </div>
            <div>
              <span className="block font-semibold text-[#163A34] tracking-tight text-base sm:text-lg leading-tight">
                {CLINIC_DATA.name}
              </span>
              <span className="block text-[11px] uppercase tracking-wider text-[#B56F5B] font-semibold">
                Malabar Hill, Mumbai
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-7" id="desktop-nav-links">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-[#163A34] hover:text-[#B56F5B] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#B56F5B] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Right CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={CLINIC_DATA.phone.telLink}
              id="nav-phone-link"
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold tracking-wider text-[#163A34] hover:text-[#B56F5B] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#B56F5B]" />
              <span>{CLINIC_DATA.phone.display}</span>
            </a>

            <button
              onClick={onOpenBooking}
              id="nav-book-appointment-btn"
              className="btn-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Appointment</span>
            </button>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={onOpenBooking}
              id="mobile-quick-book-btn"
              className="btn-primary inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide"
            >
              <span>Book</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="mobile-menu-toggle-btn"
              className="p-2 rounded-full bg-[rgba(255,255,255,0.75)] text-[#163A34] border border-[rgba(255,255,255,0.6)] backdrop-blur-md shadow-sm focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden mx-4 mt-2 p-5 rounded-2xl bg-[rgba(255,255,255,0.85)] backdrop-blur-[24px] border border-[rgba(255,255,255,0.75)] shadow-[0_20px_50px_rgba(22,58,52,0.12)] animate-in fade-in slide-in-from-top-4 duration-300"
        >
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 text-base font-medium text-[#163A34] hover:bg-[#E8E4DC] rounded-xl transition-colors"
              >
                {link.name}
              </a>
            ))}

            <div className="pt-3 border-t border-[rgba(22,58,52,0.08)] flex flex-col gap-2.5">
              <a
                href={CLINIC_DATA.phone.telLink}
                className="btn-secondary-outline flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-semibold text-sm"
              >
                <Phone className="w-4 h-4 text-[#B56F5B]" />
                <span>Call {CLINIC_DATA.phone.display}</span>
              </a>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="btn-primary flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-sm uppercase tracking-wider"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Appointment</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
