import React, { useState } from "react";
import { Property, Inquiry } from "../types";
import { Plus, Trash2, Edit3, TrendingUp, Coins, Activity, MailCheck, UserCheck, XCircle, FileText, Database, RotateCcw, Award } from "lucide-react";

interface AdminDashboardProps {
  properties: Property[];
  inquiries: Inquiry[];
  onAddProperty: (property: Property) => void;
  onEditProperty: (property: Property) => void;
  onDeleteProperty: (id: string) => void;
  onUpdateInquiryStatus: (id: string, status: "New" | "Contacted" | "Closed") => void;
  onResetSeedData: () => void;
  onClose: () => void;
}

export default function AdminDashboard({
  properties,
  inquiries,
  onAddProperty,
  onEditProperty,
  onDeleteProperty,
  onUpdateInquiryStatus,
  onResetSeedData,
  onClose,
}: AdminDashboardProps) {
  // Tabs for managing listings vs lead inbox
  const [activeTab, setActiveTab] = useState<"listings" | "leads">("listings");

  // Listing creation form state
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingPropertyId, setEditingPropertyId] = useState<string | null>(null);

  // Form inputs
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [priceNum, setPriceNum] = useState("");
  const [dispPrice, setDispPrice] = useState("");
  const [locationSpot, setLocationSpot] = useState("Danish Abad");
  const [propType, setPropType] = useState<"House" | "Apartment" | "Plot" | "Commercial" | "Office">("House");
  const [purp, setPurp] = useState<"Buy" | "Rent">("Buy");
  const [beds, setBeds] = useState("");
  const [baths, setBaths] = useState("");
  const [area, setArea] = useState("5 Marla");
  const [mainImg, setMainImg] = useState("");
  const [checkedAmenities, setCheckedAmenities] = useState<string[]>([
    "Electricity Available",
    "Sui Gas",
    "Sweet Drinking Water",
  ]);

  // Handle list submit (Add/Edit)
  const handlePropFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !priceNum || !dispPrice) return;

    const finalAmenities = checkedAmenities;
    const defaultImage = mainImg || "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80";

    const basePropData: Property = {
      id: editingPropertyId || `prop-custom-${Date.now()}`,
      title,
      description: desc || "Premium curated real estate property assets, legally checked by Saddam Property Dealer.",
      price: parseInt(priceNum) || 12000000,
      displayPrice: dispPrice,
      location: locationSpot,
      propertyType: propType,
      purpose: purp,
      bedrooms: beds ? parseInt(beds) : null,
      bathrooms: baths ? parseInt(baths) : null,
      areaSize: area,
      image: defaultImage,
      gallery: [],
      isFeatured: false,
      amenities: finalAmenities,
      agentName: "Saddam Khan",
      agentPhone: "0315-9027229",
      postedDate: new Date().toISOString().split("T")[0],
      views: Math.floor(Math.random() * 50) + 10,
    };

    if (editingPropertyId) {
      onEditProperty(basePropData);
    } else {
      onAddProperty(basePropData);
    }

    // Reset Form
    resetForm();
  };

  const triggerEdit = (property: Property) => {
    setEditingPropertyId(property.id);
    setTitle(property.title);
    setDesc(property.description);
    setPriceNum(property.price.toString());
    setDispPrice(property.displayPrice);
    setLocationSpot(property.location);
    setPropType(property.propertyType);
    setPurp(property.purpose);
    setBeds(property.bedrooms?.toString() || "");
    setBaths(property.bathrooms?.toString() || "");
    setArea(property.areaSize);
    setMainImg(property.image);
    setCheckedAmenities(property.amenities);
    setShowAddForm(true);
  };

  const resetForm = () => {
    setEditingPropertyId(null);
    setTitle("");
    setDesc("");
    setPriceNum("");
    setDispPrice("");
    setLocationSpot("Danish Abad");
    setPropType("House");
    setPurp("Buy");
    setBeds("");
    setBaths("");
    setArea("5 Marla");
    setMainImg("");
    setCheckedAmenities(["Electricity Available", "Sui Gas", "Sweet Drinking Water"]);
    setShowAddForm(false);
  };

  // Stats Calculations
  const viewsAggregate = properties.reduce((acc, p) => acc + (p.views || 0), 0);
  const totalLeads = inquiries.length;
  const activeCatalogs = properties.length;
  
  const formattedDealsPipeline = () => {
    // Arbitrary multiplier representing real estate pipeline value in Crore
    const estimation = properties.reduce((acc, p) => acc + (p.price / 100), 0);
    return `PKR ${(estimation / 100000).toFixed(2)} Crore`;
  };

  const handlePrintMock = () => {
    window.print();
  };

  return (
    <div id="admin-crm-panel" className="bg-white min-h-screen py-24 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block with actions */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-gray-100 pb-8 mb-10">
          <div>
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-amber-500 animate-ping" />
              <span className="text-xs font-black uppercase text-amber-600 font-mono tracking-wider">
                 Secure Admin Console
              </span>
            </div>
            <h2 className="text-3xl font-display font-extrabold text-brand-blue-dark mt-1">
               Saddam CRM Admin Portal
            </h2>
            <p className="text-xs text-gray-500 mt-1 max-w-xl">
               Real-time client lead routing, property listings catalogue management, and direct print analytics export tool. 100% Client-Side Persistence.
            </p>
          </div>

          <div className="flex gap-2 w-full md:w-auto">
            <button
              onClick={onResetSeedData}
              className="flex items-center justify-center gap-1.5 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold px-4 py-3 rounded-xl border border-red-100 transition-colors cursor-pointer"
            >
              <RotateCcw size={14} />
              <span>Reset Database</span>
            </button>

            <button
              onClick={handlePrintMock}
              className="flex items-center justify-center gap-1.5 bg-brand-blue-dark hover:bg-brand-blue-medium text-white text-xs font-bold px-4 py-3 rounded-xl transition-all cursor-pointer flex-1 md:flex-none"
            >
              <FileText size={14} />
              <span>Print Reports</span>
            </button>
          </div>
        </div>

        {/* KPI CARDS BAR */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {/* Listings */}
          <div className="bg-brand-blue-dark/5 border border-brand-blue-dark/10 p-5 rounded-2xl flex items-center justify-between">
            <div>
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Listed Catalog</span>
              <span className="text-2xl font-display font-black text-brand-blue-dark mt-1 block">
                {activeCatalogs} Items
              </span>
            </div>
            <div className="h-10 w-10 bg-brand-blue-dark text-white rounded-xl flex items-center justify-center">
              <Plus size={18} />
            </div>
          </div>

          {/* Leads */}
          <div className="bg-amber-500/10 border border-amber-500/20 p-5 rounded-2xl flex items-center justify-between animate-pulse-slow">
            <div>
              <span className="text-[10px] text-amber-700 font-bold uppercase tracking-wider block">Total Lead Inboxes</span>
              <span className="text-2xl font-display font-black text-brand-blue-medium mt-1 block">
                {totalLeads} Leads
              </span>
            </div>
            <div className="h-10 w-10 bg-amber-500 text-brand-blue-dark rounded-xl flex items-center justify-center">
              <MailCheck size={18} />
            </div>
          </div>

          {/* Aggregated views */}
          <div className="bg-emerald-500/10 border border-emerald-500/20 p-5 rounded-2xl flex items-center justify-between">
            <div>
              <span className="text-[10px] text-emerald-800 font-bold uppercase tracking-wider block">Aggregate Traffic</span>
              <span className="text-2xl font-display font-black text-emerald-800 mt-1 block">
                {viewsAggregate} Views
              </span>
            </div>
            <div className="h-10 w-10 bg-emerald-600 text-white rounded-xl flex items-center justify-center">
              <Activity size={18} />
            </div>
          </div>

          {/* Deals Pipeline estimations */}
          <div className="bg-brand-gold-medium/10 border border-brand-gold-medium/20 p-5 rounded-2xl flex items-center justify-between">
            <div>
              <span className="text-[10px] text-brand-gold-dark font-bold uppercase tracking-wider block">Portfolio Est. value</span>
              <span className="text-xl font-display font-black text-brand-blue-dark mt-1 block leading-tight">
                {formattedDealsPipeline()}
              </span>
            </div>
            <div className="h-10 w-10 bg-brand-gold-medium text-brand-blue-dark rounded-xl flex items-center justify-center">
              <Coins size={18} />
            </div>
          </div>
        </div>

        {/* CRM Navigation Toggle tabs */}
        <div className="border-b border-gray-100 flex gap-4.5 mb-8">
          <button
            onClick={() => setActiveTab("listings")}
            className={`pb-4 text-sm font-bold tracking-wider uppercase border-b-2 transition-all cursor-pointer ${
              activeTab === "listings"
                ? "border-brand-blue-dark text-brand-blue-dark font-extrabold"
                : "border-transparent text-gray-400 hover:text-gray-700"
            }`}
          >
             Listings Inventory Management ({properties.length})
          </button>
          
          <button
            onClick={() => setActiveTab("leads")}
            className={`pb-4 text-sm font-bold tracking-wider uppercase border-b-2 transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === "leads"
                ? "border-amber-500 text-brand-blue-dark font-extrabold"
                : "border-transparent text-gray-400 hover:text-gray-700"
            }`}
          >
             Live Inquiries Lead Box ({inquiries.length})
          </button>
        </div>

        {/* TAB WORKSPACE: LISTINGS CATALOG */}
        {activeTab === "listings" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center bg-gray-50 p-4 rounded-xl border border-gray-100">
              <span className="text-xs text-gray-500 font-semibold font-mono">
                 Configure, spawn, or edit listed Peshawar locations.
              </span>
              <button
                id="add-new-listing-btn"
                onClick={() => {
                  if (showAddForm) {
                    resetForm();
                  } else {
                    setShowAddForm(true);
                  }
                }}
                className="bg-brand-blue-dark text-white text-xs font-bold py-2.5 px-4 rounded-lg uppercase tracking-wider hover:bg-brand-blue-light transition-all flex items-center gap-1 cursor-pointer"
              >
                <Plus size={14} />
                <span>{showAddForm ? "Collapse Form" : "Create New Listing"}</span>
              </button>
            </div>

            {/* ADD / EDIT PROPERTY FORM DRAWER PANEL */}
            {showAddForm && (
              <form onSubmit={handlePropFormSubmit} className="bg-fafbfc p-6 rounded-3xl border border-gray-100 shadow-inner grid grid-cols-1 md:grid-cols-2 gap-5 animate-slide-down">
                
                <h3 className="col-span-1 md:col-span-2 text-md font-display font-extrabold text-brand-blue-dark pb-2 border-b border-gray-200 uppercase tracking-wide">
                  {editingPropertyId ? "Edit Existing Listing details" : "Register New Property catalog"}
                </h3>

                {/* Title */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Listing Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 5 Marla Modern Double Story House"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-brand-gold-medium"
                  />
                </div>

                {/* Main image */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Image URL (Optional)</label>
                  <input
                    type="text"
                    placeholder="Unsplash image URL address"
                    value={mainImg}
                    onChange={(e) => setMainImg(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-brand-gold-medium"
                  />
                </div>

                {/* Numeric Price */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Raw Price (PKR Int only) *</label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 22500000"
                    value={priceNum}
                    onChange={(e) => setPriceNum(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-brand-gold-medium"
                  />
                </div>

                {/* Display formatted price */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Display Price String *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. PKR 2.25 Crore"
                    value={dispPrice}
                    onChange={(e) => setDispPrice(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-brand-gold-medium"
                  />
                </div>

                {/* Sector location */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Local Sector Location *</label>
                  <select
                    value={locationSpot}
                    onChange={(e) => setLocationSpot(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-brand-gold-medium"
                  >
                    <option value="Danish Abad">Danish Abad</option>
                    <option value="Hayatabad">Hayatabad</option>
                    <option value="Canal Road">Canal Road</option>
                    <option value="Regi Model Town">Regi Model Town</option>
                    <option value="University Road">University Road</option>
                    <option value="DHA Peshawar">DHA Peshawar</option>
                  </select>
                </div>

                {/* Property Type */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Property Category Type</label>
                  <select
                    value={propType}
                    onChange={(e) => setPropType(e.target.value as any)}
                    className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-xs focus:outline-none"
                  >
                    <option value="House">House</option>
                    <option value="Apartment">Apartment</option>
                    <option value="Plot">Plot</option>
                    <option value="Commercial">Commercial Shop</option>
                    <option value="Office">Office Room</option>
                  </select>
                </div>

                {/* Purpose */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Transactional Purpose</label>
                  <div className="flex gap-4.5 pt-1">
                    <label className="inline-flex items-center gap-1.5 text-xs">
                      <input
                        type="radio"
                        checked={purp === "Buy"}
                        onChange={() => setPurp("Buy")}
                        className="accent-brand-blue-medium"
                      />
                      <span>For Sale (Buy)</span>
                    </label>
                    <label className="inline-flex items-center gap-1.5 text-xs">
                      <input
                        type="radio"
                        checked={purp === "Rent"}
                        onChange={() => setPurp("Rent")}
                        className="accent-brand-blue-medium"
                      />
                      <span>For Rental (Rent)</span>
                    </label>
                  </div>
                </div>

                {/* Size */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Area Size *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 5 Marla or 1 Kanal"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none"
                  />
                </div>

                {/* Beds and Baths (only if House or Apartment) */}
                {["House", "Apartment", "Office"].includes(propType) && (
                  <div className="grid grid-cols-2 gap-3 col-span-1 md:col-span-1">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Beds</label>
                      <input
                        type="number"
                        placeholder="Qty"
                        value={beds}
                        onChange={(e) => setBeds(e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Baths</label>
                      <input
                        type="number"
                        placeholder="Qty"
                        value={baths}
                        onChange={(e) => setBaths(e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs"
                      />
                    </div>
                  </div>
                )}

                {/* Description */}
                <div className="space-y-1 col-span-1 md:col-span-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Description Overview</label>
                  <textarea
                    rows={3}
                    placeholder="Provide pristine details of legal status, layout, accessibility etc..."
                    value={desc}
                    onChange={(e) => setDesc(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none"
                  />
                </div>

                {/* Submit action */}
                <div className="col-span-1 md:col-span-2 pt-3 flex gap-2 justify-end">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="bg-gray-200 text-gray-700 text-xs font-bold py-2.5 px-5 rounded-lg uppercase tracking-wide cursor-pointer"
                  >
                    Cancel Action
                  </button>
                  <button
                    type="submit"
                    className="bg-brand-gold-medium hover:bg-brand-gold-dark text-brand-blue-dark text-xs font-black py-2.5 px-6 rounded-lg uppercase tracking-wide cursor-pointer flex items-center gap-1 shadow-sm font-sans"
                  >
                    <Plus size={14} />
                    <span>{editingPropertyId ? "Save Listing Update" : "Establish New Listing"}</span>
                  </button>
                </div>
              </form>
            )}

            {/* CATALOG LIST INVENTORY TABLE */}
            <div className="overflow-x-auto bg-white border border-gray-150 rounded-2xl shadow-xs">
              <table className="min-w-full text-xs text-left">
                <thead className="bg-brand-blue-dark text-white uppercase font-mono text-[10px] tracking-widest border-b border-gray-200">
                  <tr>
                    <th className="py-3 px-4">Property Cover</th>
                    <th className="py-3 px-4">Title Info</th>
                    <th className="py-3 px-4">Locality</th>
                    <th className="py-3 px-4">Financial Type</th>
                    <th className="py-3 px-4 text-center">Operation Options</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 font-medium">
                  {properties.map((p) => (
                    <tr key={p.id} className="hover:bg-gray-50/60 transition-colors">
                      <td className="py-3.5 px-4 w-20">
                        <img src={p.image} alt="cover" referrerPolicy="no-referrer" className="h-10 w-14 roundedobject-cover border border-gray-100" />
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="font-bold text-gray-800 block line-clamp-1">{p.title}</span>
                        <span className="text-[10px] text-gray-400 block mt-0.5 uppercase font-mono tracking-wider">{p.propertyType} • {p.areaSize}</span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="text-gray-700">{p.location}</span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="text-brand-blue-medium font-bold block">{p.displayPrice}</span>
                        <span className="text-[10px] text-emerald-600 uppercase tracking-widest block font-mono font-semibold">{p.purpose} Deal</span>
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            id={`edit-item-${p.id}`}
                            onClick={() => triggerEdit(p)}
                            className="bg-brand-blue-dark/5 p-2 rounded-lg text-brand-blue-medium hover:bg-brand-blue-medium hover:text-white transition-all cursor-pointer"
                            title="Edit details"
                          >
                            <Edit3 size={14} />
                          </button>
                          
                          <button
                            id={`delete-item-${p.id}`}
                            onClick={() => {
                              if (confirm(`Confirm permanent deletion: "${p.title}"?`)) {
                                onDeleteProperty(p.id);
                              }
                            }}
                            className="bg-red-50 p-2 rounded-lg text-red-600 hover:bg-red-600 hover:text-white transition-all cursor-pointer"
                            title="Delete permanently"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB WORKSPACE: INQUIRIES LEAD INBOX */}
        {activeTab === "leads" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center bg-gray-50 p-4 rounded-xl border border-gray-100 mb-2">
              <span className="text-xs text-gray-500 font-semibold font-mono flex items-center gap-2">
                <Database size={14} className="text-amber-500" />
                These leads are routed directly from active visitor inquiry forms.
              </span>
              <span className="text-xs font-bold text-brand-blue-dark">
                 Inbox Status: LIVE
              </span>
            </div>

            {inquiries.length === 0 ? (
              <div className="text-center py-16 bg-white border border-gray-150 rounded-2xl max-w-2xl mx-auto space-y-3">
                <MailCheck size={36} className="text-gray-300 mx-auto" />
                <h4 className="font-display font-semibold text-gray-700">Inquiry Log is empty</h4>
                <p className="text-xs text-gray-500 max-w-sm mx-auto">
                    No visitors have dispatched lead capture request parameters yet. Submit a contact form or details modal query to fill this table in real time!
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="bg-white border border-gray-150 rounded-2xl p-5 shadow-xs relative overflow-hidden text-left flex flex-col md:flex-row justify-between gap-5 hover:border-brand-gold-medium/20 transition-all font-medium"
                  >
                    {/* Visual active dot */}
                    {inq.status === "New" && (
                      <div className="absolute top-0 left-0 w-1.5 h-full bg-amber-500" />
                    )}

                    <div className="space-y-3">
                      <div className="flex items-center gap-2 flex-wrap">
                        {/* Status Badges */}
                        <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider font-mono ${
                          inq.status === "New" 
                            ? "bg-amber-100 text-amber-800"
                            : inq.status === "Contacted"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-gray-100 text-gray-500"
                        }`}>
                          ● {inq.status} Inquiry
                        </span>

                        <span className="text-[10px] text-gray-400 font-semibold uppercase font-mono">
                          Received {inq.submittedAt}
                        </span>

                        {inq.propertyTitle && (
                          <span className="text-[10px] bg-brand-blue-dark/5 text-brand-blue-light font-bold max-w-[200px] truncate px-1.5 py-0.5 rounded">
                            Listing: {inq.propertyTitle}
                          </span>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-y-1 gap-x-4 text-xs text-gray-600 pt-1">
                        <div>
                          <span className="text-[9px] text-gray-400 block font-mono uppercase font-black leading-none mb-1">Lead Client Name</span>
                          <span className="font-bold text-gray-800 text-sm">{inq.name}</span>
                        </div>
                        <div>
                          <span className="text-[9px] text-gray-400 block font-mono uppercase font-black leading-none mb-1">Phone Log (Dial-ready)</span>
                          <a href={`tel:${inq.phone}`} className="font-extrabold text-brand-blue-medium hover:underline text-sm block">
                             {inq.phone}
                          </a>
                        </div>
                        {inq.email && (
                          <div>
                            <span className="text-[9px] text-gray-400 block font-mono uppercase font-black leading-none mb-1">Email Correspondence</span>
                            <span className="text-gray-700 block text-xs">{inq.email}</span>
                          </div>
                        )}
                      </div>

                      {/* Content details of their request */}
                      <div className="bg-gray-50/70 p-3 rounded-lg border border-gray-100 text-xs text-gray-600 mt-2 font-medium">
                        <span className="text-[9px] text-gray-400 font-mono block uppercase font-bold mb-1">User Requirement Statement</span>
                        <p className="italic leading-relaxed">
                          &ldquo;{inq.message || `No message entered. Pick value: ${inq.requirement}`}&rdquo;
                        </p>
                      </div>
                    </div>

                    {/* Status Toggle Actions */}
                    <div className="flex flex-col gap-1.5 justify-center">
                      <span className="text-[9px] text-gray-400 text-center font-bold font-mono uppercase block mb-1">
                         Transition Status
                      </span>
                      <div className="grid grid-cols-3 md:grid-cols-1 gap-1.5 w-full">
                        <button
                          onClick={() => onUpdateInquiryStatus(inq.id, "New")}
                          className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer text-center flex items-center justify-center gap-1 ${
                            inq.status === "New" ? "bg-amber-500 text-white font-black" : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                          }`}
                        >
                          <Activity size={10} />
                          <span>New</span>
                        </button>
                        <button
                          onClick={() => onUpdateInquiryStatus(inq.id, "Contacted")}
                          className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer text-center flex items-center justify-center gap-1 ${
                            inq.status === "Contacted" ? "bg-blue-600 text-white font-black" : "bg-gray-100 text-gray-400 hover:bg-gray-200"
                          }`}
                        >
                          <UserCheck size={10} />
                          <span>Contacted</span>
                        </button>
                        <button
                          onClick={() => onUpdateInquiryStatus(inq.id, "Closed")}
                          className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer text-center flex items-center justify-center gap-1 ${
                            inq.status === "Closed" ? "bg-gray-700 text-white font-black" : "bg-gray-100 text-gray-400 hover:bg-gray-200"
                          }`}
                        >
                          <XCircle size={10} />
                          <span>Closed</span>
                        </button>
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
