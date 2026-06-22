import React from "react";
import { 
  CreditCard, FileText, Home, DollarSign, User, Baby, GraduationCap, 
  ArrowLeft, ArrowRight, ShieldAlert, CheckSquare, Sparkles 
} from "lucide-react";
import { SERVICES, DOCUMENTS, DICTIONARY } from "../data";

interface DocumentsViewProps {
  language: "en" | "te";
  selectedServiceId: string;
  setCurrentTab: (tab: string) => void;
}

// Convert Lucide identifier to dynamic icon component safely
function DocumentIcon({ name, size = 22 }: { name: string; size?: number }) {
  switch (name) {
    case "CreditCard":
      return <CreditCard size={size} className="text-emerald-700" />;
    case "FileText":
      return <FileText size={size} className="text-emerald-700" />;
    case "Home":
      return <Home size={size} className="text-emerald-700" />;
    case "DollarSign":
      return <DollarSign size={size} className="text-emerald-700" />;
    case "GraduationCap":
      return <GraduationCap size={size} className="text-emerald-700" />;
    case "Baby":
      return <Baby size={size} className="text-emerald-700" />;
    case "User":
      return <User size={size} className="text-emerald-700" />;
    default:
      return <FileText size={size} className="text-emerald-700" />;
  }
}

export default function DocumentsView({
  language,
  selectedServiceId,
  setCurrentTab,
}: DocumentsViewProps) {
  // Safe lookup for active service
  const activeId = selectedServiceId || "income-cert";
  const service = SERVICES.find((s) => s.id === activeId) || SERVICES[0];

  // Specific documents for the selected service
  const matchedDocs = DOCUMENTS.filter((doc) => service.requiredDocuments.includes(doc.id));

  const handleBack = () => {
    setCurrentTab("service-details");
  };

  const handleHowToApply = () => {
    setCurrentTab("apply");
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Page Title Panel */}
      <div className="border-b border-gray-100 pb-5">
        <h2 className="text-2xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
          {DICTIONARY.requiredDocsTitle[language]}
        </h2>
        <p className="text-sm text-gray-500 mt-1 leading-relaxed">
          {DICTIONARY.requiredDocsSubtitle[language]}
        </p>
      </div>

      {/* Target service indicator box */}
      <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider block">
            {language === "en" ? "Currently showing checklist for:" : "ప్రస్తుతం దీనికి సంబంధించిన పత్రాలు చూపుతోంది:"}
          </span>
          <span className="text-sm font-bold text-emerald-950 mt-1 block">
            {service.name[language]} ({service.category[language]})
          </span>
        </div>
        <button
          onClick={() => setCurrentTab("services")}
          className="text-xs font-bold text-emerald-700 hover:text-emerald-800 underline block cursor-pointer"
        >
          {language === "en" ? "Change Service" : "వేరే సేవను ఎంచుకోండి"}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Column Checklist Grid */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-xs font-extrabold uppercase tracking-widest text-gray-400">
            {language === "en" ? "Required Physical & Scanned Documents" : "కావలసిన దరఖాస్తు పత్రాల జాబితా"}
          </h3>
          
          <div className="space-y-3">
            {matchedDocs.map((doc) => (
              <div 
                key={doc.id}
                className="bg-white border border-gray-200/80 rounded-xl p-4 flex items-start gap-4 hover:border-emerald-500 hover:shadow-2xs transition-all"
              >
                {/* Visual Checkmark indicator */}
                <div className="mt-1.5 shrink-0 text-emerald-600 font-bold bg-emerald-50 p-1 rounded-md border border-emerald-100">
                  <CheckSquare size={16} />
                </div>
                
                {/* Doc logo */}
                <div className="p-3 bg-emerald-50/50 rounded-xl text-emerald-700 mt-0.5 shrink-0 border border-emerald-50">
                  <DocumentIcon name={doc.icon} />
                </div>

                <div className="space-y-1">
                  <h4 className="font-bold text-sm text-gray-800">
                    {doc.name[language]}
                  </h4>
                  <p className="text-xs text-sidebar-foreground/75 text-gray-500 leading-normal font-normal">
                    {doc.description[language]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right 1 Column Warning and tips */}
        <div className="space-y-6">
          
          <div className="bg-amber-50 border border-amber-200/80 rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2.5 text-amber-800">
              <ShieldAlert size={20} className="shrink-0 mt-0.5 text-amber-600" />
              <h4 className="font-extrabold text-xs tracking-wider uppercase">
                {DICTIONARY.importantNoteTitle[language]}
              </h4>
            </div>
            
            <p className="text-xs text-amber-900 leading-relaxed font-medium">
              {DICTIONARY.importantNoteDesc[language]}
            </p>

            <div className="p-3 bg-white/60 rounded-xl border border-amber-100 space-y-2">
              <div className="text-[11px] font-bold text-amber-900 flex items-center gap-1">
                <Sparkles size={12} className="text-amber-500" />
                <span>{language === "en" ? "Upload Tip" : "అప్‌లోడ్ సలహా"}</span>
              </div>
              <p className="text-[10px] text-amber-800 leading-normal font-medium">
                {language === "en" 
                  ? "When scanning using mobile camera, capture documents against flat dark backgrounds under strong direct light. Blurry documents lead to swift verification errors."
                  : "మొబైల్ కెమెరాతో ఫోటో తీసేటప్పుడు సమాంతర నేలపై ఉంచి, మంచి వెలుతురులో తీయండి. బ్లర్‌గా ఉంటే తిరస్కరించవచ్చు."}
              </p>
            </div>
          </div>

          {/* Master Checklist Quick library toggle display */}
          <div className="bg-white border border-gray-100 rounded-2xl p-5 space-y-3 shadow-3xs">
            <h4 className="text-xs font-bold text-gray-700">
              {language === "en" ? "Standard Citizen ID Vault" : "సాధారణ పౌర ధృవీకరణ లోగుట్టు"}
            </h4>
            <span className="text-[10px] text-gray-400 leading-relaxed block">
              {language === "en" 
                ? "Maintain copies of these documents in your home vault for rapid village volunteer registration."
                : "వాలంటీర్ రిజిస్ట్రేషన్ కోసం ఈ పత్రాలను సిద్ధంగా ఉంచుకోండి."}
            </span>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {DOCUMENTS.map((doc) => (
                <span key={doc.id} className="text-[9px] font-bold bg-gray-50 text-gray-600 border border-gray-100 px-2 py-0.5 rounded-md">
                  {doc.name[language].split(" (")[0]}
                </span>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Bottom control row */}
      <div className="pt-6 border-t border-gray-150 flex items-center justify-between">
        <button
          onClick={handleBack}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-600 hover:text-emerald-700 bg-white border border-gray-200 px-4 py-2.5 rounded-lg transition-all cursor-pointer"
        >
          <ArrowLeft size={14} />
          <span>{language === "en" ? "Back to Service Info" : "సేవా సమాచారానికి వెళ్ళండి"}</span>
        </button>
        
        <button
          onClick={handleHowToApply}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 rounded-lg shadow-sm transition-all cursor-pointer"
        >
          <span>{DICTIONARY.howToApplyBtn[language]}</span>
          <ArrowRight size={14} />
        </button>
      </div>

    </div>
  );
}
