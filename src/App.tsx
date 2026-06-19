import React, { useState, useEffect } from "react";
import { INITIAL_PROPERTIES, SERVICES, TESTIMONIALS } from "./data";
import { Property, Inquiry } from "./types";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PropertyList from "./components/PropertyList";
import Services from "./components/Services";
import AboutUs from "./components/AboutUs";
import Testimonials from "./components/Testimonials";
import FutureUpgrades from "./components/FutureUpgrades";
import Contact from "./components/Contact";
import AdminDashboard from "./components/AdminDashboard";
import FloatingCTA from "./components/FloatingCTA";

import { Building2, Heart, ArrowRight, Phone, Mail, MapPin } from "lucide-react";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [dashboardOpen, setDashboardOpen] = useState(false);

  // States with LocalStorage Persistence
  const [properties, setProperties] = useState<Property[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);

  // Filtering criteria state
  const [searchFilters, setSearchFilters] = useState({
    location: "All",
    type: "All",
    purpose: "All",
    budget: "All",
  });

  // Load Seed and Local Storage data on Mount
  useEffect(() => {
    // SEO setup on Mount
    document.title = "Saddam Property Dealer | Property Sale Purchase & Rental in Peshawar";
    
    // Attempt meta description injection
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", "Trusted real estate agency in Peshawar offering property sale, purchase, rental services, plots, houses, commercial properties, and investment consultation.");
    } else {
      const newMeta = document.createElement("meta");
      newMeta.name = "description";
      newMeta.content = "Trusted real estate agency in Peshawar offering property sale, purchase, rental services, plots, houses, commercial properties, and investment consultation.";
      document.head.appendChild(newMeta);
    }

    // Load Properties
    const savedProperties = localStorage.getItem("saddam_properties");
    if (savedProperties) {
      try {
        setProperties(JSON.parse(savedProperties));
      } catch (err) {
        setProperties(INITIAL_PROPERTIES);
      }
    } else {
      setProperties(INITIAL_PROPERTIES);
      localStorage.setItem("saddam_properties", JSON.stringify(INITIAL_PROPERTIES));
    }

    // Load Inquiries
    const savedInquiries = localStorage.getItem("saddam_inquiries");
    if (savedInquiries) {
      try {
        setInquiries(JSON.parse(savedInquiries));
      } catch (err) {
        setInquiries(getSeedInquiries());
      }
    } else {
      const initialInqs = getSeedInquiries();
      setInquiries(initialInqs);
      localStorage.setItem("saddam_inquiries", JSON.stringify(initialInqs));
    }
  }, []);

  const getSeedInquiries = (): Inquiry[] => [
    {
      id: "inq-seed-1",
      name: "Malik Jahangir",
      phone: "0333-9112233",
      email: "jahangir.malik@outlook.com",
      requirement: "Vacant Plot",
      propertyId: "prop-4",
      propertyTitle: "Residential Plot Sector C - Regi Model Town",
      message: "Assalam o alaikum, I need immediate registration verification of the Sector C plots in Regi Model Town. Could Saddam call me to discuss token payment schedules?",
      status: "New",
      submittedAt: "2026-06-19 09:30 AM",
    },
    {
      id: "inq-seed-2",
      name: "Professor Dr. Amjad Ali",
      phone: "0300-9876543",
      email: "amjad.ali@uop.edu.pk",
      requirement: "Rental Search",
      propertyId: "prop-5",
      propertyTitle: "Luxury Furnished Apartment University Road",
      message: "Interested in renting this apartment. I'm a faculty member at Peshawar University. Is immediate possession available?",
      status: "Contacted",
      submittedAt: "2026-06-18 04:15 PM",
    }
  ];

  // Save changes to properties
  const saveProperties = (updated: Property[]) => {
    setProperties(updated);
    localStorage.setItem("saddam_properties", JSON.stringify(updated));
  };

  // Save changes to inquiries
  const saveInquiries = (updated: Inquiry[]) => {
    setInquiries(updated);
    localStorage.setItem("saddam_inquiries", JSON.stringify(updated));
  };

  // Callback options for Admin CRM panel
  const handleAddProperty = (newProp: Property) => {
    saveProperties([newProp, ...properties]);
  };

  const handleEditProperty = (updatedProp: Property) => {
    const nextArr = properties.map((p) => (p.id === updatedProp.id ? updatedProp : p));
    saveProperties(nextArr);
  };

  const handleDeleteProperty = (id: string) => {
    const nextArr = properties.filter((p) => p.id !== id);
    saveProperties(nextArr);
  };

  const handleUpdateInquiryStatus = (id: string, status: "New" | "Contacted" | "Closed") => {
    const nextArr = inquiries.map((inq) => (inq.id === id ? { ...inq, status } : inq));
    saveInquiries(nextArr);
  };

  const handleResetSeedData = () => {
    if (confirm("This will overwrite all customized listings and lead inquiries back to factory initial listings. Proceed?")) {
      setProperties(INITIAL_PROPERTIES);
      localStorage.setItem("saddam_properties", JSON.stringify(INITIAL_PROPERTIES));

      const seedInqs = getSeedInquiries();
      setInquiries(seedInqs);
      localStorage.setItem("saddam_inquiries", JSON.stringify(seedInqs));
    }
  };

  // Lead dispatch from client forms
  const handleInquiryAction = (formData: Omit<Inquiry, "id" | "submittedAt" | "status">) => {
    const finalLead: Inquiry = {
      ...formData,
      id: `inq-custom-${Date.now()}`,
      status: "New",
      submittedAt: new Date().toLocaleString("en-US", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }),
    };

    saveInquiries([finalLead, ...inquiries]);
  };

  const handleNavigationScroll = (sectionId: string) => {
    setDashboardOpen(false); // Close dashboard if they click a menu item
    setActiveSection(sectionId);
    
    const targetElement = document.getElementById(sectionId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Auxiliary categories generated dynamically for filters to prevent hardcodes
  const locationsList = Array.from(new Set(INITIAL_PROPERTIES.map((p) => p.location)));
  const typesList = Array.from(new Set(INITIAL_PROPERTIES.map((p) => p.propertyType)));

  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-x-hidden font-sans bg-fafbfc selection:bg-brand-gold-medium selection:text-brand-blue-dark">
      {/* Dynamic Navigation */}
      <Navbar
        onNavClick={handleNavigationScroll}
        activeSection={activeSection}
        onOpenDashboard={() => setDashboardOpen(!dashboardOpen)}
        dashboardOpen={dashboardOpen}
      />

      {/* Main Container Stage */}
      <main className="flex-grow">
        {dashboardOpen ? (
          // Admin Console toggle active
          <div className="animate-fade-in">
            <AdminDashboard
              properties={properties}
              inquiries={inquiries}
              onAddProperty={handleAddProperty}
              onEditProperty={handleEditProperty}
              onDeleteProperty={handleDeleteProperty}
              onUpdateInquiryStatus={handleUpdateInquiryStatus}
              onResetSeedData={handleResetSeedData}
              onClose={() => setDashboardOpen(false)}
            />
          </div>
        ) : (
          // Main Public Real Estate Website Views
          <>
            {/* Hero Banner with integrated quick filters */}
            <Hero
              onSearch={(filters) => setSearchFilters(filters)}
              onViewProperties={() => {
                const target = document.getElementById("properties");
                if (target) target.scrollIntoView({ behavior: "smooth" });
              }}
              locationsList={locationsList}
              typesList={typesList}
            />

            {/* Filterable Catalog list */}
            <PropertyList
              properties={properties}
              onInquirySubmit={handleInquiryAction}
              locationsList={locationsList}
              typesList={typesList}
              searchFilters={searchFilters}
              setSearchFilters={setSearchFilters}
            />

            {/* Services Solutions */}
            <Services services={SERVICES} />

            {/* About Profile with mission block & distinctions */}
            <AboutUs />

            {/* Client Testimonials */}
            <Testimonials testimonials={TESTIMONIALS} />

            {/* Innovative Digital Pipelines prototypes preview */}
            <FutureUpgrades />

            {/* Contact locator with map */}
            <Contact onInquirySubmit={handleInquiryAction} />
          </>
        )}
      </main>

      {/* FLOATING DIRECT COMMUNICATION ACTION WIDGETS */}
      <FloatingCTA />

      {/* FOOTER BLOCK */}
      <footer id="global-application-footer" className="bg-brand-blue-dark text-white border-t border-white/5 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Brand block */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-brand-gold-medium p-2 rounded text-brand-blue-dark">
                <Building2 size={20} />
              </div>
              <div>
                <span className="font-display font-black text-lg tracking-tight block">
                   SADDAM PROPERTY DEALER
                </span>
                <span className="text-[10px] text-brand-gold-medium font-semibold uppercase leading-tight tracking-wider block">
                   Trust in Peshawar Real Estate
                </span>
              </div>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
               We deliver high-fidelity brokerage, clear legal title confirmations, security gate clearances, and custom rental placement in Danish Abad, Hayatabad, DHA, and Canal Road areas with absolute honesty and transparency.
            </p>

            <span className="inline-block text-[10px] text-gray-500 font-mono font-medium">
               Licensed Real Estate Brokerage Code: PK-KP-PE-S04
            </span>
          </div>

          {/* Quick links */}
          <div className="md:col-span-4 space-y-3 text-left">
            <h4 className="text-xs font-black uppercase text-brand-gold-medium font-mono tracking-widest">
               Local Peshawar Sectors Covered
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs text-gray-450 font-medium">
              <button onClick={() => handleNavigationScroll("properties")} className="text-left text-gray-400 hover:text-white transition-colors">Danish Abad</button>
              <button onClick={() => handleNavigationScroll("properties")} className="text-left text-gray-400 hover:text-white transition-colors">Hayatabad Phase 4/6</button>
              <button onClick={() => handleNavigationScroll("properties")} className="text-left text-gray-400 hover:text-white transition-colors">Canal Road Corridor</button>
              <button onClick={() => handleNavigationScroll("properties")} className="text-left text-gray-400 hover:text-white transition-colors">Regi Model Town</button>
              <button onClick={() => handleNavigationScroll("properties")} className="text-left text-gray-400 hover:text-white transition-colors">DHA Peshawar</button>
              <button onClick={() => handleNavigationScroll("properties")} className="text-left text-gray-400 hover:text-white transition-colors">University Road</button>
            </div>
          </div>

          {/* Direct touch */}
          <div className="md:col-span-4 space-y-4 text-left">
            <h4 className="text-xs font-black uppercase text-brand-gold-medium font-mono tracking-widest">
               Corporate Assistance
            </h4>
            
            <div className="space-y-2 text-xs">
              <a href="tel:0315-9027229" className="flex items-center gap-2 text-gray-300 hover:text-brand-gold-medium transition-colors">
                <Phone size={14} className="text-brand-gold-medium" />
                <span>Mobile Direct: <b>0315-9027229</b></span>
              </a>

              <div className="flex items-center gap-2 text-gray-300">
                <MapPin size={14} className="text-brand-gold-medium flex-shrink-0" />
                <span className="leading-snug">Street G, Canal Road, Danish Abad, Peshawar</span>
              </div>
            </div>

            <div className="pt-2 border-t border-white/5 flex justify-between items-center text-[10px] text-gray-500">
              <span>&copy; {new Date().getFullYear()} Saddam Property Dealer. All rights reserved.</span>
            </div>
          </div>

        </div>

        {/* Bottom micro credit bar */}
        <div className="max-w-7xl mx-auto pt-8 mt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-500 font-sans gap-2">
          <div className="flex items-center gap-1.5 flex-wrap justify-center">
            <span>Built for Peshawar with</span>
            <Heart size={10} className="text-red-500 fill-current animate-pulse" />
            <span>&bull; Honesty in Real Estate Dealings &bull; Overseas-Pakistanis Friendly portal</span>
          </div>
          <div>
            <button 
              onClick={() => setDashboardOpen(true)} 
              className="text-gray-400 hover:text-brand-gold-medium font-bold uppercase tracking-wider font-mono text-[10px]"
            >
              Access Dealer CRM Secure Session
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
