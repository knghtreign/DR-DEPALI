export interface ClinicInfo {
  name: string;
  doctorName: string;
  businessType: string;
  address: {
    line1: string;
    line2: string;
    landmark: string;
    locality: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
    fullFormatted: string;
  };
  phone: {
    display: string;
    raw: string;
    telLink: string;
    whatsappLink: string;
  };
  rating: {
    score: number;
    reviewCount: number;
    platform: string;
  };
  hours: {
    weekdays: string;
    saturday: string;
    sunday: string | null;
  };
  mapUrl: string;
  mapEmbedSrc: string;
}

export interface DentalTreatment {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  suitableFor: string[];
}

export interface PatientReviewHighlight {
  id: string;
  author: string;
  rating: number;
  date: string;
  content: string;
  tag: string;
}

export interface BookingFormData {
  name: string;
  phone: string;
  preferredDate: string;
  preferredTime: string;
  reasonForVisit: string;
  notes?: string;
}
