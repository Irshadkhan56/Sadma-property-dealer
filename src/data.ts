import { Property, Service, Testimonial } from "./types";

export const INITIAL_PROPERTIES: Property[] = [
  {
    id: "prop-1",
    title: "5 Marla Premium Luxury House",
    description: "A beautifully constructed modern 5 Marla house located in the heart of Danish Abad, Peshawar. Features state-of-the-art tile flooring, wood paneling, an elegant double-kitchen setup, customized wardrobes, and a spacious drawing room for guest hospitality. Ideal for families seeking comfort and a premium lifestyle close to top universities.",
    price: 22500000,
    displayPrice: "PKR 2.25 Crore",
    location: "Danish Abad",
    propertyType: "House",
    purpose: "Buy",
    bedrooms: 3,
    bathrooms: 4,
    areaSize: "5 Marla",
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80"
    ],
    isFeatured: true,
    amenities: ["Sui Gas", "Electricity Available", "Sweet Drinking Water", "24/7 Gated Guard Security", "Car Garage", "Double Kitchen"],
    agentName: "Saddam Khan",
    agentPhone: "0315-9027229",
    postedDate: "2026-06-15",
    views: 142
  },
  {
    id: "prop-2",
    title: "10 Marla Corner Executive Mansion",
    description: "Superb architectural design at a prime corner sector in Hayatabad Phase 4. Boasts vast visual clearances, double story structure with separate access stairs (great for dual family sharing or rental yield). Facing a beautiful public park, boasting high-grade marble baths, 2-car covered parking, and an airy courtyard.",
    price: 48500000,
    displayPrice: "PKR 4.85 Crore",
    location: "Hayatabad",
    propertyType: "House",
    purpose: "Buy",
    bedrooms: 5,
    bathrooms: 6,
    areaSize: "10 Marla",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80"
    ],
    isFeatured: true,
    amenities: ["Corner Plot", "Opposite Park", "Gas Pipeline", "Underground Water Tank", "CCTV Security", "Servant Quarter"],
    agentName: "Saddam Khan",
    agentPhone: "0315-9027229",
    postedDate: "2026-06-18",
    views: 289
  },
  {
    id: "prop-3",
    title: "Modern Commercial Shop on Canal Road",
    description: "An exceptional commercial investment opportunity on main Canal Road Danish Abad. This high-traffic double-frontage boutique shop guarantees unmatched commercial visibility and consistent walking traffic. Perfect for pharmacies, corporate outlets, custom boutiques, or high-value mobile franchises. Yields strong immediate rental income.",
    price: 14500000,
    displayPrice: "PKR 1.45 Crore",
    location: "Canal Road",
    propertyType: "Commercial",
    purpose: "Buy",
    bedrooms: null,
    bathrooms: 1,
    areaSize: "250 Sq Ft",
    image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80"
    ],
    isFeatured: true,
    amenities: ["Canal Road Facing", "Commercial Parking", "Electricity Submeter", "Tiled Flooring", "Fire Extinguisher System"],
    agentName: "Saddam Khan",
    agentPhone: "0315-9027229",
    postedDate: "2026-06-10",
    views: 95
  },
  {
    id: "prop-4",
    title: "Residential Plot Sector C - Regi Model Town",
    description: "Premium level-ground residential plot in Regi Model Town (Sector C) Peshawar. Excellent rectangular dimensions, street width of 40 feet, electricity lines laid, and immediate possession available. Perfect location for immediate home construction or long-term high-return property appreciation. Complete clean documentation file.",
    price: 9500000,
    displayPrice: "PKR 95 Lakh",
    location: "Regi Model Town",
    propertyType: "Plot",
    purpose: "Buy",
    bedrooms: null,
    bathrooms: null,
    areaSize: "10 Marla",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80"
    ],
    isFeatured: false,
    amenities: ["Near Grid Station", "Sewerage Line Ready", "Boundary Wall Approved", "Corner Frontage Potential", "40 Feet Street"],
    agentName: "Saddam Khan",
    agentPhone: "0315-9027229",
    postedDate: "2026-06-12",
    views: 110
  },
  {
    id: "prop-5",
    title: "Luxury Furnished Apartment University Road",
    description: "A meticulously styled two-bedroom executive suite apartment overlooking main University Road, Peshawar. Highly secure multi-tier gated high-rise complex with dedicated underground card-access residence parking. Premium European kitchen, split AC cooling units, high-speed fiber internet and custom modern fittings.",
    price: 65000,
    displayPrice: "PKR 65,000 / Month",
    location: "University Road",
    propertyType: "Apartment",
    purpose: "Rent",
    bedrooms: 2,
    bathrooms: 2,
    areaSize: "1,200 Sq Ft",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=80"
    ],
    isFeatured: true,
    amenities: ["Elevator Lift", "Standby Generator", "Dedicated Basement Parking", "Sui Gas Cooking", "Security Access Card System", "Broadband Fiber Installed"],
    agentName: "Saddam Khan",
    agentPhone: "0315-9027229",
    postedDate: "2026-06-17",
    views: 312
  },
  {
    id: "prop-6",
    title: "1 Kanal Elite Mansion Danish Abad",
    description: "An unbelievable royal-class 1 Kanal residence located near Canal Road, Danish Abad. This master-crafted estate features imported granite flooring, magnificent formal design, 6 bedrooms with attached designer walk-in closets, lush green peripheral lawn landscaping, private office room, and a grand dining hall.",
    price: 115000000,
    displayPrice: "PKR 11.5 Crore",
    location: "Danish Abad",
    propertyType: "House",
    purpose: "Buy",
    bedrooms: 6,
    bathrooms: 7,
    areaSize: "1 Kanal",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80"
    ],
    isFeatured: false,
    amenities: ["Lush Green Lawn", "Private Security Guard Post", "Commercial Grade Generator Backup", "Water Filtration Plant", "Double Car Porch", "Boring Water + Govt Connection"],
    agentName: "Saddam Khan",
    agentPhone: "0315-9027229",
    postedDate: "2026-06-14",
    views: 421
  },
  {
    id: "prop-7",
    title: "Chic Executive Studio Danish Abad",
    description: "Modern, compact, easily maintainable premium studio apartment on Danish Abad Canal Road. Perfect for bachelor students, dynamic university faculty, or single working professionals who desire direct road accessibility and safe, peaceful housing. Fully integrated security system.",
    price: 32000,
    displayPrice: "PKR 32,000 / Month",
    location: "Danish Abad",
    propertyType: "Apartment",
    purpose: "Rent",
    bedrooms: 1,
    bathrooms: 1,
    areaSize: "550 Sq Ft",
    image: "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80"
    ],
    isFeatured: false,
    amenities: ["Washing Utility Area", "Gated Security Guard", "Constant Sweet Water Well", "CCTV Monitoring", "Pre-installed AC Outlets"],
    agentName: "Saddam Khan",
    agentPhone: "0315-9027229",
    postedDate: "2026-06-19",
    views: 74
  },
  {
    id: "prop-8",
    title: "1 Kanal Luxury Plot DHA Sector A",
    description: "Highly coveted 1 Kanal residential land vacancy in the ultimate prime sector of DHA Peshawar. Super close to the main Sector Commercial Zone, Sector A Central Mosque, and beautiful parks. Possession given, utility bills initiated. Ready for construction with standard DHA-mandated building structures.",
    price: 19500000,
    displayPrice: "PKR 1.95 Crore",
    location: "DHA Peshawar",
    propertyType: "Plot",
    purpose: "Buy",
    bedrooms: null,
    bathrooms: null,
    areaSize: "1 Kanal",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80",
    gallery: [],
    isFeatured: false,
    amenities: ["DHA Possession Clearance", "Sewerage Pipe Infrastructure Connected", "Underground Electricity Grid", "Armed Security Patrols", "Vast Green Belt Facing"],
    agentName: "Saddam Khan",
    agentPhone: "0315-9027229",
    postedDate: "2026-06-08",
    views: 185
  }
];

