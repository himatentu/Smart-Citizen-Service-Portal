import React from "react";
import { ArrowLeft, Clock, Award, CheckCircle, ArrowRight, ShieldAlert, CreditCard } from "lucide-react";
import { SERVICES, DICTIONARY } from "../data";
import { ServiceIcon } from "./HomeView";

interface ServiceDetailsViewProps {
  language: "en" | "te";
  selectedServiceId: string;
  setSelectedServiceId: (id: string) => void;
  setCurrentTab: (tab: string) => void;
}

export default function ServiceDetailsView({
  language,
  selectedServiceId,
  setSelectedServiceId,
  setCurrentTab,
}: ServiceDetailsViewProps) {
  // Safe fallback if selectedServiceId is empty
  const activeId = selectedServiceId || "income-cert";
  const service = SERVICES.find((s) => s.id === activeId) || SERVICES[0];

  const handleBack = () => {
    setCurrentTab("services");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDocumentsCheck = () => {
    setCurrentTab("documents");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleApplyCheck = () => {
    setCurrentTab("apply");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Back to services navigation button */}
      <div>
        <button
          onClick={handleBack}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100/80 px-3.5 py-2.5 rounded-lg border border-emerald-100 transition-all cursor-pointer"
        >
          <ArrowLeft size={14} />
          <span>{DICTIONARY.backToServicesBtn[language]}</span>
        </button>
      </div>

      {/* Primary Service Detail Card Layout */}
      <div className="bg-white border border-gray-200 rounded-2xl shadow-xs overflow-hidden">
        
        {/* Banner header inside card with deep green tone */}
        <div className="gov-gradient text-white p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3.5 bg-white/10 rounded-full text-white backdrop-blur-xs border border-white/20">
              <ServiceIcon name={service.id} size={30} className="text-white" />
            </div>
            <div>
              <span className="text-[10px] sm:text-xs font-bold tracking-wider text-amber-300 uppercase block mb-1">
                {service.category[language]}
              </span>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
                {service.name[language]}
              </h2>
            </div>
          </div>
          <div className="bg-emerald-900/50 border border-emerald-700/50 px-3 py-1.5 rounded-lg text-emerald-200 text-xs font-semibold">
            {language === "en" ? "Service ID: " : "సేవా సంఖ్య: "} 
            <span className="font-mono text-amber-300 uppercase">{service.id}</span>
          </div>
        </div>

        {/* Inner Card details split into grids */}
        <div className="p-6 sm:p-8 space-y-8">
          
          {/* Main Description */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-gray-400">
              {language === "en" ? "About Service" : "సేవ గురించిన సమాచారం"}
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed font-normal">
              {service.description[language]}
            </p>
          </div>

          {/* Quick Stats Grid highlighting Time, Fee, Eligibility */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            
            <div className="bg-gray-50 border border-gray-200/60 rounded-xl p-4 flex items-start gap-3">
              <div className="p-2 bg-emerald-100 rounded-lg text-emerald-800 mt-0.5">
                <Clock size={16} />
              </div>
              <div>
                <dt className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">
                  {DICTIONARY.timeRequiredLabel[language]}
                </dt>
                <dd className="text-xs font-bold text-gray-800 mt-1">
                  {service.timeRequired[language]}
                </dd>
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-200/60 rounded-xl p-4 flex items-start gap-3">
              <div className="p-2 bg-emerald-100 rounded-lg text-emerald-800 mt-0.5">
                <CreditCard size={16} />
              </div>
              <div>
                <dt className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">
                  {DICTIONARY.feeLabel[language]}
                </dt>
                <dd className="text-xs font-bold text-gray-800 mt-1 font-mono">
                  {service.fee[language]}
                </dd>
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-200/60 rounded-xl p-4 flex items-start gap-3">
              <div className="p-2 bg-emerald-100 rounded-lg text-emerald-800 mt-0.5">
                <CheckCircle size={16} />
              </div>
              <div>
                <dt className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">
                  {DICTIONARY.eligibilityHeader[language]}
                </dt>
                <dd className="text-xs font-bold text-emerald-800 mt-1">
                  {language === "en" ? "Standard Criteria Met" : "నిర్ణీత ప్రమాణాల పరిధి"}
                </dd>
              </div>
            </div>

          </div>

          {/* Detailed Eligibility criteria list */}
          <div className="space-y-3 pt-2">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-gray-400">
              {DICTIONARY.eligibilityHeader[language]}
            </h4>
            <ul className="space-y-3.5">
              {service.eligibility.map((el, index) => (
                <li key={index} className="flex gap-2.5 items-start">
                  <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-100 mt-0.5">
                    <CheckCircle size={12} className="stroke-[2.5]" />
                  </div>
                  <span className="text-xs text-gray-600 leading-normal font-medium">
                    {el[language]}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Guidelines warning box in Telugu/English */}
          <div className="bg-amber-50/80 border border-amber-100 rounded-xl p-4 flex gap-3">
            <ShieldAlert className="text-amber-600 shrink-0 mt-0.5" size={18} />
            <div>
              <h5 className="text-xs font-bold text-amber-900">
                {DICTIONARY.importantNoteTitle[language]}
              </h5>
              <p className="text-[11px] text-amber-800 mt-1 leading-relaxed">
                {DICTIONARY.importantNoteDesc[language]}
              </p>
            </div>
          </div>

          {/* Bottom Call to Action Buttons to direct pages according to user steps */}
          <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleDocumentsCheck}
              className="flex-1 py-3.5 px-6 bg-white border border-emerald-600 hover:bg-emerald-50 text-emerald-800 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors shadow-2xs cursor-pointer"
            >
              <Award size={14} />
              <span>{DICTIONARY.requiredDocsBtn[language]}</span>
            </button>
            <button
              onClick={handleApplyCheck}
              className="flex-1 py-3.5 px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-md hover:shadow-lg active:scale-98 cursor-pointer"
            >
              <span>{DICTIONARY.howToApplyBtn[language]}</span>
              <ArrowRight size={14} className="stroke-[2.5]" />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
