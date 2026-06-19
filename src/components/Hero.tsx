import React from "react";
import { Phone, Search, Building, Users, Star, ShieldCheck, MessageCircle, MapPin, BadgeDollarSign, Home } from "lucide-react";

interface HeroProps {
  onSearch: (filters: {
    location: string;
    type: string;
    purpose: string;
    budget: string;
  }) => void;
  onViewProperties: () => void;
  locationsList: string[];
  typesList: string[];
}

export default function Hero({ onSearch, onViewProperties, locationsList, typesList }: HeroProps) {
  const [selectedLocation, setSelectedLocation] = React.useState("All");
  const [selectedType, setSelectedType] = React.useState("All");
  const [selectedPurpose, setSelectedPurpose] = React.useState("All");
  const [selectedBudget, setSelectedBudget] = React.useState("All");

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({
      location: selectedLocation,
      type: selectedType,
      purpose: selectedPurpose,
      budget: selectedBudget,
    });
    onViewProperties();
  };

  const stats = [
    { value: "500+", label: "Properties Solved", icon: Building },
    { value: "100+", label: "Happy Regular Families", icon: Users },
    { value: "5-Star", label: "Trusted Agency Rating", icon: Star },
    { value: "100%", label: "Legitimate Ownership Guaranteed", icon: ShieldCheck },
  ];

  return (
    <div id="home" className="relative bg-brand-blue-dark min-h-screen pt-24 pb-16 flex flex-col justify-center overflow-hidden">
      {/* Background Image with elegant overlay */}
      <div 
        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=82')] bg-cover bg-center bg-no-repeat"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-brand-blue-dark via-brand-blue-dark/90 to-brand-blue-dark/50" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-fafbfc to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side: Brand presentation */}
        <div className="lg:col-span-7 space-y-8 text-left animate-slide-up">
          <div className="inline-block px-3 py-1 bg-brand-blue-dark text-brand-gold-medium text-[10px] font-bold tracking-widest uppercase mb-4 border border-brand-gold-medium/30 shadow-md">
            Peshawar's Most Trusted Real Estate Agency
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white tracking-tight leading-[1.1]">
              Find Your <span className="text-brand-gold-medium bg-gradient-to-r from-brand-gold-medium via-brand-gold-light to-brand-gold-dark bg-clip-text text-transparent">Dream Property</span> in Peshawar
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl leading-relaxed">
              Trusted property sale, purchase, and rental services in Danish Abad, Hayatabad, Canal Road, and across Peshawar. Certified listings with 100% legal clearance.
            </p>
          </div>

          {/* Core Call to Actions */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              id="hero-call-now"
              href="tel:0315-9027229"
              className="flex items-center justify-center gap-2.5 bg-gradient-to-r from-brand-gold-medium to-brand-gold-dark hover:from-brand-gold-dark hover:to-brand-gold-medium text-brand-blue-dark font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-2xl hover:scale-[1.02] active:scale-95 transition-all duration-200 glow-gold text-lg"
            >
              <Phone size={18} className="animate-pulse" />
              <span>Call 0315-9027229</span>
            </a>

            <button
              id="hero-view-listings"
              onClick={onViewProperties}
              className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-xl border border-white/20 backdrop-blur-sm transition-all text-lg"
            >
              <Home size={18} />
              <span>Browse Catalog</span>
            </button>

            <a
              id="hero-whatsapp-inquiry"
              href="https://wa.me/923159027229?text=Assalam%20O%20Alaikum%20Saddam%20Property%20Dealer%2C%20I%20am%20interested%20in%20properties%20in%20Peshawar."
              target="_blank"
              referrerPolicy="no-referrer"
              className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-4 rounded-xl transition-all text-lg"
            >
              <MessageCircle size={18} />
              <span>WhatsApp Chat</span>
            </a>
          </div>

          {/* Stat Badges */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
            {stats.map((stat, idx) => (
              <div 
                key={idx} 
                className="bg-slate-50 border border-slate-200 p-4 rounded shadow-xs hover:border-brand-gold-medium transition-all group"
              >
                <div className="text-2xl font-extrabold text-[#0A192F] mb-0.5">
                  {stat.value}
                </div>
                <div className="text-[10px] uppercase text-slate-500 font-bold tracking-tight">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Quick Search Interactive Box */}
        <div className="lg:col-span-5 animate-fade-in">
          <div className="bg-brand-blue-dark/90 backdrop-blur-lg rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl glow-blue space-y-6">
            <div className="text-center pb-2 border-b border-white/10">
              <h3 className="text-xl font-display font-semibold text-white">
                Interactive Smart Filter
              </h3>
              <p className="text-xs text-brand-gold-medium mt-1 font-mono tracking-wider uppercase font-medium">
                Find properties in Danish Abad & Peshawar
              </p>
            </div>

            <form onSubmit={handleQuickSearch} className="space-y-4">
              {/* Buy or Rent radio indicators */}
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: "All For-Sale / Rent", value: "All" },
                  { label: "Buy (Sale)", value: "Buy" },
                  { label: "Rentals", value: "Rent" },
                ].map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setSelectedPurpose(item.value)}
                    className={`py-2 px-3 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all duration-200 border ${
                      selectedPurpose === item.value
                        ? "bg-brand-gold-medium text-brand-blue-dark border-brand-gold-medium"
                        : "bg-white/5 text-gray-300 border-white/10 hover:bg-white/10"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Location Select */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider flex items-center gap-1">
                  <MapPin size={12} className="text-brand-gold-medium" />
                  Select Sector / Area
                </label>
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-gold-medium focus:ring-1 focus:ring-brand-gold-medium"
                >
                  <option value="All" className="bg-brand-blue-dark text-white">All Locations (Peshawar)</option>
                  {locationsList.map((loc) => (
                    <option key={loc} value={loc} className="bg-brand-blue-dark text-white">
                      {loc}
                    </option>
                  ))}
                </select>
              </div>

              {/* Type Select */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider flex items-center gap-1">
                  <Building size={12} className="text-brand-gold-medium" />
                  Property Category
                </label>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-gold-medium focus:ring-1 focus:ring-brand-gold-medium"
                >
                  <option value="All" className="bg-brand-blue-dark text-white">All Category Types</option>
                  {typesList.map((t) => (
                    <option key={t} value={t} className="bg-brand-blue-dark text-white">
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              {/* Budget Bracket */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider flex items-center gap-1">
                  <BadgeDollarSign size={12} className="text-brand-gold-medium" />
                  Price Range Limit
                </label>
                <select
                  value={selectedBudget}
                  onChange={(e) => setSelectedBudget(e.target.value)}
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-gold-medium focus:ring-1 focus:ring-brand-gold-medium"
                >
                  <option value="All" className="bg-brand-blue-dark text-white">Unlimited Budget</option>
                  <option value="under-1m" className="bg-brand-blue-dark text-white">Under PKR 10 Lakh (Rentals/Small Plots)</option>
                  <option value="under-15m" className="bg-brand-blue-dark text-white">Under PKR 1.5 Crore (15M)</option>
                  <option value="under-30m" className="bg-brand-blue-dark text-white">Under PKR 3 Crore (30M)</option>
                  <option value="under-50m" className="bg-brand-blue-dark text-white">Under PKR 5 Crore (50M)</option>
                  <option value="above-50m" className="bg-brand-blue-dark text-white">Above PKR 5 Crore (Premium Estates)</option>
                </select>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-brand-gold-medium to-brand-gold-dark hover:from-brand-gold-dark hover:to-brand-gold-medium text-brand-blue-dark text-sm font-bold tracking-wider py-4 px-6 rounded-xl uppercase transition-all shadow-md hover:shadow-xl hover:scale-[1.01] flex items-center justify-center gap-2 glow-gold mt-2 cursor-pointer"
              >
                <Search size={16} />
                <span>Filter Matching Catalogs</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
