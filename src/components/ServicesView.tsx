import React, { useState } from "react";
import { Search, ArrowRight, Layers, Tag } from "lucide-react";
import { SERVICES, DICTIONARY } from "../data";
import { ServiceIcon } from "./HomeView";
import { Service } from "../types";

interface ServicesViewProps {
  language: "en" | "te";
  setSelectedServiceId: (id: string) => void;
  setCurrentTab: (tab: string) => void;
}

export default function ServicesView({
  language,
  setSelectedServiceId,
  setCurrentTab,
}: ServicesViewProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchFilter, setSearchFilter] = useState<string>("");

  // Dynamically obtain available categories according to selected language
  const categories = [
    { id: "all", label: language === "en" ? "All Departments" : "అన్ని ప్రభుత్వ శాఖలు" },
    { id: "revenue", label: language === "en" ? "Revenue" : "రెవెన్యూ శాఖ" },
    { id: "civil", label: language === "en" ? "Civil Supplies" : "పౌర సరఫరాల శాఖ" },
    { id: "social", label: language === "en" ? "Social Welfare" : "సాంఘిక సంక్షేమ" },
    { id: "municipal", label: language === "en" ? "Municipal/Panchayat" : "మునిసిపల్/పంచాయతీ" }
  ];

  const handleServiceSelect = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setCurrentTab("service-details");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Filter logic
  const filteredServices = SERVICES.filter((service) => {
    // 1. Category filter
    let matchesCategory = true;
    if (activeCategory !== "all") {
      const catLower = service.category.en.toLowerCase();
      if (activeCategory === "revenue" && !catLower.includes("revenue")) matchesCategory = false;
      if (activeCategory === "civil" && !catLower.includes("civil")) matchesCategory = false;
      if (activeCategory === "social" && !catLower.includes("social")) matchesCategory = false;
      if (activeCategory === "municipal" && !catLower.includes("municipal") && !catLower.includes("panchayat")) matchesCategory = false;
    }

    // 2. Search query filter
    let matchesSearch = true;
    if (searchFilter.trim() !== "") {
      const query = searchFilter.toLowerCase();
      const nameEn = service.name.en.toLowerCase();
      const descEn = service.shortDescription.en.toLowerCase();
      const nameTe = service.name.te;
      const descTe = service.shortDescription.te;
      
      matchesSearch = nameEn.includes(query) || 
                      descEn.includes(query) || 
                      nameTe.includes(query) || 
                      descTe.includes(query);
    }

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Page Title Header banner */}
      <div className="border-b border-gray-100 pb-5">
        <h2 className="text-2xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
          {DICTIONARY.servicesTitle[language]}
        </h2>
        <p className="text-sm text-gray-500 mt-1 leading-relaxed">
          {DICTIONARY.servicesSubtitle[language]}
        </p>
      </div>

      {/* Interactive Controls Panel: Search + Category filters */}
      <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-4 sm:p-5 space-y-4">
        
        {/* Search Input Bar */}
        <div className="relative bg-white rounded-xl shadow-2xs border border-gray-200 flex items-center px-3.5 focus-within:ring-2 focus-within:ring-emerald-600 transition-all">
          <Search size={18} className="text-gray-400 shrink-0" />
          <input
            type="text"
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            placeholder={language === "en" ? "Filter services by keywords (e.g. Income, Caste, Certificate)..." : "కీవర్డ్ ద్వారా సేవలను ఫిల్టర్ చేయండి (ఉదా. ఆదాయం, కుల పత్రం)..."}
            className="w-full text-xs font-semibold focus:outline-none placeholder-gray-400 text-gray-700 bg-transparent py-3 px-2"
          />
        </div>

        {/* Dynamic Horizontal Scroll Categories Filter buttons */}
        <div className="flex flex-wrap gap-2 pt-1">
          {categories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-150 cursor-pointer ${
                  isSelected
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "bg-white text-gray-600 hover:bg-emerald-50 hover:text-emerald-800 border border-gray-200"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

      </div>

      {/* Services Cards Listing Grid */}
      {filteredServices.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="bg-white border border-gray-200 rounded-2xl shadow-2xs p-6 flex flex-col justify-between hover:border-emerald-500 hover:shadow-xs transition-all relative overflow-hidden card-hover-effect"
            >
              <div>
                {/* Upper row: Symbol + Department */}
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-emerald-50 rounded-xl text-emerald-800">
                    <ServiceIcon name={service.id} size={24} />
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-amber-50 text-amber-800 text-[10px] font-bold tracking-wider rounded-lg border border-amber-100 uppercase">
                    <Tag size={10} className="shrink-0" />
                    <span>{service.category[language]}</span>
                  </span>
                </div>

                {/* Service Name & short details */}
                <h3 className="text-base font-bold text-gray-900 group-hover:text-emerald-700 leading-tight">
                  {service.name[language]}
                </h3>
                <p className="text-xs text-gray-500 mt-2.5 leading-relaxed">
                  {service.shortDescription[language]}
                </p>
              </div>

              {/* Lower dynamic buttons to Details */}
              <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
                <div className="text-[11px] text-gray-500 font-medium">
                  {language === "en" ? "Processing: " : "వ్యవధి: "} 
                  <span className="text-emerald-800 font-bold block">{service.timeRequired[language]}</span>
                </div>
                <button
                  onClick={() => handleServiceSelect(service.id)}
                  className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg flex items-center gap-1 transition-all active:scale-97 cursor-pointer"
                >
                  <span>{DICTIONARY.viewDetailsBtn[language]}</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white border border-gray-100 rounded-2xl">
          <Layers size={48} className="text-gray-300 mx-auto mb-3" />
          <p className="text-sm text-gray-500 font-bold">
            {language === "en" ? "No services match your filters." : "మీ ఫిల్టర్లకు సరిపోయే సేవలు ఏవీ లేవు."}
          </p>
          <button
            onClick={() => {
              setActiveCategory("all");
              setSearchFilter("");
            }}
            className="mt-4 px-4 py-2 bg-emerald-600 text-white font-bold text-xs rounded-xl hover:bg-emerald-700 transition"
          >
            {language === "en" ? "Reset Filters" : "ఫిల్టర్లను రీసెట్ చేయండి"}
          </button>
        </div>
      )}

    </div>
  );
}
