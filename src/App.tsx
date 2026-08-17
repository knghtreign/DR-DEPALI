import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustSection } from './components/TrustSection';
import { AboutClinic } from './components/AboutClinic';
import { TreatmentsSection } from './components/TreatmentsSection';
import { DoctorSection } from './components/DoctorSection';
import { PatientExperience } from './components/PatientExperience';
import { ReviewsSection } from './components/ReviewsSection';
import { LocationSection } from './components/LocationSection';
import { AppointmentSection } from './components/AppointmentSection';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { AppointmentModal } from './components/AppointmentModal';
import { StickyMobileBar } from './components/StickyMobileBar';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTreatment, setSelectedTreatment] = useState<string>('');

  const handleOpenBooking = (treatmentName?: string) => {
    if (treatmentName) {
      setSelectedTreatment(treatmentName);
    } else {
      setSelectedTreatment('');
    }
    setModalOpen(true);
  };

  const handleCloseBooking = () => {
    setModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#F7F3EA] text-[#163A34] font-sans antialiased selection:bg-[#B56F5B] selection:text-white">
      {/* 1. Sticky & Morphing Glass Navbar */}
      <Navbar onOpenBooking={() => handleOpenBooking()} />

      <main>
        {/* 2. Hero Section */}
        <Hero onOpenBooking={() => handleOpenBooking()} />

        {/* 3. Verified Trust & Animated Statistics Section */}
        <TrustSection />

        {/* 4. About Clinic Section */}
        <AboutClinic />

        {/* 5. Dental Treatments Section */}
        <TreatmentsSection onOpenBooking={(t) => handleOpenBooking(t)} />

        {/* 6. Doctor Section (Meet the Dentist: Dr. Deepal) */}
        <DoctorSection onOpenBooking={() => handleOpenBooking()} />

        {/* 7. Patient Experience Section */}
        <PatientExperience />

        {/* 8. Verified Google Reviews Section */}
        <ReviewsSection />

        {/* 9. Clinic Location & Hours Schedule Section */}
        <LocationSection />

        {/* 10. Deep Forest Glass Appointment Booking Section */}
        <AppointmentSection initialTreatment={selectedTreatment} />

        {/* 11. Final Call-to-Action Section */}
        <FinalCTA onOpenBooking={() => handleOpenBooking()} />
      </main>

      {/* 12. Deep Forest Footer */}
      <Footer />

      {/* Interactive Global Appointment Modal */}
      <AppointmentModal
        isOpen={modalOpen}
        onClose={handleCloseBooking}
        defaultTreatment={selectedTreatment}
      />

      {/* Fixed Bottom Mobile Glass Bar */}
      <StickyMobileBar onOpenBooking={() => handleOpenBooking()} />
    </div>
  );
}
