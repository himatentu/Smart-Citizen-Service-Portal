import React, { useState } from "react";
import { 
  Search, ArrowRight, Shield, Globe2, Sparkles, ThumbsUp, 
  CreditCard, FileText, Home, DollarSign, Users, Award, 
  Baby, GraduationCap, PhoneCall, HelpCircle, FileCheck
} from "lucide-react";
import { SERVICES, DICTIONARY } from "../data";
import { Service } from "../types";

// Dynamic icon helper to map strings to Lucide icons
export function ServiceIcon({ name, size = 24, className = "text-emerald-700" }: { name: string; size?: number; className?: string }) {
  switch (name) {
    case "income-cert":
      return <DollarSign size={size} className={className} />;
    case "caste-cert":
      return <Users size={size} className={className} />;
    case "birth-death-cert":
      return <Baby size={size} className={className} />;
    case "ration-card":
      return <CreditCard size={size} className={className} />;
    case "residence-cert":
      return <Home size={size} className={className} />;
    case "pension-services":
      return <Award size={size} className={className} />;
    case "aadhaar-services":
      return <FileCheck size={size} className={className} />;
    default:
      return <FileText size={size} className={className} />;
  }
}

interface HomeViewProps {
  language: "en" | "te";
  setCurrentTab: (tab: string) => void;
  setSelectedServiceId: (id: string) => void;
}

