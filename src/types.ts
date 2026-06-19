export interface Property {
  id: string;
  title: string;
  description: string;
  price: number; // For sorting and filtering
  displayPrice: string; // e.g. "PKR 2.25 Crore" or "PKR 65,000 / Month"
  location: string; // e.g., "Danish Abad", "Hayatabad", "Canal Road", "Regi Model Town", "University Road"
  propertyType: "House" | "Apartment" | "Plot" | "Commercial" | "Office";
  purpose: "Buy" | "Rent";
  bedrooms: number | null;
  bathrooms: number | null;
  areaSize: string; // e.g. "5 Marla", "10 Marla", "1 Kanal", "250 Sq Ft"
  image: string; // Primary image URL
  gallery: string[]; // Additional listing images
  isFeatured: boolean;
  amenities: string[];
  agentName: string;
  agentPhone: string;
  postedDate: string;
  views: number;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  comment: string;
  avatar: string;
  rating: number;
}

export interface Inquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  propertyId?: string;
  propertyTitle?: string;
  requirement: string;
  message?: string;
  status: "New" | "Contacted" | "Closed";
  submittedAt: string;
}

export interface BusinessStats {
  listingsCount: number;
  happyClients: number;
  rating: string;
  agencyStatus: string;
}
