import React, { useState } from "react";
import { Sparkles, Compass, Gauge, CalendarRange, BarChart3, ChevronRight, CheckCircle, Clock } from "lucide-react";

export default function FutureUpgrades() {
  const [activeTab, setActiveTab] = useState("ai");

  // AI Recommendation simulation state
  const [aiSector, setAiSector] = useState("Danish Abad");
  const [aiBudget, setAiBudget] = useState("2-3 Crore");
  const [aiResult, setAiResult] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Valuation simulation state
  const [valSector, setValSector] = useState("Danish Abad");
  const [valSize, setValSize] = useState("5");
  const [valPurpose, setValPurpose] = useState("House");
  const [valResult, setValResult] = useState<string | null>(null);

  // Booking simulation state
  const [bookDate, setBookDate] = useState("");
  const [bookTime, setBookTime] = useState("11:00 AM");
  const [bookSuccess, setBookSuccess] = useState(false);

  // Panoramic visual angle index (mock virtual tour)
  const [panoramaAngle, setPanoramaAngle] = useState(0);

  const triggerAiMock = () => {
    setIsAiLoading(true);
    setAiResult(null);
    setTimeout(() => {
      setIsAiLoading(false);
      if (aiSector === "Danish Abad") {
        setAiResult(
          "We recommend the '5 Marla Premium Luxury House near Street G'. It perfectly satisfies your budget bracket, yields high accessibility, and historical stats show Danish Abad houses in this category appreciated by 14.5% in the last 12 months!"
        );
      } else if (aiSector === "Hayatabad") {
        setAiResult(
          "We recommend exploring the executive Phase 4 mansions. For a budget of " +
            aiBudget +
            ", a corner block residential house or dual-portion unit will offer you an immediate rental yield of PKR 60,000+ per month."
        );
      } else {
        setAiResult(
          "Based on current trends, a 10 Marla slot in Regi Model Town Sector C or DHA is highly recommended for capital placement. Prices are projected to increment steadily as possession clearances expand."
        );
      }
    }, 1200);
  };

  const triggerValuationMock = () => {
    const sizeNum = parseFloat(valSize) || 5;
    let basePricePerMarla = 1800000; // Danish Abad House default
    if (valSector === "Hayatabad") basePricePerMarla = 2500000;
    if (valSector === "Regi Model Town") basePricePerMarla = 900000;
    if (valSector === "University Road") basePricePerMarla = 3200000;
    
    let multiplier = 1.0;
    if (valPurpose === "Plot") multiplier = 0.7; // Plots are cheaper than built structure
    if (valPurpose === "Apartment") divider: multiplier = 0.6; // Apartment share is lower

    const estimate = Math.round(sizeNum * basePricePerMarla * multiplier);
    
    // Format to Crores / Lakhs
    let formatted = "";
    if (estimate >= 10000000) {
      formatted = `PKR ${(estimate / 10000000).toFixed(2)} Crore`;
    } else {
      formatted = `PKR ${(estimate / 100000).toFixed(1)} Lakh`;
    }

    setValResult(formatted);
  };

  const handleBookingMock = (e: React.FormEvent) => {
    e.preventDefault();
    setBookSuccess(true);
    setTimeout(() => setBookSuccess(false), 5000);
  };

  const tabs = [
    { id: "ai", label: "AI Recommendation", icon: Sparkles, summary: "Smart property-matching algorithm" },
    { id: "tour", label: "Virtual 3D Tours", icon: Compass, summary: "Immersive panoramic walk-throughs" },
    { id: "val", label: "Valuation Engine", icon: Gauge, summary: "Instant hyper-local rate estimator" },
    { id: "visit", label: "Booking Visited Slots", icon: CalendarRange, summary: "Digital visit calendar scheduler" },
    { id: "invest", label: "Investor Dashboard", icon: BarChart3, summary: "Analytical capital index values" },
  ];

  return (
    <section id="future-upgrades" className="py-24 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-2">
          <div className="inline-block px-3 py-1 bg-[#0A192F] text-[#D4AF37] text-[10px] font-bold tracking-widest uppercase mb-4 shadow">
            Upcoming Technologies
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-brand-blue-dark">
            Our Digital Future & Pipeline Upgrades
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            Saddam Property Dealer is constantly modernizing. Play with the mock interactive widgets below to experience our high-end future features.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
          {/* Left: Tab Selectors */}
          <div className="lg:col-span-4 space-y-3">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setAiResult(null);
                    setValResult(null);
                  }}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center gap-4.5 cursor-pointer group ${
                    activeTab === tab.id
                      ? "bg-brand-blue-dark text-white border-brand-blue-dark shadow-md"
                      : "bg-fafbfc text-gray-700 border-gray-100 hover:bg-white hover:shadow-md"
                  }`}
                >
                  <div className={`p-2.5 rounded-xl transition-colors ${
                    activeTab === tab.id ? "bg-brand-gold-medium text-brand-blue-dark" : "bg-white text-brand-gold-dark group-hover:bg-brand-blue-dark group-hover:text-white"
                  }`}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm leading-tight">{tab.label}</h4>
                    <p className="text-[10px] text-gray-400 mt-0.5 leading-none font-semibold uppercase font-mono group-hover:text-white/80">
                      {tab.summary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Dynamic Interactive Simulation Stage */}
          <div className="lg:col-span-8 bg-fafbfc border border-gray-100 rounded-3xl p-6 sm:p-10 shadow-sm min-h-[400px] flex flex-col justify-between relative overflow-hidden">
            
            {/* Corner Badge */}
            <div className="absolute top-4 right-4 bg-brand-gold-medium/10 text-brand-gold-dark border border-brand-gold-medium/20 text-[9px] font-bold font-mono tracking-widest uppercase px-2.5 py-1 rounded-full flex items-center gap-1">
              <Clock size={10} className="animate-spin" />
              <span>Simulated Prototype</span>
            </div>

            {/* TAB CONTENT: AI RECOMMENDATION */}
            {activeTab === "ai" && (
              <div className="space-y-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-display font-black text-brand-blue-dark flex items-center gap-1.5">
                    <Sparkles className="text-brand-gold-medium animate-pulse" />
                    AI-Driven Custom Property Suggester
                  </h3>
                  <p className="text-xs text-gray-500 mt-1 max-w-xl">
                    Our upcoming deep-learning agent analyzes Peshawar University grids, sector development, and family size constraints to predict custom matches.
                  </p>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-gray-100 space-y-4 shadow-xs my-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Local Sector</label>
                      <select
                        value={aiSector}
                        onChange={(e) => setAiSector(e.target.value)}
                        className="w-full bg-fafbfc border border-gray-200 rounded-lg text-xs py-2 px-2"
                      >
                        <option value="Danish Abad">Danish Abad</option>
                        <option value="Hayatabad">Hayatabad Phase 4/6</option>
                        <option value="Regi Model Town">Regi Model Town</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Finances Target</label>
                      <select
                        value={aiBudget}
                        onChange={(e) => setAiBudget(e.target.value)}
                        className="w-full bg-fafbfc border border-gray-200 rounded-lg text-xs py-2 px-2"
                      >
                        <option value="60-90 Lakh">PKR 60 - 90 Lakh</option>
                        <option value="2-3 Crore">PKR 2 - 3 Crore</option>
                        <option value="4-7 Crore">PKR 4 - 7 Crore</option>
                      </select>
                    </div>
                  </div>

                  <button
                    onClick={triggerAiMock}
                    disabled={isAiLoading}
                    className="w-full bg-brand-blue-dark text-white text-xs font-bold py-3 rounded-xl uppercase tracking-wider hover:bg-brand-blue-medium active:scale-95 transition-all cursor-pointer"
                  >
                    {isAiLoading ? "Consulting AI Core Knowledge..." : "Generate AI Recommendation"}
                  </button>
                </div>

                {isAiLoading && (
                  <div className="py-6 text-center text-xs text-brand-blue-light animate-pulse font-mono">
                     🧠 Synchronizing past token values, market pricing graphs, and zoning codes...
                  </div>
                )}

                {aiResult && (
                  <div className="bg-brand-gold-medium/10 border-l-4 border-brand-gold-medium p-4 rounded-r-xl text-left animate-fade-in">
                    <h5 className="text-xs font-bold text-brand-gold-dark font-mono uppercase tracking-wider">
                      Saddam AI Core Conclusion
                    </h5>
                    <p className="text-xs text-gray-700 mt-1.5 leading-relaxed font-semibold">
                      {aiResult}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* TAB CONTENT: VIRTUAL 3D TOURS */}
            {activeTab === "tour" && (
              <div className="space-y-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-display font-black text-brand-blue-dark flex items-center gap-1.5">
                    <Compass className="text-brand-gold-medium" />
                    Interactive 3D Virtual Villa Tour
                  </h3>
                  <p className="text-xs text-gray-500 mt-1 max-w-xl">
                    Walk through elite homes from your couch! Drag or tap the rotation control to look around a premium Peshawar penthouse lounge.
                  </p>
                </div>

                {/* 360 Visual Mock Frame */}
                <div className="relative rounded-2xl aspect-[16/9] overflow-hidden bg-gray-900 border border-gray-200 group my-4 shadow-inner">
                  <img
                    src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80"
                    alt="VR Lounge View"
                    className="w-[140%] h-full object-cover transition-transform duration-700"
                    style={{
                      transform: `translateX(-${panoramaAngle * 8}px) scale(1.15)`,
                    }}
                  />

                  {/* Panoramic overlay controls */}
                  <div className="absolute inset-0 bg-black/15 flex flex-col justify-between p-4">
                    <span className="bg-red-500 text-white text-[9px] font-bold font-mono tracking-widest uppercase px-2 py-0.5 rounded-md w-max">
                      ● Interactive Mock VR
                    </span>

                    <div className="space-y-2 text-center max-w-xs mx-auto mb-2 bg-black/60 backdrop-blur-md p-3 rounded-xl border border-white/10 text-white">
                      <p className="text-[10px] text-gray-300 font-medium">Use slider below to rotate and inspect the double-height ceiling and custom furniture.</p>
                      
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] text-gray-400">0°</span>
                        <input
                          type="range"
                          min="0"
                          max="20"
                          value={panoramaAngle}
                          onChange={(e) => setPanoramaAngle(parseInt(e.target.value))}
                          className="w-full accent-brand-gold-medium h-1 bg-white/30 rounded-lg appearance-none cursor-pointer"
                        />
                        <span className="text-[9px] text-gray-400">360°</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-center text-xs text-gray-400">
                  * 3D camera support and gyro controls will be deployed soon for overseas inspections!
                </div>
              </div>
            )}

            {/* TAB CONTENT: VALUATION ENGINE */}
            {activeTab === "val" && (
              <div className="space-y-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-display font-black text-brand-blue-dark flex items-center gap-1.5">
                    <Gauge className="text-brand-gold-medium" />
                    Instant Real Estate Price Estimator
                  </h3>
                  <p className="text-xs text-gray-500 mt-1 max-w-xl">
                    Get an instant approximation of buying or selling rates in primary sectors based on current development statuses.
                  </p>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-gray-100 space-y-4 shadow-xs my-4">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Region</label>
                      <select
                        value={valSector}
                        onChange={(e) => {
                          setValSector(e.target.value);
                          setValResult(null);
                        }}
                        className="w-full bg-fafbfc border border-gray-200 rounded-lg text-xs py-2 px-1 focus:outline-none"
                      >
                        <option value="Danish Abad">Danish Abad</option>
                        <option value="Hayatabad">Hayatabad</option>
                        <option value="Regi Model Town">Regi Model Town</option>
                        <option value="University Road">University Rd Area</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Size (Marla)</label>
                      <select
                        value={valSize}
                        onChange={(e) => {
                          setValSize(e.target.value);
                          setValResult(null);
                        }}
                        className="w-full bg-fafbfc border border-gray-200 rounded-lg text-xs py-2 px-1 focus:outline-none"
                      >
                        <option value="5">5 Marla</option>
                        <option value="10">10 Marla</option>
                        <option value="20">1 Kanal (20 Marla)</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Category Type</label>
                      <select
                        value={valPurpose}
                        onChange={(e) => {
                          setValPurpose(e.target.value);
                          setValResult(null);
                        }}
                        className="w-full bg-fafbfc border border-gray-200 rounded-lg text-xs py-2 px-1 focus:outline-none"
                      >
                        <option value="House">Built House</option>
                        <option value="Plot">Vacant Plot</option>
                        <option value="Apartment">Apartment Fraction</option>
                      </select>
                    </div>
                  </div>

                  <button
                    onClick={triggerValuationMock}
                    className="w-full bg-brand-gold-medium text-brand-blue-dark text-xs font-bold py-3 rounded-xl uppercase tracking-wider hover:bg-brand-gold-dark transition-all cursor-pointer font-sans"
                  >
                     Run Valuation Estimation
                  </button>
                </div>

                {valResult ? (
                  <div className="bg-estate-card bg-brand-blue-dark text-white p-5 rounded-2xl text-center shadow-lg border border-white/5 animate-fade-in flex items-center justify-between">
                    <div className="text-left">
                      <span className="text-[10px] text-brand-gold-medium uppercase font-bold tracking-wider font-mono">
                         Estimated Fair Market Worth
                      </span>
                      <h4 className="text-2xl font-display font-extrabold text-white mt-1">
                        {valResult}
                      </h4>
                    </div>
                    <div className="text-right">
                      <a
                        href="tel:0315-9027229"
                        className="bg-brand-gold-medium hover:bg-brand-gold-dark text-brand-blue-dark text-[10px] font-black uppercase px-4 py-2.5 rounded-lg inline-block font-sans"
                      >
                        Verify with Saddam
                      </a>
                    </div>
                  </div>
                ) : (
                  <div className="text-center text-xs text-gray-400">
                    * Rates generated exclude specific commercial premium corner adjustments.
                  </div>
                )}
              </div>
            )}

            {/* TAB CONTENT: BOOKING VISITS */}
            {activeTab === "visit" && (
              <div className="space-y-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-display font-black text-brand-blue-dark flex items-center gap-1.5">
                    <CalendarRange className="text-brand-gold-medium" />
                    Book Secure Gated Visit Tour
                  </h3>
                  <p className="text-xs text-gray-500 mt-1 max-w-xl">
                    Pre-schedule physical inspections. We prepare secure gate clearance passes for Hayatabad and DHA properties in advance.
                  </p>
                </div>

                {bookSuccess ? (
                  <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-6 rounded-2xl text-center flex flex-col items-center justify-center space-y-3 animate-fade-in my-4">
                    <CheckCircle className="text-emerald-500 h-10 w-10 animate-bounce" />
                    <div>
                      <h4 className="font-bold text-sm">Visual Visit Window Booked!</h4>
                      <p className="text-xs text-gray-500 mt-1">
                        Saddam Khan will call you at least 2 hours prior on the chosen date to match gate authorization codes.
                      </p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleBookingMock} className="bg-white p-5 rounded-2xl border border-gray-100 space-y-4 shadow-xs my-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Pick Date</label>
                        <input
                          type="date"
                          required
                          value={bookDate}
                          onChange={(e) => setBookDate(e.target.value)}
                          className="w-full bg-fafbfc border border-gray-200 rounded-lg text-xs py-2 px-2"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Convenient Hour</label>
                        <select
                          value={bookTime}
                          onChange={(e) => setBookTime(e.target.value)}
                          className="w-full bg-fafbfc border border-gray-200 rounded-lg text-xs py-2 px-2"
                        >
                          <option value="11:00 AM">Morning 11:00 AM</option>
                          <option value="03:00 PM">Afternoon 03:00 PM</option>
                          <option value="05:30 PM">Sunset Golden Hour (Best lighting)</option>
                        </select>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-brand-blue-dark text-white text-xs font-bold py-3 rounded-xl uppercase tracking-wider"
                    >
                      Confirm Booking Window
                    </button>
                  </form>
                )}

                <p className="text-center text-xs text-gray-400">
                  * All physical property viewings accompanied by Saddam are completely free.
                </p>
              </div>
            )}

            {/* TAB CONTENT: INVESTOR DASHBOARD */}
            {activeTab === "invest" && (
              <div className="space-y-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-display font-black text-brand-blue-dark flex items-center gap-1.5">
                    <BarChart3 className="text-brand-gold-medium" />
                    Peshawar Pricing Index Analytics
                  </h3>
                  <p className="text-xs text-gray-500 mt-1 max-w-xl">
                    Analytical value performance indices over the past 3 seasons in Danish Abad (blue) vs Hayatabad Phase 4 (gold).
                  </p>
                </div>

                {/* SVG Beautiful Graph */}
                <div className="bg-white border border-gray-100 p-4 rounded-2xl my-4">
                  <div className="flex items-center justify-end gap-3 text-[10px] font-bold font-mono text-gray-500 uppercase pb-2">
                    <span className="flex items-center gap-1">
                      <span className="h-2 w-2 rounded-full bg-brand-blue-medium" /> Danish Abad
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="h-2 w-2 rounded-full bg-brand-gold-medium" /> Hayatabad
                    </span>
                  </div>

                  <svg viewBox="0 0 350 150" className="w-full h-auto">
                    {/* Grid lines */}
                    <line x1="10" y1="130" x2="340" y2="130" stroke="#f1f5f9" strokeWidth="2" />
                    <line x1="10" y1="80" x2="340" y2="80" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="4 4" />
                    <line x1="10" y1="30" x2="340" y2="30" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="4 4" />

                    {/* Trends lines (Danish Abad) */}
                    <path
                      d="M20,110 Q100,95 180,72 T330,35"
                      fill="none"
                      stroke="#0A2F5C"
                      strokeWidth="3.5"
                    />
                    {/* Trends lines (Hayatabad) */}
                    <path
                      d="M20,95 Q100,78 180,55 T330,15"
                      fill="none"
                      stroke="#D4AF37"
                      strokeWidth="3.5"
                    />

                    {/* Points */}
                    <circle cx="330" cy="35" r="4.5" fill="#0A2F5C" />
                    <circle cx="330" cy="15" r="4.5" fill="#D4AF37" />

                    {/* Axis Labels */}
                    <text x="15" y="145" fill="#94a3b8" fontSize="8" fontWeight="bold">2024</text>
                    <text x="170" y="145" fill="#94a3b8" fontSize="8" fontWeight="bold">2025</text>
                    <text x="310" y="145" fill="#94a3b8" fontSize="8" fontWeight="bold">Current 2026</text>
                  </svg>
                </div>

                <div className="bg-white p-3.5 rounded-xl border border-gray-100 flex items-center justify-between text-xs">
                  <span className="text-gray-500 font-medium">Approx. CAGR Appreciation Rate:</span>
                  <span className="text-emerald-600 font-extrabold font-mono">+ 14.8% / Year</span>
                </div>
              </div>
            )}

          </div>
        </div>

      </div>
    </section>
  );
}
