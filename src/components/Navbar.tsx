import React, { useState, useEffect } from "react";
import { Phone, Menu, X, LayoutDashboard, Building2, UserCheck, MessageSquare } from "lucide-react";

interface NavbarProps {
  onNavClick: (sectionId: string) => void;
  activeSection: string;
  onOpenDashboard: () => void;
  dashboardOpen: boolean;
}

export default function Navbar({ onNavClick, activeSection, onOpenDashboard, dashboardOpen }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { label: "Home", id: "home" },
    { label: "Properties", id: "properties" },
    { label: "Services", id: "services" },
    { label: "About", id: "about" },
    { label: "Valuation & Consultation", id: "why-choose-us" },
    { label: "Testimonials", id: "testimonials" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <nav
      id="main-navigation-bar"
      className="fixed top-0 left-0 right-0 z-50 bg-brand-blue-dark text-white border-b-2 border-brand-gold-medium py-3.5 shadow-xl transition-all duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Brand Brand-dark blue & golden accent */}
          <div
            id="logo-container"
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => {
              onNavClick("home");
              if (isOpen) setIsOpen(false);
            }}
          >
            <div className="bg-gradient-to-br from-brand-gold-medium to-brand-gold-dark p-2.5 rounded-lg shadow-md group-hover:scale-105 transition-transform duration-200">
              <Building2 className="h-6 w-6 text-brand-blue-dark" />
            </div>
            <div>
              <span className="font-display font-bold text-xl sm:text-2xl text-white tracking-tight block">
                SADDAM
              </span>
              <span className="text-[10px] tracking-wider text-brand-gold-medium uppercase font-semibold block -mt-1 font-mono">
                Property Dealer
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavClick(item.id)}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeSection === item.id && !dashboardOpen
                    ? "text-brand-gold-medium bg-white/5"
                    : "text-gray-300 hover:text-white hover:bg-white/5"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            {/* Admin CRM Toggle */}
            <button
              id="admin-dashboard-toggle-desktop"
              onClick={onOpenDashboard}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all duration-200 ${
                dashboardOpen
                  ? "bg-brand-gold-medium text-brand-blue-dark ring-2 ring-brand-gold-light font-bold"
                  : "bg-white/10 text-white hover:bg-white/20 hover:text-brand-gold-light border border-white/10"
              }`}
            >
              <LayoutDashboard size={14} />
              {dashboardOpen ? "Close CRM" : "CRM Dashboard"}
            </button>

            {/* Calling button */}
            <a
              id="direct-call-navbar-desktop"
              href="tel:0315-9027229"
              className="flex items-center gap-2 bg-gradient-to-r from-brand-gold-medium to-brand-gold-dark hover:from-brand-gold-dark hover:to-brand-gold-medium text-brand-blue-dark px-4 py-2.5 rounded-xl text-sm font-bold shadow-md hover:shadow-lg transition-all duration-300 glow-gold"
            >
              <Phone size={16} className="animate-pulse" />
              <span>0315-9027229</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              id="crm-badge-mobile"
              onClick={onOpenDashboard}
              className={`p-2 rounded-lg text-xs font-semibold transition-all ${
                dashboardOpen
                  ? "bg-brand-gold-medium text-brand-blue-dark"
                  : "bg-white/10 text-brand-gold-medium border border-white/5"
              }`}
            >
              <LayoutDashboard size={18} />
            </button>

            <button
              id="mobile-nav-toggle-button"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div id="mobile-navigation-pane" className="lg:hidden bg-brand-blue-dark border-t border-white/10 py-3 px-4 shadow-xl animate-slide-down">
          <div className="space-y-1.5 pt-2 pb-4">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavClick(item.id);
                  setIsOpen(false);
                }}
                className={`block w-full text-left px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                  activeSection === item.id && !dashboardOpen
                    ? "text-brand-gold-medium bg-white/10 font-semibold"
                    : "text-gray-300 hover:text-white hover:bg-white/5"
                }`}
              >
                {item.label}
              </button>
            ))}

            <div className="pt-4 border-t border-white/10 space-y-3 px-3">
              <button
                id="admin-dashboard-toggle-mobile"
                onClick={() => {
                  onOpenDashboard();
                  setIsOpen(false);
                }}
                className={`flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl text-sm font-semibold tracking-wider uppercase transition-all duration-200 ${
                  dashboardOpen
                    ? "bg-brand-gold-medium text-brand-blue-dark"
                    : "bg-white/10 text-white hover:bg-white/20 border border-white/15"
                }`}
              >
                <LayoutDashboard size={16} />
                {dashboardOpen ? "Close Admin Panel" : "Admin CRM Dashboard"}
              </button>

              <a
                id="direct-call-navbar-mobile"
                href="tel:0315-9027229"
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-brand-gold-medium to-brand-gold-dark text-brand-blue-dark py-3 px-4 rounded-xl text-base font-bold shadow-md text-center"
              >
                <Phone size={18} />
                <span>Call 0315-9027229</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
