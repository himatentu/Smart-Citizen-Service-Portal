import React, { useState } from "react";
import { 
  Compass, ClipboardCheck, ArrowUpFromLine, Send, MapPin, 
  ArrowLeft, CheckCircle2, CircleDot, HelpCircle 
} from "lucide-react";
import { DICTIONARY } from "../data";

interface HowToApplyViewProps {
  language: "en" | "te";
  setCurrentTab: (tab: string) => void;
}

export default function HowToApplyView({ language, setCurrentTab }: HowToApplyViewProps) {
  const [method, setMethod] = useState<"offline" | "online">("offline");

  const offlineSteps = [
    {
      num: 1,
      title: language === "en" ? "Visit Secretariat Desk" : "సచివాలయం సందర్శించండి",
      desc: DICTIONARY.offlineStep1[language],
      icon: <MapPin size={18} />
    },
    {
      num: 2,
      title: language === "en" ? "Receive Application Form" : "దరఖాస్తు ఫారమ్ తీసుకోండి",
      desc: DICTIONARY.offlineStep2[language],
      icon: <Compass size={18} />
    },
    {
      num: 3,
      title: language === "en" ? "Fill & Attach Documents" : "వివరాలు నింపి, పత్రాలు జత చేయండి",
      desc: DICTIONARY.offlineStep3[language],
      icon: <ClipboardCheck size={18} />
    },
    {
      num: 4,
      title: language === "en" ? "Submit & Pay Fee" : "సమర్పించి, ఫీజు చెల్లించండి",
      desc: DICTIONARY.offlineStep4[language],
      icon: <ArrowUpFromLine size={18} />
    },
    {
      num: 5,
      title: language === "en" ? "Receive Receipt & Track" : "ట్రాకింగ్ ఐడీ రసీదు తీసుకోండి",
      desc: DICTIONARY.offlineStep5[language],
      icon: <Send size={18} />
    }
  ];

  const onlineSteps = [
    {
      num: 1,
      title: language === "en" ? "Choose Desired Service" : "సేవను ఎంచుకోండి",
      desc: DICTIONARY.onlineStep1[language],
      icon: <Compass size={18} />
    },
    {
      num: 2,
      title: language === "en" ? "Initiate Entry Form" : "ఫారాన్ని ఓపెన్ చేయండి",
      desc: DICTIONARY.onlineStep2[language],
      icon: <ClipboardCheck size={18} />
    },
    {
      num: 3,
      title: language === "en" ? "Key Details & Scans" : "వివరాలు & పత్రాలు అప్‌లోడ్ చేయండి",
      desc: DICTIONARY.onlineStep3[language],
      icon: <ArrowUpFromLine size={18} />
    },
    {
      num: 4,
      title: language === "en" ? "Pay Securely Online" : "ఆన్‌లైన్ ఫీజు చెల్లించండి",
      desc: DICTIONARY.onlineStep4[language],
      icon: <Send size={18} />
    },
    {
      num: 5,
      title: language === "en" ? "Get Tracking ID in SMS" : "ఎస్ఎంఎస్ ద్వారా ట్రాకింగ్ సంఖ్య",
      desc: DICTIONARY.onlineStep5[language],
      icon: <CheckCircle2 size={18} />
    }
  ];

  const activeSteps = method === "offline" ? offlineSteps : onlineSteps;

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header section */}
      <div className="border-b border-gray-100 pb-5">
        <h2 className="text-2xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
          {DICTIONARY.howToApplyPageTitle[language]}
        </h2>
        <p className="text-sm text-gray-500 mt-1 leading-relaxed">
          {DICTIONARY.howToApplySubtitle[language]}
        </p>
      </div>

      {/* Segmented control tabs */}
      <div className="bg-gray-100/80 p-1.5 rounded-2xl flex max-w-2xl border border-gray-200">
        <button
          onClick={() => setMethod("offline")}
          className={`flex-1 py-3 text-center text-xs font-bold rounded-xl transition-all cursor-pointer ${
            method === "offline"
              ? "bg-white text-emerald-800 shadow-sm"
              : "text-gray-500 hover:text-gray-800"
          }`}
        >
          {DICTIONARY.offlineProcessTab[language]}
        </button>
        <button
          onClick={() => setMethod("online")}
          className={`flex-1 py-3 text-center text-xs font-bold rounded-xl transition-all cursor-pointer ${
            method === "online"
              ? "bg-white text-emerald-800 shadow-sm"
              : "text-gray-500 hover:text-gray-800"
          }`}
        >
          {DICTIONARY.onlineProcessTab[language]}
        </button>
      </div>

      {/* Grid containing visual steps checklist on the left, and nice illustrative layout or guide on the right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: Step connectors layout */}
        <div className="lg:col-span-7 space-y-6">
          <div className="relative pl-8 space-y-8">
            
            {/* Visual connecting line */}
            <div className="absolute left-4.5 top-3 bottom-3 w-0.5 bg-emerald-100"></div>

            {activeSteps.map((step) => (
              <div key={step.num} className="relative flex gap-4 items-start">
                
                {/* Connecting Circle Badge containing step number */}
                <div className="absolute -left-8 flex items-center justify-center w-9 h-9 rounded-full bg-emerald-600 text-white font-extrabold text-xs shadow-xs border-4 border-white transition-all z-10">
                  {step.num}
                </div>

                {/* Card representation for this step */}
                <div className="flex-1 bg-white border border-gray-200 rounded-xl p-5 flex items-start gap-4 hover:border-emerald-300 hover:shadow-3xs transition-all">
                  <div className="p-2.5 bg-emerald-50 text-emerald-700 rounded-lg shrink-0 border border-emerald-100">
                    {step.icon}
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="font-bold text-sm text-gray-900">
                      {step.title}
                    </h4>
                    <p className="text-xs text-gray-500 leading-relaxed font-normal">
                      {step.desc}
                    </p>
                  </div>
                </div>

              </div>
            ))}

          </div>
        </div>

        {/* Right: Beautiful Andhra style illustrative graphics counter & help info */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Custom SVG/CSS Secretariat desk representation matching the mockup illustration */}
          <div className="bg-emerald-50 rounded-2xl border border-emerald-100 overflow-hidden shadow-xs relative">
            
            {/* Building Banner */}
            <div className="bg-emerald-800 text-center py-2.5 text-[10px] text-emerald-100 font-extrabold uppercase tracking-widest border-b border-emerald-900">
              సచివాలయము కౌంటర్ • Counter Assistance
            </div>

            {/* Simulated illustrations block using standard clean tailwind shapes */}
            <div className="h-60 bg-emerald-950/5 relative flex flex-col items-center justify-end p-6 border-b border-emerald-100 overflow-hidden">
              <div className="absolute top-4 left-4 bg-emerald-600/10 px-2 py-0.5 rounded text-[9px] uppercase font-bold text-emerald-800">
                {language === "en" ? "Civic Helpdesk" : "ప్రజా సహాయ కేంద్రం"}
              </div>

              {/* Secretariat sign boards */}
              <div className="absolute top-10 flex flex-col items-center justify-center text-center space-y-1">
                <div className="text-[14px] font-extrabold text-emerald-900 bg-amber-50 px-3 py-1 rounded-md border border-amber-200 shadow-3xs leading-none">
                  గ్రామ సచివాలయము
                </div>
                <div className="text-[9px] font-bold text-teal-800 uppercase tracking-widest">
                  Village Secretariat
                </div>
              </div>

              {/* Graphic counter layout */}
              <div className="w-full flex justify-between items-end gap-2 relative z-10 mt-8 h-28">
                
                {/* Person 1: Applicant on left */}
                <div className="flex flex-col items-center space-y-1.5 transform translate-y-3">
                  {/* Head & face */}
                  <div className="w-8 h-8 rounded-full bg-amber-200 border-2 border-white shadow-2xs relative flex items-center justify-center">
                    <div className="w-4 h-2 bg-emerald-800 rounded-t-lg absolute bottom-0"></div>
                  </div>
                  {/* Body & Shirt */}
                  <div className="w-12 h-14 bg-indigo-600 rounded-t-xl flex items-center justify-center p-1 text-[8px] text-white font-bold leading-none text-center">
                    {language === "en" ? "Citizen" : "పౌరుడు"}
                  </div>
                </div>

                {/* Desk counter barrier */}
                <div className="flex-1 h-14 bg-emerald-700/90 border-t-4 border-amber-500 rounded-t-lg shadow-sm flex items-center justify-center mx-1 relative">
                  <div className="text-[9px] font-extrabold text-white uppercase tracking-wider">
                    {language === "en" ? "Entry Counter" : "సేవల కౌంటర్"}
                  </div>
                  <div className="absolute -top-6 w-14 h-4 bg-sky-200/40 border border-white rounded flex items-center justify-center text-[8px] text-sky-900 font-bold">
                    📝 {language === "en" ? "Submit" : "దాఖలు"}
                  </div>
                </div>

                {/* Person 2: Clerk officer on right */}
                <div className="flex flex-col items-center space-y-1.5 transform translate-y-3">
                  {/* Head & face */}
                  <div className="w-8 h-8 rounded-full bg-amber-200 border-2 border-white shadow-2xs relative flex items-center justify-center">
                    <div className="w-5 h-2 bg-emerald-900 rounded-t-lg absolute bottom-0"></div>
                  </div>
                  {/* Body & Shirt */}
                  <div className="w-12 h-14 bg-emerald-800 rounded-t-xl flex items-center justify-center p-1 text-[8px] text-white font-bold leading-none text-center">
                    {language === "en" ? "Assistant" : "సహాయకుడు"}
                  </div>
                </div>

              </div>

              {/* Ground base line and shadow */}
              <div className="w-full h-3 bg-emerald-900 rounded-b opacity-25"></div>
            </div>

            {/* Explanatory tips note underneath counter visual */}
            <div className="p-4 bg-white/70 space-y-2.5">
              <h5 className="font-extrabold text-xs text-emerald-900">
                {language === "en" ? "Have tracking issues?" : "ట్రాకింగ్ విషయాల్లో సందేహాలు ఉన్నాయా?"}
              </h5>
              <p className="text-[11px] text-gray-600 leading-normal">
                {language === "en" 
                  ? "Every application offline creates a Spandana token. You can enter or track this token on the digital helpdesk section for security clearance checks."
                  : "సచివాలయంలో దరఖాస్తు చేయగానే వచ్చే రసీదు టోకెన్‌ను మా వెబ్‌సైట్ సహాయం విభాగంలో నమోదు చేయడం ద్వారా ఫలితాల స్థితిని ఎప్పటికప్పుడు తెలుసుకోవచ్చు."}
              </p>
              <button
                onClick={() => setCurrentTab("digital")}
                className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] uppercase tracking-wider rounded-lg transition-all cursor-pointer"
              >
                {language === "en" ? "Access Digital Tracking Desk" : "ట్రాకింగ్ డెస్కును ఉపయోగించండి"}
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
