import React, { useState } from "react";
import { Property, Inquiry } from "../types";
import { BedDouble, Bath, Square, MapPin, Calendar, Eye, X, ChevronLeft, ChevronRight, Phone, Send, CheckCircle, Smartphone } from "lucide-react";

interface PropertyListProps {
  properties: Property[];
  onInquirySubmit: (inquiry: Omit<Inquiry, "id" | "submittedAt" | "status">) => void;
  locationsList: string[];
  typesList: string[];
  searchFilters: {
    location: string;
    type: string;
    purpose: string;
    budget: string;
  };
  setSearchFilters: React.Dispatch<React.SetStateAction<{
    location: string;
    type: string;
    purpose: string;
    budget: string;
  }>>;
}

export default function PropertyList({
  properties,
  onInquirySubmit,
  locationsList,
  typesList,
  searchFilters,
  setSearchFilters,
}: PropertyListProps) {
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);
  const [inquiryName, setInquiryName] = useState("");
  const [inquiryPhone, setInquiryPhone] = useState("");
  const [inquiryEmail, setInquiryEmail] = useState("");
  const [inquiryRequirement, setInquiryRequirement] = useState("Information Inquiry");
  const [inquiryMessage, setInquiryMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Filter Logic
  const filteredProperties = properties.filter((property) => {
    // Location Filter
    if (searchFilters.location !== "All" && property.location !== searchFilters.location) {
      return false;
    }
    // Type Filter
    if (searchFilters.type !== "All" && property.propertyType !== searchFilters.type) {
      return false;
    }
    // Purpose Filter
    if (searchFilters.purpose !== "All" && property.purpose !== searchFilters.purpose) {
      return false;
    }
    // Budget Filter
    if (searchFilters.budget !== "All") {
      const p = property.price;
      if (searchFilters.budget === "under-1m" && p >= 1000000) return false;
      if (searchFilters.budget === "under-15m" && p >= 15000000) return false;
      if (searchFilters.budget === "under-30m" && p >= 30000000) return false;
      if (searchFilters.budget === "under-50m" && p >= 50000000) return false;
      if (searchFilters.budget === "above-50m" && p < 50000000) return false;
    }
    return true;
  });

  const handleInquiryAction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryName || !inquiryPhone) return;

    onInquirySubmit({
      name: inquiryName,
      phone: inquiryPhone,
      email: inquiryEmail,
      propertyId: selectedProperty?.id,
      propertyTitle: selectedProperty?.title,
      requirement: inquiryRequirement,
      message: inquiryMessage || `Interested in viewing the listed property: ${selectedProperty?.title}`,
    });

    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setInquiryName("");
      setInquiryPhone("");
      setInquiryEmail("");
      setInquiryMessage("");
    }, 4000);
  };

  const resetAllFilters = () => {
    setSearchFilters({
      location: "All",
      type: "All",
      purpose: "All",
      budget: "All",
    });
  };

  const getCombinedGallery = (property: Property) => {
    return [property.image, ...(property.gallery || [])];
  };

  const handleNextPhoto = (galleryLength: number) => {
    setActiveGalleryIndex((prev) => (prev + 1) % galleryLength);
  };

  const handlePrevPhoto = (galleryLength: number) => {
    setActiveGalleryIndex((prev) => (prev - 1 + galleryLength) % galleryLength);
  };

  return (
    <div id="properties" className="py-20 bg-fafbfc border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-block px-3 py-1 bg-[#0A192F] text-[#D4AF37] text-[10px] font-bold tracking-widest uppercase mb-4 shadow">
            Verified Portfolio
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-brand-blue-dark">
            Featured Real Estate & Standard Listings
          </h2>
          <p className="text-gray-600 mt-3 text-sm sm:text-base">
            Detailed view of elite residential plots, ready-to-move houses, sleek commercial spaces, and premium rentals in top localities.
          </p>
        </div>

        {/* Live Filter Controls inside Properties panel */}
        <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100 mb-8 max-w-5xl mx-auto">
          <div className="flex flex-wrap items-center gap-4 justify-between pb-4 border-b border-gray-100 mb-4">
            <h3 className="text-sm font-semibold text-brand-blue-dark uppercase tracking-wider font-mono">
              Live Listing Filters
            </h3>
            <button
              id="reset-filters-btn"
              onClick={resetAllFilters}
              className="text-xs font-semibold text-red-600 hover:text-red-800 transition-colors uppercase tracking-wider"
            >
              Clear All Filters
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {/* Purpose */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">Purpose</label>
              <select
                value={searchFilters.purpose}
                onChange={(e) => setSearchFilters(prev => ({ ...prev, purpose: e.target.value }))}
                className="w-full bg-gray-50 border border-gray-200 rounded-lg text-xs py-2 px-2 focus:outline-none focus:border-brand-gold-medium"
              >
                <option value="All">Buy or Rent (All-purpose)</option>
                <option value="Buy">For Sale Only</option>
                <option value="Rent">For Rent Only</option>
              </select>
            </div>

            {/* Location */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">Sector/Location</label>
              <select
                value={searchFilters.location}
                onChange={(e) => setSearchFilters(prev => ({ ...prev, location: e.target.value }))}
                className="w-full bg-gray-50 border border-gray-200 rounded-lg text-xs py-2 px-2 focus:outline-none focus:border-brand-gold-medium"
              >
                <option value="All">All Sectors</option>
                {locationsList.map((loc) => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>

            {/* Type */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">Category Type</label>
              <select
                value={searchFilters.type}
                onChange={(e) => setSearchFilters(prev => ({ ...prev, type: e.target.value }))}
                className="w-full bg-gray-50 border border-gray-200 rounded-lg text-xs py-2 px-2 focus:outline-none focus:border-brand-gold-medium"
              >
                <option value="All">All Categories</option>
                {typesList.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            {/* Budget */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">Pricing Limit</label>
              <select
                value={searchFilters.budget}
                onChange={(e) => setSearchFilters(prev => ({ ...prev, budget: e.target.value }))}
                className="w-full bg-gray-50 border border-gray-200 rounded-lg text-xs py-2 px-2 focus:outline-none focus:border-brand-gold-medium"
              >
                <option value="All">Unlimited Budget</option>
                <option value="under-1m">Under PKR 10 Lakh</option>
                <option value="under-15m">Under PKR 1.5 Crore</option>
                <option value="under-30m">Under PKR 3 Crore</option>
                <option value="under-50m">Under PKR 5 Crore</option>
                <option value="above-50m">Above PKR 5 Crore</option>
              </select>
            </div>
          </div>
        </div>

        {/* Counter Info */}
        <div className="max-w-5xl mx-auto flex justify-between items-center text-xs font-semibold text-gray-500 uppercase tracking-wider mb-6 px-1">
          <span>Found {filteredProperties.length} Matches</span>
          {filteredProperties.length === 0 && (
            <span className="text-brand-gold-dark font-medium cursor-pointer" onClick={resetAllFilters}>
              Click to reset search parameters
            </span>
          )}
        </div>

        {/* Property Grid */}
        <div id="property-listings-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {filteredProperties.map((property) => (
            <div
              key={property.id}
              className="bg-white border border-slate-250 p-3 rounded-2xl shadow-sm hover:border-brand-gold-medium transition-all duration-300 flex flex-col group relative"
            >
              {/* Badge Overlay */}
              <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5">
                <span className={`px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider shadow-sm ${
                  property.purpose === "Buy" 
                    ? "bg-brand-blue-dark text-white border border-brand-gold-medium/20" 
                    : "bg-brand-gold-medium text-brand-blue-dark font-extrabold"
                }`}>
                  {property.purpose === "Buy" ? "For Sale" : "For Rent"}
                </span>
                
                {property.isFeatured && (
                  <span className="bg-brand-gold-dark text-white px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 shadow-sm font-mono">
                    ✦ Premium Choice
                  </span>
                )}
              </div>

              {/* Property Image Cover */}
              <div className="relative aspect-[16/10] overflow-hidden bg-gray-100 rounded-xl">
                <img
                  src={property.image}
                  alt={property.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Visual Area Overlay */}
                <div className="absolute bottom-3 right-3 bg-brand-blue-dark/80 backdrop-blur-md px-2.5 py-1 rounded-lg text-white font-mono text-xs font-medium border border-white/5">
                  {property.areaSize}
                </div>
              </div>

              {/* Details Content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  {/* Rating Tag */}
                  <div className="flex items-center gap-1.5 text-xs text-gray-400">
                    <span className="bg-brand-gold-medium/10 text-brand-gold-dark font-bold font-mono px-1.5 py-0.5 rounded">
                      {property.propertyType}
                    </span>
                    <span>&bull;</span>
                    <span className="flex items-center gap-1">
                      <Eye size={12} /> {property.views} Views
                    </span>
                  </div>

                  {/* Pricing */}
                  <div className="text-xl font-display font-extrabold text-brand-blue-medium uppercase tracking-tight">
                    {property.displayPrice}
                  </div>

                  {/* Title */}
                  <h3 className="font-display font-bold text-gray-800 text-lg line-clamp-1 group-hover:text-brand-blue-light transition-colors">
                    {property.title}
                  </h3>

                  {/* Location Tag */}
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <MapPin size={12} className="text-brand-gold-medium flex-shrink-0" />
                    <span>{property.location}, Peshawar, PK</span>
                  </div>
                </div>

                {/* Grid stats like beds/baths/etc */}
                {(property.bedrooms || property.bathrooms) ? (
                  <div className="grid grid-cols-2 gap-2 py-3 border-t border-b border-gray-50 text-xs text-gray-600 font-medium">
                    {property.bedrooms && (
                      <div className="flex items-center gap-1.5">
                        <BedDouble size={14} className="text-gray-400" />
                        <span>{property.bedrooms} Bed Units</span>
                      </div>
                    )}
                    {property.bathrooms && (
                      <div className="flex items-center gap-1.5">
                        <Bath size={14} className="text-gray-400" />
                        <span>{property.bathrooms} Baths</span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="py-3 border-t border-b border-gray-50 text-xs text-gray-500 italic font-medium">
                     * Ideal layout for commercial/plot deployment.
                  </div>
                )}

                {/* Detailed Action trigger */}
                <button
                  id={`view-details-${property.id}`}
                  onClick={() => {
                    setSelectedProperty(property);
                    setActiveGalleryIndex(0);
                  }}
                  className="w-full bg-brand-blue-dark hover:bg-brand-blue-medium text-white text-xs font-bold py-3 px-4 rounded-xl transition-all cursor-pointer select-none text-center block uppercase tracking-wider"
                >
                  Inspect Listing Detail
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty Search Layout */}
        {filteredProperties.length === 0 && (
          <div className="text-center py-16 bg-white rounded-3xl border border-gray-100 max-w-5xl mx-auto space-y-4">
            <div className="h-16 w-16 bg-brand-gold-medium/10 text-brand-gold-dark rounded-full flex items-center justify-center mx-auto">
              <Eye size={28} />
            </div>
            <h3 className="text-lg font-display font-bold text-brand-blue-dark">
              No matching listings found for filters
            </h3>
            <p className="text-sm text-gray-500 max-w-md mx-auto">
              We update our catalogue weekly. Try selecting "All" categories or adjusting the budget sector limits. We have plenty of offline options as well!
            </p>
            <button
              id="no-match-reset-btn"
              onClick={resetAllFilters}
              className="mt-2 bg-brand-blue-dark text-white text-xs font-bold py-2.5 px-6 rounded-lg uppercase tracking-wider"
            >
              Show All Listings
            </button>
          </div>
        )}
      </div>

      {/* IMMERSIVE PROPERTY DETAILS POPUP MODAL */}
      {selectedProperty && (
        <div id="property-detail-modal" className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-slide-up relative flex flex-col md:flex-row">
            
            {/* Close Cross button */}
            <button
              id="close-modal-btn"
              onClick={() => setSelectedProperty(null)}
              className="absolute top-4 right-4 z-20 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full cursor-pointer transition-colors"
            >
              <X size={20} />
            </button>

            {/* Left Side: Photo slide & gallery detail */}
            <div className="w-full md:w-1/2 bg-gray-900 flex flex-col justify-between relative min-h-[300px] md:min-h-full">
              {/* Photo Display */}
              <div className="relative flex-1 flex items-center justify-center overflow-hidden aspect-[4/3] md:aspect-auto md:h-[400px]">
                <img
                  src={getCombinedGallery(selectedProperty)[activeGalleryIndex]}
                  alt={`${selectedProperty.title} gallery view ${activeGalleryIndex + 1}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />

                {getCombinedGallery(selectedProperty).length > 1 && (
                  <>
                    <button
                      id="prev-slide-photo"
                      onClick={() => handlePrevPhoto(getCombinedGallery(selectedProperty).length)}
                      className="absolute left-3 p-1.5 rounded-full bg-black/50 text-white hover:bg-black/70"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      id="next-slide-photo"
                      onClick={() => handleNextPhoto(getCombinedGallery(selectedProperty).length)}
                      className="absolute right-3 p-1.5 rounded-full bg-black/50 text-white hover:bg-black/70"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnail strip */}
              {getCombinedGallery(selectedProperty).length > 1 && (
                <div className="p-3 bg-brand-blue-dark flex gap-2 overflow-x-auto justify-center border-t border-white/5">
                  {getCombinedGallery(selectedProperty).map((imgUrl, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveGalleryIndex(idx)}
                      className={`w-14 h-11 rounded-md overflow-hidden border-2 transition-all flex-shrink-0 ${
                        idx === activeGalleryIndex ? "border-brand-gold-medium scale-105" : "border-transparent opacity-60"
                      }`}
                    >
                      <img src={imgUrl} alt="thumbnail" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right Side: Description and Lead Capture Form */}
            <div className="w-full md:w-1/2 p-6 sm:p-8 space-y-6 overflow-y-auto">
              <div>
                <span className="text-xs bg-brand-gold-medium/10 text-brand-gold-dark font-extrabold uppercase px-2 py-0.5 rounded font-mono">
                  {selectedProperty.propertyType}
                </span>
                <span className="text-xs text-gray-400 ml-2 font-mono">
                  Posted {selectedProperty.postedDate}
                </span>

                <h3 className="text-2xl font-display font-bold text-brand-blue-dark mt-2 leading-tight">
                  {selectedProperty.title}
                </h3>
                
                <p className="text-brand-gold-dark font-display font-extrabold text-2xl mt-1">
                  {selectedProperty.displayPrice}
                </p>

                <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-2">
                  <MapPin size={13} className="text-brand-gold-medium" />
                  <span>{selectedProperty.location}, Peshawar, KPK, Pakistan</span>
                </div>
              </div>

              {/* Utility key values */}
              <div className="grid grid-cols-3 gap-3 bg-gray-50 p-4 rounded-xl border border-gray-100 text-center">
                <div>
                  <span className="text-[10px] text-gray-400 font-bold uppercase block tracking-wider">Area Size</span>
                  <span className="text-sm font-bold text-gray-700">{selectedProperty.areaSize}</span>
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 font-bold uppercase block tracking-wider">Rooms</span>
                  <span className="text-sm font-bold text-gray-700">
                    {selectedProperty.bedrooms ? `${selectedProperty.bedrooms} Bed` : "Plot Asset"}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 font-bold uppercase block tracking-wider">Deal Base</span>
                  <span className="text-sm font-bold text-emerald-600 uppercase">{selectedProperty.purpose}</span>
                </div>
              </div>

              {/* Detailed Description */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-brand-blue-dark font-mono">
                  Broker's Overview & Listing Integrity
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {selectedProperty.description}
                </p>
              </div>

              {/* Dynamic Amenities */}
              {selectedProperty.amenities && (
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-brand-blue-dark font-mono">
                    On-Site Utilities & Features
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProperty.amenities.map((item, idx) => (
                      <span
                        key={idx}
                        className="bg-gray-100 border border-gray-100 rounded-md px-2.5 py-1 text-xs text-gray-600 font-medium"
                      >
                        ✓ {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Lead Inquiry capture box with real-time sync with database */}
              <div className="bg-brand-blue-dark/5 p-5 sm:p-6 rounded-2xl border border-brand-blue-dark/10">
                <div className="mb-4">
                  <h4 className="text-sm font-bold text-brand-blue-dark flex items-center gap-1">
                    <Smartphone size={16} className="text-brand-gold-medium" />
                    Prompt Saddam Direct Contact
                  </h4>
                  <p className="text-xs text-gray-500 mt-1">
                    Submit this query. Saddam Property Dealer will instantly review your request inside their Agent Dashboard and call you back.
                  </p>
                </div>

                {isSubmitted ? (
                  <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-xl text-center flex flex-col items-center justify-center space-y-2 animate-fade-in">
                    <CheckCircle className="text-emerald-500 h-8 w-8" />
                    <span className="text-sm font-bold block">Inquiry Submitted Successfully!</span>
                    <span className="text-xs">Saddam Property Dealer is analyzing your request. We will dial you within 15 minutes.</span>
                  </div>
                ) : (
                  <form onSubmit={handleInquiryAction} className="space-y-3.5">
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Your Full Name"
                        required
                        value={inquiryName}
                        onChange={(e) => setInquiryName(e.target.value)}
                        className="bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-brand-gold-medium"
                      />
                      <input
                        type="tel"
                        placeholder="Your Mobile Number"
                        required
                        value={inquiryPhone}
                        onChange={(e) => setInquiryPhone(e.target.value)}
                        className="bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-brand-gold-medium"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-3">
                      <input
                        type="email"
                        placeholder="Email Address (Optional)"
                        value={inquiryEmail}
                        onChange={(e) => setInquiryEmail(e.target.value)}
                        className="bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-brand-gold-medium"
                      />

                      <textarea
                        rows={2}
                        placeholder={`Let Saddam know your specific requirement...`}
                        value={inquiryMessage}
                        onChange={(e) => setInquiryMessage(e.target.value)}
                        className="bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-brand-gold-medium"
                      />
                    </div>

                    <div className="flex gap-2.5 pt-1 flex-col sm:flex-row">
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-1.5 bg-brand-blue-dark hover:bg-brand-blue-medium text-white px-5 py-3 rounded-xl text-xs font-bold transition-transform active:scale-95 cursor-pointer flex-1 uppercase"
                      >
                        <Send size={12} />
                        <span>Submit Dealer Inquiry</span>
                      </button>

                      <a
                        href={`tel:${selectedProperty.agentPhone}`}
                        className="inline-flex items-center justify-center gap-1.5 bg-amber-500 hover:bg-amber-600 text-brand-blue-dark px-4 py-3 rounded-xl text-xs font-black transition-colors"
                      >
                        <Phone size={12} />
                        <span>Call Agent Direct</span>
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
