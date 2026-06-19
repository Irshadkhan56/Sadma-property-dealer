import React from "react";
import { Service } from "../types";
import { 
  Home, 
  TrendingUp, 
  Key, 
  Coins, 
  FileText, 
  Scale, 
  ChevronRight,
  ShieldAlert,
  HelpCircle,
  Gem
} from "lucide-react";

interface ServicesProps {
  services: Service[];
}

export default function Services({ services }: ServicesProps) {
  // Local mapper to tie dynamic string names to actual Lucide react components
  const iconMap: { [key: string]: React.ComponentType<{ size?: number; className?: string }> } = {
    Home: Home,
    TrendingUp: TrendingUp,
    Key: Key,
    Coins: Coins,
    FileText: FileText,
    Scale: Scale,
  };

  return (
    <div id="services" className="py-24 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Intro */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-block px-3 py-1 bg-[#0A192F] text-[#D4AF37] text-[10px] font-bold tracking-widest uppercase mb-4 shadow">
            Professional Scope
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-brand-blue-dark">
            Our Premium Real Estate Solutions
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            Saddam Property Dealer is uniquely geared to ensure flawless customer navigation across buying, selling, renting, or holding assets in Peshawar.
          </p>
        </div>

        {/* Services Bento-grid structure */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service) => {
            const IconComponent = iconMap[service.iconName] || Home;

            return (
              <div
                key={service.id}
                className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group relative hover:-translate-y-1.5"
              >
                {/* Visual Accent */}
                <div className="absolute top-0 left-8 w-12 h-1 bg-brand-gold-medium scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 rounded-b-md" />

                <div className="space-y-5">
                  {/* Icon wrap with golden ring */}
                  <div className="w-14 h-14 rounded-2xl bg-brand-blue-dark/5 flex items-center justify-center text-brand-blue-medium group-hover:bg-brand-blue-dark group-hover:text-brand-gold-medium transition-all duration-300">
                    <IconComponent size={26} className="transition-transform group-hover:rotate-6" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg sm:text-xl font-display font-bold text-brand-blue-dark">
                      {service.title}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed font-medium">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Direct Action trigger */}
                <div className="pt-6 mt-6 border-t border-gray-50 flex items-center justify-between">
                  <span className="text-xs font-bold font-mono text-brand-gold-dark uppercase tracking-wider">
                     Consult With Saddam
                  </span>
                  <a
                    href="tel:0315-9027229"
                    className="h-8 w-8 rounded-full bg-brand-blue-dark/5 group-hover:bg-brand-blue-dark text-brand-blue-medium group-hover:text-white flex items-center justify-center transition-all duration-300"
                  >
                    <ChevronRight size={16} />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Guarantee Bar */}
        <div className="bg-gradient-to-r from-brand-blue-dark to-brand-blue-medium text-white rounded-3xl p-8 mt-16 shadow-lg max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-6 justify-between border border-white/5 relative overflow-hidden">
          <div className="absolute -right-16 -bottom-16 opacity-10 text-brand-gold-medium pointer-events-none">
            <Coins size={160} />
          </div>

          <div className="flex items-center gap-4">
            <div className="bg-brand-gold-medium/15 p-3 rounded-2xl text-brand-gold-medium">
              <Gem size={32} />
            </div>
            <div>
              <h3 className="font-display font-semibold text-lg sm:text-xl text-white">
                Looking for Overseas Property Management?
              </h3>
              <p className="text-gray-300 text-xs sm:text-sm mt-1 max-w-xl">
                 We oversee investments, rentals, legal filings, and ownership processes directly for Pakistanis residing in the UK, USA, Gulf, and Europe.
              </p>
            </div>
          </div>

          <a
            id="overseas-cta-btn"
            href="https://wa.me/923159027229?text=Assalam%20O%20Alaikum%20Saddam%2C%20I%20am%2520calling%20from%20outside%20Pakistan%20and%20need%20property%20consultation."
            target="_blank"
            referrerPolicy="no-referrer"
            className="bg-gradient-to-r from-brand-gold-medium to-brand-gold-dark hover:from-brand-gold-dark hover:to-brand-gold-medium text-brand-blue-dark font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl block shadow transition-transform hover:scale-102 cursor-pointer text-center whitespace-nowrap glow-gold"
          >
             Secure Overseas Callback
          </a>
        </div>
      </div>
    </div>
  );
}
