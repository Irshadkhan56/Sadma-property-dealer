import React, { useState } from "react";
import { Phone, MessageCircle, X, Send, ArrowRight } from "lucide-react";

export default function FloatingCTA() {
  const [isOpen, setIsOpen] = useState(false);
  const [userText, setUserText] = useState("");

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanMsg = encodeURIComponent(
      userText || "Assalam O Alaikum Saddam Property Dealer. I am interested in property listings in Peshawar."
    );
    const waUrl = `https://wa.me/923159027229?text=${cleanMsg}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
    setUserText("");
    setIsOpen(false);
  };

  return (
    <div id="floating-cta-container" className="fixed bottom-6 right-6 z-40 space-y-3.5 flex flex-col items-end">
      
      {/* 1. WHATSAPP CHAT EXPANDED WIDGET */}
      {isOpen && (
        <div id="whatsapp-expanded-widget" className="bg-white rounded-3xl shadow-2xl border border-gray-150 w-80 max-w-[calc(100vw-2rem)] overflow-hidden animate-slide-up text-left">
          {/* Header */}
          <div className="bg-brand-blue-dark text-white p-5 relative">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-white/70 hover:text-white cursor-pointer"
            >
              <X size={18} />
            </button>

            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="h-11 w-11 rounded-full bg-brand-gold-medium text-brand-blue-dark flex items-center justify-center font-bold relative border-2 border-brand-gold-light">
                  SK
                </div>
                <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full bg-emerald-500 border-2 border-cyan-50" />
              </div>
              <div>
                <h4 className="font-display font-extrabold text-sm text-white">Saddam Khan</h4>
                <p className="text-[10px] text-brand-gold-medium uppercase font-bold tracking-wider font-mono">
                   Typically dials back in 5 mins
                </p>
              </div>
            </div>
          </div>

          {/* Quick Body */}
          <div className="bg-gray-100/50 p-5 space-y-3.5 text-xs text-gray-650">
            <div className="bg-white p-3.5 rounded-2xl shadow-xs max-w-[85%] border border-gray-100 text-gray-700 leading-relaxed">
              <span className="font-bold text-brand-blue-dark block mb-0.5">Assalam O Alaikum! 🙌</span>
              Welcome to Saddam Property Dealer. Let me know your preferred budget size and locality in Danish Abad/Peshawar!
            </div>
          </div>

          {/* Message form dispatch to WhatsApp app */}
          <form onSubmit={handleSendWhatsApp} className="p-3 bg-white border-t border-gray-100 flex gap-1.5 items-center">
            <input
              type="text"
              placeholder="Type your property details..."
              value={userText}
              onChange={(e) => setUserText(e.target.value)}
              className="flex-1 bg-gray-50 border border-gray-150 rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:border-emerald-500 font-medium text-gray-800"
            />
            <button
              type="submit"
              className="bg-emerald-600 text-white rounded-xl p-2.5 hover:bg-emerald-700 active:scale-95 transition-transform"
              title="Launch WhatsApp Thread"
            >
              <Send size={14} />
            </button>
          </form>
        </div>
      )}

      <div className="flex flex-row md:flex-col gap-2.5 items-center">
        {/* 2. ONE-CLICK CALL FLOATING BUTTON */}
        <a
          id="floating-call-btn"
          href="tel:0315-9027229"
          className="h-14 w-14 rounded-full bg-gradient-to-br from-brand-gold-medium to-brand-gold-dark text-brand-blue-dark flex items-center justify-center shadow-xl hover:scale-105 active:scale-95 transition-transform scroll-smooth glow-gold group"
          title="Dial Saddam Mobile"
        >
          <Phone size={22} className="group-hover:rotate-12 transition-transform animate-pulse" />
        </a>

        {/* 3. WHATSAPP CHAT TOGGLE BUTTON */}
        <button
          id="floating-whatsapp-toggle"
          onClick={() => setIsOpen(!isOpen)}
          className="h-14 w-14 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-xl hover:scale-105 active:scale-95 transition-all glow-blue group cursor-pointer"
          title="Open WhatsApp Console"
        >
          <MessageCircle size={24} className="group-hover:scale-110 transition-transform" />
        </button>
      </div>

    </div>
  );
}