export const SERVICES: Service[] = [
  {
    id: "srv-1",
    title: "Property Buying Assistance",
    description: "Helping families and institutional players match their criteria with flawless property selection, legally checked files, and optimal transparent transactions in Danish Abad, Hayatabad, and beyond.",
    iconName: "Home"
  },
  {
    id: "srv-2",
    title: "Property Selling Assistance",
    description: "Guaranteeing you market maximum prices. We market your houses, commercial outlets, and residential slots to a vast pool of local and overseas Pakistani buyers through professional photography and verified networks.",
    iconName: "TrendingUp"
  },
  {
    id: "srv-3",
    title: "Rental Property Management",
    description: "End-to-end landlord assistance: complete tenant screening, legal tenancy agreements formulation, security deposit handovers, and monthly rent collection maintenance with absolute mental peace.",
    iconName: "Key"
  },
  {
    id: "srv-4",
    title: "Investment Consultation",
    description: "In-depth analytics for high-performance capital placement. We guide you on high-appreciation zones, multi-fold plot investments (e.g., DHA, Regi), and secure retail shop yields for monthly cash streams.",
    iconName: "Coins"
  },
  {
    id: "srv-5",
    title: "Property Documentation Guidance",
    description: "Eliminating complex bureaucracy. Complete guidance through token structures, sale agreements, registry registry transfer procedures (Inteqal), RDA/PDA clearance checks, and power of attorney filings.",
    iconName: "FileText"
  },
  {
    id: "srv-6",
    title: "Market Valuation Services",
    description: "Scientific and fair assessment of residential plots, houses, and commercial property rates based on immediate past closings, future development pipelines, and prevailing hyper-local Peshawar economic indicators.",
    iconName: "Scale"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Dr. Tariq Zaman",
    role: "Resident G-Street, Danish Abad (Associate Prof. Peshawar University)",
    comment: "Saddam Property Dealer provided exceptional assistance in finding my home. Incredibly cooperative team and absolute integrity in discussing dealing prices without hidden margins. Unbeatable transparency in Peshawar!",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80",
    rating: 5
  },
  {
    id: "test-2",
    name: "Kamran Khan Bangash",
    role: "Overseas Investor (Manchester, UK / Originally from Peshawar)",
    comment: "Being an overseas Pakistani, trust is everything. I bought multiple investment plots in Regi Model Town and Danish Abad purely on video calls and WhatsApp with Saddam. They managed complete registry documentation flawlessly.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80",
    rating: 5
  },
  {
    id: "test-3",
    name: "Begum Nighat Jabeen",
    role: "Landlord, Canal Road (Danish Abad)",
    comment: "Excellent rental management values! Saddam Property Dealer screened professional university scholars and tenants for my apartments. Professional tenant contracts, prompt transfers, and consistent respect always.",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80",
    rating: 5
  }
];
