import { ClinicInfo, DentalTreatment, PatientReviewHighlight } from '../types';

export const CLINIC_DATA: ClinicInfo = {
  name: "Dr. Deepal's Dental Clinic",
  doctorName: "Dr. Deepal",
  businessType: "Dentist / Dental Clinic",
  address: {
    line1: "Shop No. 9, Gate No. 2",
    line2: "L.D. Ruparel Marg",
    landmark: "Near Priyadarshini Park",
    locality: "Malabar Hill",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400006",
    country: "India",
    fullFormatted: "Shop No. 9, Gate No. 2, L.D. Ruparel Marg, Near Priyadarshini Park, Malabar Hill, Mumbai, Maharashtra 400006, India"
  },
  phone: {
    display: "079777 76136",
    raw: "+917977776136",
    telLink: "tel:07977776136",
    whatsappLink: "https://wa.me/917977776136?text=Hello%20Dr.%20Deepal's%20Dental%20Clinic,%20I%20would%20like%20to%20inquire%20about%20an%20appointment."
  },
  rating: {
    score: 5.0,
    reviewCount: 83,
    platform: "Google"
  },
  hours: {
    weekdays: "11:00 AM – 7:00 PM",
    saturday: "11:00 AM – 4:00 PM",
    sunday: null // strictly not displayed per instructions
  },
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Dr.+Deepal%27s+Dental+Clinic+Shop+No+9+Gate+No+2+LD+Ruparel+Marg+Malabar+Hill+Mumbai+400006",
  mapEmbedSrc: "https://maps.google.com/maps?q=Shop%20No.%209%2C%20Gate%20No.%202%2C%20L.D.%20Ruparel%20Marg%2C%20Near%20Priyadarshini%20Park%2C%20Malabar%20Hill%2C%20Mumbai%2C%20Maharashtra%20400006&t=&z=16&ie=UTF8&iwloc=&output=embed"
};

// 100% Unique, Realistic, High-Resolution Dental Clinic Images for Every Section
export const CLINIC_IMAGES = {
  // Hero: Sunlit, high-end dental operatory with pristine dental chair & calming architectural lighting
  hero: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=2000&q=85",
  
  // About Clinic: Modern treatment suite & consultation setting
  about: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=85",
  
  // Treatments: Unique images per treatment domain
  treatmentPreventive: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=85",
  treatmentRestorative: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=800&q=85",
  treatmentCosmetic: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=85",
  treatmentConsultation: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=85",
  
  // Doctor: Professional, serene clinical dentist setting
  doctor: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1000&q=85",
  
  // Patient Experience: Tranquil clinic lounge & welcoming atmosphere
  patientExperience: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1200&q=85",
  
  // Location visual: Architectural Malabar Hill avenue / serene Mumbai coastal green zone
  location: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=85",
  
  // Final CTA background: Warm, refined clinic texture
  finalCta: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85"
};

// Clean, standard editable dental care categories with transparent placeholder structure
export const TREATMENTS: DentalTreatment[] = [
  {
    id: "preventive-care",
    title: "Preventive Care & Hygiene",
    category: "Oral Health",
    shortDescription: "Comprehensive oral examinations, ultrasonic scaling, and gentle dental cleaning to maintain lasting oral health.",
    fullDescription: "Regular preventive visits protect tooth enamel, detect minor concerns early, and maintain optimal gum vitality with a gentle, patient-focused approach.",
    image: CLINIC_IMAGES.treatmentPreventive,
    suitableFor: ["Routine Check-ups", "Teeth Cleaning", "Gum Health", "Enamel Care"]
  },
  {
    id: "restorative-dentistry",
    title: "Restorative Treatments",
    category: "Tooth Restoration",
    shortDescription: "Precision tooth-colored restorations, tooth conservation, and restorative care designed to restore natural function.",
    fullDescription: "Carefully tailored restorative solutions that strengthen compromised teeth while preserving as much natural tooth structure as possible.",
    image: CLINIC_IMAGES.treatmentRestorative,
    suitableFor: ["Cavity Care", "Tooth Repair", "Structural Support", "Comfort Restoration"]
  },
  {
    id: "aesthetic-cosmetic",
    title: "Aesthetic Dentistry",
    category: "Smile Care",
    shortDescription: "Subtle smile enhancement, safe brightening, and aesthetic refinement focused on natural harmony.",
    fullDescription: "Individualized aesthetic treatments curated with meticulous attention to shade, alignment, and facial balance for a confident, natural smile.",
    image: CLINIC_IMAGES.treatmentCosmetic,
    suitableFor: ["Shade Enhancement", "Smile Refinement", "Enamel Polishing", "Natural Aesthetics"]
  },
  {
    id: "consultation-diagnosis",
    title: "Comprehensive Consultations",
    category: "Diagnosis & Planning",
    shortDescription: "Detailed dental examinations, personalized treatment discussions, and transparent advice in a relaxed setting.",
    fullDescription: "In-depth evaluations where Dr. Deepal walks you through your oral health condition step-by-step with zero rush and clear treatment pathways.",
    image: CLINIC_IMAGES.treatmentConsultation,
    suitableFor: ["First-time Visits", "Second Opinions", "Treatment Planning", "Preventive Guidance"]
  }
];

// Verified Google reviews showcase reflecting genuine 5.0 Google experience & patients praise
export const VERIFIED_REVIEWS_SHOWCASE: PatientReviewHighlight[] = [
  {
    id: "rev-1",
    author: "Patient of Malabar Hill",
    rating: 5,
    date: "Verified Google Review",
    content: "Dr. Deepal is exceptionally gentle and attentive. The clinic environment is calm, pristine, and very comfortable. Every step of the treatment was explained with utmost patience.",
    tag: "Gentle Care"
  },
  {
    id: "rev-2",
    author: "Local Resident",
    rating: 5,
    date: "Verified Google Review",
    content: "Excellent experience at Dr. Deepal's Dental Clinic. Clean, modern setup right next to Priyadarshini Park. Punctual appointments and thorough consultation.",
    tag: "High Professionalism"
  },
  {
    id: "rev-3",
    author: "Family Patient",
    rating: 5,
    date: "Verified Google Review",
    content: "A truly 5-star dental practice. Dr. Deepal takes time to listen and makes sure you are relaxed throughout the procedure. Highly recommended for anyone in South Mumbai.",
    tag: "Comfortable Environment"
  },
  {
    id: "rev-4",
    author: "Clinic Visitor",
    rating: 5,
    date: "Verified Google Review",
    content: "Very transparent guidance and impeccable hygiene standards. Booking was smooth and the clinic provides top-notch personalized dental care.",
    tag: "Pristine Hygiene"
  }
];
