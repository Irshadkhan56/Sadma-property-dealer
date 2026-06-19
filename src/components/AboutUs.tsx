import React from "react";
import { ShieldCheck, Heart, ThumbsUp, Smartphone, Award, Trophy, Compass, ArrowRight } from "lucide-react";

export default function AboutUs() {
  const valueCards = [
    {
      title: "Trusted Local Experts",
      description: "Based right in Danish Abad, with hyper-local awareness spanning Canal Road, University Road, and Hayatabad.",
      icon: Trophy,
    },
    {
      title: "Verified Listings Only",
      description: "We strictly vet property titles, registries (Inteqal), and ownership status with authorities to protect you.",
      icon: ShieldCheck,
    },
    {
      title: "Instant Response Rate",
      description: "Call or WhatsApp and get directly connected with Saddam Khan. No complex automated switchboards.",
      icon: Smartphone,
    },
    {
      title: "100% Transparent Deals",
      description: "Zero backdoor pricing or double-sided commissions. The buyer and seller sit together to close safely.",
      icon: ThumbsUp,
    },
    {
      title: "Elite Consultancy",
      description: "We advise on strategic property accumulation patterns, long-term capital preservation, and high rent yields.",
      icon: Award,
    },
    {
      title: "Supreme Market Depth",
      description: "We understand upcoming sector expansions (DHA, Regi Town) before they hit major media publications.",
      icon: Compass,
    },
  ];

  return (
    <div className="bg-fafbfc">
      
      {/* 1. ABOUT US SECTION */}
      <section id="about" className="py-24 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Visual Block with stacked cards representing Peshawar real estate */}
            <div className="lg:col-span-5 relative">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-gray-100 bg-gray-200">
                <img
                  src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80"
                  alt="Modern villa design"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-6 -right-6 bg-brand-blue-dark text-white p-6 rounded-2xl shadow-xl max-w-xs border border-white/5 glow-blue hidden sm:block">
                <span className="font-display font-extrabold text-3xl text-brand-gold-medium block">
                  10+ Years
                </span>
                <span className="text-[10px] tracking-widest font-bold uppercase text-gray-400 font-mono">
                  Guiding Property Decisions in Peshawar
                </span>
              </div>
            </div>

            {/* Content block */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-block px-3 py-1 bg-[#0A192F] text-[#D4AF37] text-[10px] font-bold tracking-widest uppercase mb-4 shadow">
                Who We Are
              </div>

              <h2 className="text-3xl sm:text-4xl font-display font-bold text-brand-blue-dark leading-tight">
                Your Trusted Real Estate Partner in KPK
              </h2>

              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                Saddam Property Dealer has been successfully helping families, professional investors, and business houses identify and acquire ideal property configurations in Peshawar. We specialize in property sales, purchases, premium rentals, and high-yielding investment blueprints.
              </p>

              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                Our legacy is built upon strict compliance with laws, complete transparency, and the simple understanding that buying a house or land is a life-altering emotional and economic achievement. That's why we stand beside you through token validation, legal documentation drafting, and final authority transfers.
              </p>

              {/* Mission Statement Row */}
              <div className="bg-white border-l-4 border-brand-gold-medium p-5 rounded-r-2xl shadow-sm dark:bg-white/50">
                <h4 className="font-display font-semibold text-brand-blue-dark text-sm sm:text-base mb-1">
                  Our Uncompromising Mission
                </h4>
                <p className="text-xs sm:text-sm text-gray-500 italic">
                  &ldquo;To provide completely reliable, honest, and high-integrity real estate services that enable local and overseas families to confidently buy, sell, or rent properties without a thread of worry.&rdquo;
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. WHY CHOOSE US SECTION */}
      <section id="why-choose-us" className="py-24 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header Block */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-2">
            <div className="inline-block px-3 py-1 bg-[#0A192F] text-[#D4AF37] text-[10px] font-bold tracking-widest uppercase mb-4 shadow">
              Core Distinctions
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-brand-blue-dark">
              Why Peshawar Relies On Saddam
            </h2>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
               We eliminate the standard loopholes, uncertainties, and overpricing of the traditional brokerage system. Here is our customer-first commitment.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {valueCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <div
                  key={idx}
                  className="bg-fafbfc rounded-3xl p-8 border border-gray-100 transition-all hover:bg-white hover:shadow-lg hover:border-brand-gold-medium/20 text-left group"
                >
                  <div className="w-12 h-12 rounded-xl bg-brand-gold-medium/10 flex items-center justify-center text-brand-gold-dark group-hover:bg-brand-blue-dark group-hover:text-white transition-colors mb-6">
                    <Icon size={22} />
                  </div>

                  <h3 className="font-display font-bold text-gray-800 text-lg mb-2">
                    {card.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed font-semibold">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Prompt Banner */}
          <div className="bg-brand-blue-dark text-white rounded-3xl p-8 sm:p-12 mt-16 shadow-xl text-center space-y-6 relative overflow-hidden max-w-5xl mx-auto">
            <div className="absolute top-0 right-0 h-48 w-48 bg-brand-gold-medium/5 rounded-full filter blur-xl pointer-events-none" />
            
            <div className="max-w-2xl mx-auto space-y-3">
              <h3 className="text-xl sm:text-3xl font-display font-extrabold">
                Want a Free Market Evaluation?
              </h3>
              <p className="text-gray-300 text-xs sm:text-base">
                 Wondering what your 5 Marla house in Danish Abad or Phase plot in Hayatabad is worth in today's market? Get a fair, zero-obligation price audit.
              </p>
            </div>

            <a
              id="get-free-valuation-btn"
              href="tel:0315-9027229"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-brand-gold-medium to-brand-gold-dark text-brand-blue-dark font-extrabold rounded-xl py-3.5 px-8 text-sm uppercase tracking-wider hover:scale-102 transition-transform shadow-lg glow-gold"
            >
              <span>Call Saddam for Valuation</span>
              <ArrowRight size={16} />
            </a>
          </div>

        </div>
      </section>

    </div>
  );
}
