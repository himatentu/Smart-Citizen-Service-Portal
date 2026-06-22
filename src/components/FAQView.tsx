import React, { useState } from "react";
import { HelpCircle, ChevronDown, ChevronUp, MessageSquare, PhoneCall } from "lucide-react";
import { FAQS, DICTIONARY } from "../data";

interface FAQViewProps {
  language: "en" | "te";
  setCurrentTab: (tab: string) => void;
}

export default function FAQView({ language, setCurrentTab }: FAQViewProps) {
  // Expanded card state. Set first card open by default for visual ease.
  const [expandedId, setExpandedId] = useState<string | null>("faq-1");

  const toggleAccordion = (id: string) => {
    if (expandedId === id) {
      setExpandedId(null);
    } else {
      setExpandedId(id);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Title */}
      <div className="border-b border-gray-100 pb-5">
        <h2 className="text-2xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
          {DICTIONARY.faqPageTitle[language]}
        </h2>
        <p className="text-sm text-gray-500 mt-1 leading-relaxed">
          {language === "en"
            ? "Expand any card card to read direct solutions regarding fees, registration time, and rejection remedies."
            : "ఫీజులు, ప్రాసెసింగ్ కాలవ్యవధి మరియు దరఖాస్తు తిరస్కరణ పరిష్కారాల గురించి సమాధానాల కోసం కింది కార్డుని నొక్కండి."}
        </p>
      </div>

      {/* Accordion List Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Accordions Column (2 blocks width) */}
        <div className="lg:col-span-2 space-y-4">
          {FAQS.map((faq) => {
            const isOpen = expandedId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-3xs transition-all"
              >
                {/* Clickable Header bar */}
                <button
                  onClick={() => toggleAccordion(faq.id)}
                  className="w-full text-left p-5 flex justify-between items-center gap-4 hover:bg-emerald-50/20 active:bg-emerald-50/40 transition-colors cursor-pointer select-none"
                >
                  <div className="flex gap-3 items-start">
                    <span className="p-1.5 bg-emerald-50 text-emerald-850 rounded-lg border border-emerald-100 shrink-0 mt-0.5">
                      <HelpCircle size={16} />
                    </span>
                    <h3 className="font-bold text-xs sm:text-sm text-gray-900 leading-snug">
                      {faq.question[language]}
                    </h3>
                  </div>
                  <span className="text-emerald-700 shrink-0">
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </span>
                </button>

                {/* Animated Expandable Description section */}
                {isOpen && (
                  <div className="p-5 bg-gray-50/55 border-t border-gray-100 animate-slide-down">
                    <p className="text-xs text-gray-600 leading-relaxed font-semibold">
                      {faq.answer[language]}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Informative Side Card Column (1 block width) */}
        <div className="space-y-6">
          <div className="bg-emerald-800 text-white rounded-2xl p-6 border border-emerald-700 shadow-sm space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300">
              {language === "en" ? "Still have questions?" : "ఇంకా సందేహాలు ఉన్నాయా?"}
            </h4>
            <p className="text-xs text-emerald-100 leading-relaxed font-semibold">
              {language === "en" 
                ? "Our conversational Spandana Digital desk is online round-the-clock to guide you through specific documents."
                : "నిమిషాల్లో క్లిష్టమైన పత్రాల సమాచారాన్ని క్లియర్ చేయడానికి మా స్పందన డిజిటల్ సహాయ కేంద్రం సిద్ధంగా ఉంది."}
            </p>
            <button
              onClick={() => setCurrentTab("digital")}
              className="w-full py-3 bg-white hover:bg-emerald-50 text-emerald-800 font-bold text-xs rounded-xl transition-all shadow-sm flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <MessageSquare size={14} />
              <span>{language === "en" ? "Chat with Support Clerk" : "సహాయకురాలితో చాట్ చేయండి"}</span>
            </button>
          </div>

          <div className="bg-gray-50 border border-gray-200/70 rounded-2xl p-6 text-xs space-y-3">
            <h5 className="font-bold text-gray-750">
              {language === "en" ? "Spandana Call Center" : "స్పందన కాల్ సెంటర్"}
            </h5>
            <div className="flex items-center gap-2 text-emerald-800 font-bold font-mono">
              <PhoneCall size={14} className="shrink-0" />
              <span>1902</span>
            </div>
            <p className="text-gray-500 leading-normal text-[11px]">
              {language === "en"
                ? "Direct toll-free grievance telephone line powered by Andhra Pradesh Local Self Governments."
                : "ఆంధ్రప్రదేశ్ ప్రభుత్వాల ద్వారా నడపబడుతున్న అత్యవసర టోల్-ఫ్రీ నెంబర్."}
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