export default function HomeView({
  language,
  setCurrentTab,
  setSelectedServiceId,
}: HomeViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Service[]>([]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.trim() === "") {
      setSearchResults([]);
      return;
    }

    const filtered = SERVICES.filter((service) => {
      const matchEn = service.name.en.toLowerCase().includes(query.toLowerCase()) || 
                      service.category.en.toLowerCase().includes(query.toLowerCase()) ||
                      service.shortDescription.en.toLowerCase().includes(query.toLowerCase());
      const matchTe = service.name.te.includes(query) || 
                      service.category.te.includes(query) ||
                      service.shortDescription.te.includes(query);
      return matchEn || matchTe;
    });

    setSearchResults(filtered);
  };

  const navigateToServiceDetails = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setCurrentTab("service-details");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="space-y-12 animate-fade-in">
      
      {/* Hero Header Section matching the Andhra Pradesh governmental aesthetic layout */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-950 text-white rounded-3xl py-12 px-6 sm:px-12 shadow-xl border border-emerald-700">
        {/* Subtle decorative grid background */}
        <div className="absolute inset-0 bg-[radial-gradient(#059669_1px,transparent_1px)] [background-size:16px_16px] opacity-15"></div>
        
        {/* Abstract graphical representation of a sleek, white Andhra Secretariat Office style block */}
        <div className="absolute right-0 bottom-0 top-0 w-full lg:w-1/2 opacity-10 lg:opacity-20 pointer-events-none hidden md:block">
          <div className="absolute right-12 bottom-0 w-80 h-64 bg-white/10 rounded-t-2xl border-x-4 border-t-4 border-white/20 p-4">
            <div className="w-full h-8 bg-white/20 rounded mb-4 flex items-center justify-center font-bold text-[10px] text-emerald-100">
              గ్రామ సచివాలయము - SECRETARIAT
            </div>
            <div className="grid grid-cols-4 gap-2">
              <div className="h-12 bg-white/10 rounded"></div>
              <div className="h-12 bg-white/10 rounded"></div>
              <div className="h-12 bg-white/10 rounded"></div>
              <div className="h-12 bg-white/10 rounded"></div>
            </div>
          </div>
        </div>

        <div className="relative max-w-2xl space-y-6">
          <div className="inline-flex items-center gap-2 bg-emerald-700/60 border border-emerald-500/30 px-3 py-1.5 rounded-full text-xs font-semibold text-emerald-200 uppercase tracking-widest sm:text-xs">
            <Sparkles size={14} className="text-amber-400" />
            <span>{language === "en" ? "Sachivalayam Services Portal" : "సచివాలయ సేవలు"}</span>
          </div>
          
          <div className="space-y-2">
            <h2 className="text-3xl sm:text-4.5xl font-extrabold tracking-tight leading-tight">
              {DICTIONARY.welcomeHeader[language]} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-emerald-200 to-amber-200">
                {DICTIONARY.welcomeBigTitle[language]}
              </span>
            </h2>
            <p className="text-sm sm:text-base text-emerald-100 font-medium max-w-lg leading-relaxed">
              {DICTIONARY.welcomeSubtitle[language]}
            </p>
          </div>

          {/* Interactive Search Bar Panel */}
          <div className="relative bg-white text-gray-900 rounded-2xl p-2.5 shadow-lg flex flex-col md:flex-row gap-2 max-w-xl border border-emerald-600/35 focus-within:ring-4 focus-within:ring-amber-400/55 transition-all">
            <div className="flex items-center gap-2 px-3 flex-1">
              <Search className="text-emerald-700 shrink-0" size={20} />
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder={DICTIONARY.searchPlaceholder[language]}
                className="w-full text-sm font-semibold focus:outline-none placeholder-gray-400 text-gray-900 bg-transparent py-2"
              />
            </div>
            <button 
              onClick={() => setCurrentTab("services")}
              className="md:w-36 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-6 rounded-xl transition-all text-xs tracking-wider uppercase shadow-md active:scale-98"
            >
              {DICTIONARY.searchBtn[language]}
            </button>
          </div>

          {/* Interactive Live Search results overlay dropdown */}
          {searchQuery && (
            <div className="absolute left-0 right-0 top-full mt-2 bg-white text-gray-900 rounded-xl shadow-2xl p-2 z-30 max-h-64 overflow-y-auto border border-emerald-200 max-w-xl">
              <div className="text-[10px] uppercase tracking-wider font-bold text-gray-400 px-3 py-1 border-b border-gray-100">
                {language === "en" ? `Search Results (${searchResults.length})` : `శోధన ఫలితాలు (${searchResults.length})`}
              </div>
              {searchResults.length > 0 ? (
                searchResults.map((service) => (
                  <button
                    key={service.id}
                    onClick={() => navigateToServiceDetails(service.id)}
                    className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-emerald-50 flex items-center justify-between transition-colors border-b last:border-0 border-gray-100 group"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="p-1.5 bg-emerald-100 rounded-md text-emerald-800">
                        <ServiceIcon name={service.id} size={16} />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-gray-800 group-hover:text-emerald-800">
                          {service.name[language]}
                        </div>
                        <div className="text-[10px] text-gray-500">
                          {service.category[language]}
                        </div>
                      </div>
                    </div>
                    <ArrowRight size={14} className="text-gray-400 group-hover:translate-x-1 group-hover:text-emerald-700 transition-all" />
                  </button>
                ))
              ) : (
                <div className="text-xs text-gray-500 text-center py-6">
                  {language === "en" ? "No service matched. Try 'Income' or 'Ration'" : "కుదిరే సేవ లేదు. 'ఆదాయం' లేదా 'మార్పులు' అని ప్రయత్నించండి"}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Quick Navigation Cards Container specified in scope */}
      <section className="space-y-4">
        <h3 className="text-xs uppercase tracking-wider font-bold text-gray-500">
          {DICTIONARY.quickNavTitle[language]}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          
          <div 
            onClick={() => setCurrentTab("services")}
            className="group cursor-pointer bg-white border border-gray-100 rounded-2xl p-6 shadow-xs hover:border-emerald-200 hover:shadow-xs transition-all flex items-start gap-4 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-2 h-full bg-emerald-600"></div>
            <div className="p-3 bg-emerald-50 rounded-xl text-emerald-800 group-hover:bg-emerald-600 group-hover:text-white transition-all shadow-2xs">
              <Search size={22} />
            </div>
            <div>
              <h4 className="font-bold text-sm text-gray-900 group-hover:text-emerald-800 transition-colors">
                {DICTIONARY.cardSearchService[language]}
              </h4>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                {DICTIONARY.cardSearchServiceDesc[language]}
              </p>
            </div>
          </div>

          <div
            onClick={() => setCurrentTab("services")}
            className="group cursor-pointer bg-white border border-gray-100 rounded-2xl p-6 shadow-xs hover:border-emerald-200 hover:shadow-xs transition-all flex items-start gap-4 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-2 h-full bg-emerald-600"></div>
            <div className="p-3 bg-emerald-50 rounded-xl text-emerald-800 group-hover:bg-emerald-600 group-hover:text-white transition-all shadow-2xs">
              <FileCheck size={22} />
            </div>
            <div>
              <h4 className="font-bold text-sm text-gray-900 group-hover:text-emerald-800 transition-colors">
                {DICTIONARY.cardBrowseServices[language]}
              </h4>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                {DICTIONARY.cardBrowseServicesDesc[language]}
              </p>
            </div>
          </div>

          <div 
            onClick={() => setCurrentTab("faq")}
            className="group cursor-pointer bg-white border border-gray-100 rounded-2xl p-6 shadow-xs hover:border-emerald-200 hover:shadow-xs transition-all flex items-start gap-4 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-2 h-full bg-emerald-600"></div>
            <div className="p-3 bg-emerald-50 rounded-xl text-emerald-800 group-hover:bg-emerald-600 group-hover:text-white transition-all shadow-2xs">
              <HelpCircle size={22} />
            </div>
            <div>
              <h4 className="font-bold text-sm text-gray-900 group-hover:text-emerald-800 transition-colors">
                {DICTIONARY.cardHelpFAQ[language]}
              </h4>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                {DICTIONARY.cardHelpFAQDesc[language]}
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Popular Services Grid section matching user request */}
      <section className="space-y-6">
        <div className="flex justify-between items-center border-b border-gray-100 pb-3">
          <h3 className="text-md sm:text-lg font-bold text-gray-800 tracking-tight flex items-center gap-2">
            <span className="w-1.5 h-6 bg-emerald-600 rounded-full block"></span>
            {DICTIONARY.popularServicesHeader[language]}
          </h3>
          <button 
            onClick={() => setCurrentTab("services")}
            className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 group"
          >
            <span>{DICTIONARY.viewAllBtn[language]}</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              onClick={() => navigateToServiceDetails(service.id)}
              className="bg-white border border-gray-200/80 hover:border-emerald-500 hover:shadow-sm rounded-xl p-4 flex flex-col items-center text-center cursor-pointer select-none transition-all card-hover-effect"
            >
              <div className="p-3.5 bg-emerald-50/80 rounded-full mb-3 text-emerald-800 border border-emerald-50/30 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                <ServiceIcon name={service.id} size={28} />
              </div>
              <h4 className="text-xs font-semibold text-gray-800 leading-tight block">
                {service.name[language]}
              </h4>
              <span className="text-[10px] text-gray-500 mt-1.5 block bg-gray-50 text-gray-600 font-medium tracking-wide px-2 py-0.5 rounded-full">
                {service.category[language].split(" ")[0]}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom green bar details matching the image mockup exactly */}
      <section className="bg-emerald-800 text-white rounded-2xl py-6 px-4 sm:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 border border-emerald-700 shadow-md">
        
        <div className="flex items-start gap-3">
          <div className="p-2.5 bg-emerald-700/80 rounded-xl text-amber-300 shadow-xs border border-emerald-600/30">
            <Shield size={18} />
          </div>
          <div>
            <h5 className="font-bold text-xs text-amber-300">
              {DICTIONARY.advantageEasyAccess[language]}
            </h5>
            <p className="text-[11px] text-emerald-100/90 mt-0.5 leading-relaxed">
              {DICTIONARY.advantageEasyAccessDesc[language]}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="p-2.5 bg-emerald-700/80 rounded-xl text-amber-300 shadow-xs border border-emerald-600/30">
            <Globe2 size={18} />
          </div>
          <div>
            <h5 className="font-bold text-xs text-amber-300">
              {DICTIONARY.advantageMultilingual[language]}
            </h5>
            <p className="text-[11px] text-emerald-100/90 mt-0.5 leading-relaxed">
              {DICTIONARY.advantageMultilingualDesc[language]}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="p-2.5 bg-emerald-700/80 rounded-xl text-amber-300 shadow-xs border border-emerald-600/30">
            <Sparkles size={18} />
          </div>
          <div>
            <h5 className="font-bold text-xs text-amber-300">
              {DICTIONARY.advantageTransparent[language]}
            </h5>
            <p className="text-[11px] text-emerald-100/90 mt-0.5 leading-relaxed">
              {DICTIONARY.advantageTransparentDesc[language]}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="p-2.5 bg-emerald-700/80 rounded-xl text-amber-300 shadow-xs border border-emerald-600/30">
            <ThumbsUp size={18} />
          </div>
          <div>
            <h5 className="font-bold text-xs text-amber-300">
              {DICTIONARY.advantageFeedback[language]}
            </h5>
            <p className="text-[11px] text-emerald-100/90 mt-0.5 leading-relaxed">
              {DICTIONARY.advantageFeedbackDesc[language]}
            </p>
          </div>
        </div>

      </section>

    </div>
  );
}
