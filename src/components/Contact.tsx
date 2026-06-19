import React, { useState } from "react";
import { Inquiry } from "../types";
import { Phone, Mail, MapPin, CheckCircle, Send, Clock, UserCheck } from "lucide-react";

interface ContactProps {
  onInquirySubmit: (inquiry: Omit<Inquiry, "id" | "submittedAt" | "status">) => void;
}

export default function Contact({ onInquirySubmit }: ContactProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [requirement, setRequirement] = useState("Buy Property");
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;

    onInquirySubmit({
      name,
      phone,
      email,
      requirement,
      message: message || `General contact form submission for: ${requirement}`,
    });

    setIsSuccess(true);
    setName("");
    setPhone("");
    setEmail("");
    setMessage("");

    setTimeout(() => {
      setIsSuccess(false);
    }, 5000);
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-2">
          <div className="inline-block px-3 py-1 bg-[#0A192F] text-[#D4AF37] text-[10px] font-bold tracking-widest uppercase mb-4 shadow">
            Get In Touch
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-brand-blue-dark">
             Establish Direct Correspondence
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
             Have inquiries, selling requirements, or rental targets? Shoot us a message or dial Saddam directly to start a trusted real estate discussion.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-7xl mx-auto">
          
          {/* Left Panel: Contacts Detail & Embedded Iframe Map */}
          <div className="lg:col-span-5 space-y-8 text-left flex flex-col justify-between">
            <div className="space-y-6">
              <h3 className="text-xl sm:text-2xl font-display font-extrabold text-brand-blue-dark">
                Agency Location Details
              </h3>
              
              <div className="space-y-4">
                {/* Physical Location */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-brand-gold-medium/10 text-brand-gold-dark flex items-center justify-center flex-shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider font-mono">Physical Address</h4>
                    <p className="text-sm text-gray-700 font-semibold mt-0.5">
                       Near Street G, Canal Road, Danish Abad Canal, Peshawar, KPK, Pakistan
                    </p>
                  </div>
                </div>

                {/* Direct Dial */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center flex-shrink-0">
                    <Phone size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider font-mono">Mobile Inquiries</h4>
                    <a href="tel:0315-9027229" className="text-sm text-brand-blue-medium font-bold block hover:underline">
                      0315-9027229
                    </a>
                    <span className="text-[10px] text-gray-400 block font-mono">Available 24/7 for regular / overseas callers</span>
                  </div>
                </div>

                {/* Office Clock */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-brand-blue-dark/5 text-brand-blue-medium flex items-center justify-center flex-shrink-0">
                    <Clock size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider font-mono">Office Hours</h4>
                    <p className="text-sm text-gray-600 font-medium mt-0.5">
                      Daily: 09:00 AM - 09:00 PM (Friday Close for Prayers 12:30 PM - 2:30 PM)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded High-Fidelity Google Maps Iframe specifically on Danish Abad, Peshawar */}
            <div className="rounded-3xl overflow-hidden border border-gray-100 shadow-sm aspect-[4/3] relative bg-gray-100 mt-6 lg:mt-0">
              <iframe
                title="Saddam Property Dealer Location Danish Abad Canal Road"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13233.220197779917!2d71.46879267151246!3d33.98462002368735!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38d910add5f86bf7%3s0x38d91054ee42484f%3A0xbdc6ebe04dbf55a1!2sDanish%20Abad%2C%20Peshawar%2C%20Khyber%20Pakhtunkhwa%2C%20Pakistan!5e0!3m2!1sen!2s!4v1718784000000!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Panel: Clean styled Direct Inquiry Form */}
          <div className="lg:col-span-7 bg-fafbfc p-6 sm:p-10 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-brand-gold-medium/5 rounded-bl-full pointer-events-none" />

            <div className="mb-8">
              <h3 className="text-xl sm:text-2xl font-display font-extrabold text-brand-blue-dark flex items-center gap-1.5">
                <Mail size={22} className="text-brand-gold-medium" />
                Dispatch Direct Message
              </h3>
              <p className="text-xs text-gray-500 mt-1">
                Your request lands directly inside the Saddam Property administrative portal.
              </p>
            </div>

            {isSuccess ? (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-8 rounded-2xl text-center flex flex-col items-center justify-center space-y-3 animate-fade-in py-16">
                <CheckCircle className="text-emerald-500 h-12 w-12 animate-bounce" />
                <div>
                  <h4 className="font-extrabold text-lg">Inquiry Filed!</h4>
                  <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">
                     Saddam Khan has received your parameters (Requirement: <b>{requirement}</b>). You will receive an immediate mobile call within minutes. Thank you!
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name Entry */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Irshad Khan"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-gold-medium focus:ring-1 focus:ring-brand-gold-medium"
                    />
                  </div>

                  {/* Phone Entry */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Mobile Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 0300-1234567"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-gold-medium focus:ring-1 focus:ring-brand-gold-medium"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Email Entry */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Email Address (Optional)</label>
                    <input
                      type="email"
                      placeholder="e.g. contact@domain.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-gold-medium focus:ring-1 focus:ring-brand-gold-medium"
                    />
                  </div>

                  {/* Purpose Dropdown selection */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Property Requirement</label>
                    <select
                      value={requirement}
                      onChange={(e) => setRequirement(e.target.value)}
                      className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-gold-medium focus:ring-1 focus:ring-brand-gold-medium"
                    >
                      <option value="Buy Property">Buy Built Property</option>
                      <option value="Sell Property">Sell My Property</option>
                      <option value="Rental Search">Find Rental House / Apt</option>
                      <option value="Vacant Plot">Invest in Plot Slots</option>
                      <option value="Documentation Help">Documentation / Registry Assistance</option>
                    </select>
                  </div>
                </div>

                {/* Message Entry */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Requirement details or Message *</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Provide details of your budget parameters, size requirements, corner priorities, or preferred areas..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-gold-medium focus:ring-1 focus:ring-brand-gold-medium"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full bg-brand-blue-dark hover:bg-brand-blue-medium hover:scale-[1.01] text-white text-xs font-bold py-4 rounded-xl uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md text-center block glow-blue"
                >
                  <Send size={14} />
                  <span>Transmit Real Estate Inquiry</span>
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
