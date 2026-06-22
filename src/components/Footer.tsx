import React from "react";
import { Landmark, Mail, PhoneCall, HelpCircle, MapPin } from "lucide-react";
import { DICTIONARY } from "../data";

interface FooterProps {
  language: "en" | "te";
  setCurrentTab: (tab: string) => void;
}

export default function Footer({ language, setCurrentTab }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-emerald-950 text-white pt-12 pb-6 border-t-4 border-amber-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-emerald-800">
          
          {/* Logo & Info column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-emerald-800 rounded-lg text-emerald-300">
                <Landmark size={22} />
              </div>
              <div>
                <h3 className="font-bold text-base leading-tight">
                  {DICTIONARY.portalName[language]}
                </h3>
                <span className="text-xs text-emerald-400 font-medium">
                  {DICTIONARY.logoSubtitle[language]}
                </span>
              </div>
            </div>
            <p className="text-xs text-emerald-200 leading-relaxed max-w-sm">
              {language === "en"
                ? "Bringing transparent, streamlined citizen services directly to semi-urban and rural doorsteps under localized single-window administration."
                : "గ్రామీణ మరియు సెమీ-అర్బన్ ప్రజల అవసరాల కొరకు ప్రభుత్వ సేవలను అత్యంత సులభంగా మరియు పారదర్శకంగా చేరువ చేయడమే మా సచివాలయాల ముఖ్య ఉద్దేశ్యం."}
            </p>
          </div>

          {/* Quick links columns */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold tracking-wider uppercase text-amber-400">
              {language === "en" ? "Navigation Links" : "నావిగేషన్ లింకులు"}
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs text-emerald-200">
              <button onClick={() => setCurrentTab("home")} className="text-left hover:text-white transition-colors">
                {DICTIONARY.navHome[language]}
              </button>
              <button onClick={() => setCurrentTab("services")} className="text-left hover:text-white transition-colors">
                {DICTIONARY.navServices[language]}
              </button>
              <button onClick={() => setCurrentTab("documents")} className="text-left hover:text-white transition-colors">
                {DICTIONARY.requiredDocsTitle[language]}
              </button>
              <button onClick={() => setCurrentTab("apply")} className="text-left hover:text-white transition-colors">
                {DICTIONARY.howToApplyBtn[language]}
              </button>
              <button onClick={() => setCurrentTab("digital")} className="text-left hover:text-white transition-colors">
                {DICTIONARY.digitalSupportTitle[language]}
              </button>
              <button onClick={() => setCurrentTab("faq")} className="text-left hover:text-white transition-colors">
                {DICTIONARY.navFAQs[language]}
              </button>
              <button onClick={() => setCurrentTab("feedback")} className="text-left hover:text-white transition-colors">
                {DICTIONARY.navFeedback[language]}
              </button>
              <button onClick={() => setCurrentTab("contact")} className="text-left hover:text-white transition-colors">
                {DICTIONARY.navContact[language]}
              </button>
            </div>
          </div>

          {/* Sachivalayam Contact Info */}
          <div className="space-y-3 text-xs">
            <h4 className="text-sm font-semibold tracking-wider uppercase text-amber-400">
              {language === "en" ? "Support Helplines" : "సహాయక కేంద్ర గుర్తింపు"}
            </h4>
            <div className="space-y-2 text-emerald-200">
              <div className="flex items-start gap-2">
                <MapPin size={14} className="text-amber-500 mt-1 shrink-0" />
                <span>{DICTIONARY.officeAddressVal[language]}</span>
              </div>
              <div className="flex items-center gap-2">
                <PhoneCall size={14} className="text-amber-500 shrink-0" />
                <span>{language === "en" ? "Toll-Free Spandana Helpline: 1902" : "టోల్-ఫ్రీ స్పందన హెల్ప్‌లైన్: 1902"}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-amber-500 shrink-0" />
                <span>support-sachivalayam@ap.gov.in</span>
              </div>
            </div>
          </div>

        </div>

        {/* Legal Disclaimer / Informational purpose label */}
        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-emerald-300">
          <div>
            &copy; {currentYear} {language === "en" ? "Smart Citizen Service Portal (Sachivalayam Services)." : "స్మార్ట్ సిటిజన్ సర్వీస్ పోర్టల్ (సచివాలయ సేవలు)."}
          </div>
          <div className="text-center sm:text-right text-emerald-400 max-w-md">
            {language === "en" 
              ? "Disclaimer: This is an architectural simulation representation portal designed for digital access testing. Use genuine AP Seva Portal for active filings."
              : "గమనిక: ఇది కేవలం అవగాహన మరియు సౌలభ్యం పరీక్ష కొరకు సృష్టించబడిన నమూనా వెబ్‌సైట్. అసలైన దరఖాస్తుల కొరకు అధికారిక ఏపీ సేవా పోర్టల్‌ను ఉపయోగించండి."}
          </div>
        </div>
      </div>
    </footer>
  );
}
