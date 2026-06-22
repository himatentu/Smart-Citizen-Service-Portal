import React, { useState } from "react";
import { 
  Mic, Play, CheckCircle, Search, HelpCircle, Send, User, 
  MessageSquare, Volume2, ShieldAlert, FileClock, CheckCircle2 
} from "lucide-react";
import { DICTIONARY } from "../data";

interface ChatMessage {
  sender: "user" | "bot";
  text: string;
  time: string;
}

interface DigitalHelpViewProps {
  language: "en" | "te";
}

export default function DigitalHelpView({ language }: DigitalHelpViewProps) {
  // Tracking state declarations
  const [appId, setAppId] = useState("");
  const [isTracked, setIsTracked] = useState(false);
  const [trackingLoading, setTrackingLoading] = useState(false);

  // Chatbot state declarations
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: "bot",
      text: language === "en"
        ? "Namaste! Welcome to Spandana Assistance Desk. How can we help you regarding your certificates or applications today?"
        : "నమస్కారం! స్పందన సహాయ కేంద్రానికి స్వాగతం. ఈరోజు పత్రాలు లేదా దరఖాస్తుల విషయంలో మీకు ఏ విధమైన సహాయం కావలసియున్నది?",
      time: "09:30 AM"
    }
  ]);

  // Voice Speech Synth simulation using HTML5 standard API
  const [isSpeaking, setIsSpeaking] = useState(false);

  const speakGuide = (lang: "en" | "te") => {
    if (!("speechSynthesis" in window)) {
      alert("Text-to-speech is not fully supported in this browser frame context.");
      return;
    }

    // Cancel ongoing speech
    window.speechSynthesis.cancel();
    setIsSpeaking(true);

    const speechText = lang === "en"
      ? "Welcome to the Sachivalayam Services Portal. To apply for any certificate, please navigate to the Services tab, select your required service, verify and gather the checklist of needed documents under the Documents tab, then follow the five-step application flow. You can submit your form offline at your nearest secretariat, or apply online directly through our website."
      : "సచివాలయ సేవల పోర్టల్ కు స్వాగతం. ఏదైనా ధృవీకరణ పత్రం కోసం దరఖాస్తు చేసుకోవడానికి, దయచేసి సేవలు ట్యాబ్‌కు వెళ్లి సరిపోయే సేవను ఎంచుకోండి, కావలసిన పత్రాల జాబితాను పత్రాలు ట్యాబ్ క్రింద వెరిఫై చేసుకోండి, ఆపై ఐదు దశల దరఖాస్తు విధానాన్ని అనుసరించండి. మీరు మీ ఫారమ్‌ను ఆఫ్‌లైన్‌లో సమర్పించవచ్చు, లేదా నేరుగా ఆన్‌లైన్ ద్వారా కూడా దరఖాస్తు చేసుకోవచ్చు.";

    const utterance = new SpeechSynthesisUtterance(speechText);
    utterance.lang = lang === "en" ? "en-IN" : "te-IN";
    utterance.rate = 0.95; // Slightly slower for easy comprehension

    utterance.onend = () => {
      setIsSpeaking(false);
    };

    utterance.onerror = () => {
      setIsSpeaking(false);
    };

    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  // Chat queries responses dictionary
  const getBotResponse = (userQuery: string): string => {
    const q = userQuery.toLowerCase();
    if (q.includes("income") || q.includes("ఆదాయం")) {
      return language === "en"
        ? "For an Income Certificate, standard processing is 7-15 working days. The statutory fee is ₹35. You need an Aadhaar card, Ration Card, and a Self-Declared Income Proof."
        : "ఆదాయ ధృవీకరణ పత్రం కొరకు 7 నుండి 15 పని దినాలు పడుతుంది. సచివాలయం అధికారిక ఫీజు ₹35. దీనికి ఆధార్ కార్డ్, బియ్యం కార్డ్ మరియు జీతపు పత్రాలు జతచేయాలి.";
    }
    if (q.includes("caste") || q.includes("కులం") || q.includes("కుల")) {
      return language === "en"
        ? "Caste Certificates generally take 15 to 30 days due to compulsory physical verification. The fee is ₹35. Please submit your Aadhaar, SSC educational memo and parent's old caste proofs."
        : "కుల ధృవీకరణ పత్రం దరఖాస్తుకు కనీసం 15 నుండి 30 రోజులు పడుతుంది. సేవా రుసుము ₹35. దీనికి ముఖ్యంగా మీ ఆధార్ కార్డ్, పదో తరగతి సర్టిఫికేట్ మరియు తండ్రిగారి కుల పత్రాలు కావాలి.";
    }
    if (q.includes("ration") || q.includes("రేషన్") || q.includes("బియ్యం")) {
      return language === "en"
        ? "Ration card splitting, fresh card issue, or family member addition services require 15 to 21 working days for validation checks. Fee is ₹45."
        : "కొత్త రేషన్ కార్డు నమోదు లేదా సభ్యులను చేర్చుకోవడానికి 15 నుండి 21 పని దినాలు పడుతుంది. ప్రాసెసింగ్ ఫీజు ₹45. మీ సచివాలయ వాలంటీర్‌ని కూడా సంప్రదించవచ్చు.";
    }
    if (q.includes("pension") || q.includes("పింఛన్") || q.includes("ఫించన్")) {
      return language === "en"
        ? "Social security pensions (YSR Pension) take 30-45 verification days. There is absolutely NO fee (₹0) for pension services. Our volunteer will help verify at your doorstep directly."
        : "సాంఘిక వితంతువు, వృద్ధాప్య పింఛన్ల విచారణకు బృందం ద్వారా 30 నుండి 45 రోజుల సమయం తీసుకుంటుంది. దీనికి ఎటువంటి ఫీజు చెల్లించాల్సిన అవసరం లేదు (ఉచితం).";
    }
    return language === "en"
      ? "Thank you for asking. For this specific query, we suggest consulting your assigned Village Secretariat Welfare Assistant or nearest Sachivalayam frontdesk directly."
      : "సందేహానికి ధన్యవాదాలు. ఈ విభిన్న ప్రశ్నకు సమాచారం కొరకు మీ సమీప సచివాలయ సమాచార కేంద్రం లేదా గ్రామ కౌన్సిల్ సహాయకుడిని నేరుగా సంప్రదించాల్సిందిగా కోరుతున్నాము.";
  };

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const currentTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const userMsg: ChatMessage = {
      sender: "user",
      text: textToSend,
      time: currentTime
    };

    setMessages((prev) => [...prev, userMsg]);
    setChatInput("");

    // Simulate bot reply delay
    setTimeout(() => {
      const responseText = getBotResponse(textToSend);
      const botMsg: ChatMessage = {
        sender: "bot",
        text: responseText,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      };
      setMessages((prev) => [...prev, botMsg]);
    }, 700);
  };

  const handleTrackingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!appId.trim()) return;

    setTrackingLoading(true);
    // Simulate real database loading lookup safely in 800ms
    setTimeout(() => {
      setTrackingLoading(false);
      setIsTracked(true);
    }, 850);
  };

  return (
    <div className="space-y-12 animate-fade-in">
      
      {/* Title */}
      <div className="border-b border-gray-100 pb-5">
        <h2 className="text-2xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
          {DICTIONARY.digitalSupportTitle[language]}
        </h2>
        <p className="text-sm text-gray-500 mt-1 leading-relaxed">
          {language === "en"
            ? "Access instant status monitoring, direct AI chat support, and auditory voice guidance systems."
            : "తక్షణ దరఖాస్తుల స్థితి, చాట్ సందేహ నివృత్తి మరియు ఆడియో గైడ్ సదుపాయాలను ఇక్కడే పొందండి."}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column (8 units): Application Tracking & Voice Assistance */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Subsection 1: Application Tracking UI ONLY */}
          <div className="bg-white border border-gray-200 rounded-2xl shadow-2xs p-6 space-y-6">
            <div className="flex items-center gap-2 pb-3 border-b border-gray-50">
              <FileClock className="text-emerald-700 shrink-0" size={22} />
              <h3 className="text-md font-bold text-gray-800">
                {DICTIONARY.trackAppSectionTitle[language]}
              </h3>
            </div>

            <form onSubmit={handleTrackingSubmit} className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={appId}
                  onChange={(e) => setAppId(e.target.value)}
                  placeholder={DICTIONARY.trackPlaceholderText[language]}
                  className="w-full text-xs font-semibold bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white text-gray-800"
                  maxLength={15}
                />
                {appId && (
                  <button 
                    type="button" 
                    onClick={() => { setAppId(""); setIsTracked(false); }}
                    className="absolute right-3 top-3.5 text-xs text-gray-400 hover:text-gray-600 uppercase font-black cursor-pointer"
                  >
                    ×
                  </button>
                )}
              </div>
              <button
                type="submit"
                disabled={trackingLoading || !appId.trim()}
                className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-300 text-white font-bold py-3.5 px-6 rounded-xl text-xs tracking-wider uppercase transition-colors shrink-0 shadow-sm cursor-pointer"
              >
                {trackingLoading ? "..." : DICTIONARY.trackBtnText[language]}
              </button>
            </form>

            {/* Simulated Live Tracking Status step flow, appearing only when isTracked is true */}
            {isTracked && (
              <div className="p-5 bg-emerald-50/50 border border-emerald-100/70 rounded-2xl space-y-6 animate-fade-in">
                
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 bg-emerald-100/40 p-3 rounded-lg border border-emerald-200/40">
                  <div className="text-[11px] font-bold text-emerald-900 block">
                    {language === "en" ? "App Reference: " : "రిఫరెన్స్ సంఖ్య: "}
                    <span className="font-mono text-emerald-800">{appId.toUpperCase()}</span>
                  </div>
                  <span className="text-[10px] bg-emerald-600 text-white px-2 py-0.5 rounded-full font-bold uppercase tracking-wider self-start sm:self-auto">
                    {language === "en" ? "Verification In-Progress" : "పరిశీలనలో ఉంది"}
                  </span>
                </div>

                <div className="relative pl-6 space-y-6">
                  
                  {/* Vertical Progress connectors */}
                  <div className="absolute left-2.5 top-2.5 bottom-2 w-0.5 bg-emerald-250"></div>

                  {/* Step 1 */}
                  <div className="relative flex gap-3">
                    <CheckCircle2 size={20} className="absolute -left-6.5 text-emerald-600 bg-white rounded-full z-10" />
                    <div>
                      <h4 className="text-xs font-bold text-gray-800">
                        {language === "en" ? "Application Submitted" : "దరఖాస్తు సమర్పించబడింది"}
                      </h4>
                      <p className="text-[10px] text-gray-500 mt-0.5">
                        {language === "en" ? "Acknowledged at Guntur Ward Counter No. 3 - June 5, 2026" : "గుంటూరు సచివాలయ కౌంటర్లో సమర్పించారు - జూన్ 5, 2026"}
                      </p>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="relative flex gap-3">
                    <CheckCircle2 size={20} className="absolute -left-6.5 text-emerald-600 bg-white rounded-full z-10" />
                    <div>
                      <h4 className="text-xs font-bold text-gray-800">
                        {language === "en" ? "Document Cleared (Step-1)" : "పత్రాల వెరిఫికేషన్ పూర్తయింది (దశ-1)"}
                      </h4>
                      <p className="text-[10px] text-gray-500 mt-0.5">
                        {language === "en" ? "Scanned Aadhaar and Ration status matched UID database - June 6, 2026" : "ఆధార్ మరియు బియ్యం కార్డుల సమన్వయ ధృవీకరణ పూర్తయింది - జూన్ 6, 2026"}
                      </p>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="relative flex gap-3">
                    <Volume2 size={20} className="absolute -left-6.5 text-emerald-600 bg-white rounded-full p-0.5 border border-emerald-600 z-10 animate-pulse" />
                    <div>
                      <h4 className="text-xs font-bold text-emerald-800">
                        {language === "en" ? "Pending Field Officer Verification (Active)" : "వాలంటీర్ క్షేత్ర పరిశీలనలో ఉంది (పని జరుగుతోంది)"}
                      </h4>
                      <p className="text-[10px] text-gray-500 mt-0.5 leading-relaxed">
                        {language === "en" 
                          ? "Assigned to Ward Volunteer Prasad Rao. Scheduled doorstep income assessment mapping."
                          : "వార్డు వాలంటీర్ ప్రసాదరావు గారికి కేటాయించబడింది. వాలంటీర్ మీ ఇంటి వద్దకు రానున్నారు."}
                      </p>
                    </div>
                  </div>

                  {/* Step 4 */}
                  <div className="relative flex gap-3 opacity-40">
                    <div className="w-4 h-4 rounded-full bg-gray-200 border-2 border-white absolute -left-5 z-10"></div>
                    <div>
                      <h4 className="text-xs font-bold text-gray-600">
                        {language === "en" ? "Certificate Dispatched & Seal Issued" : "సర్టిఫికేట్ మంజూరు & సీల్ జారీ"}
                      </h4>
                      <p className="text-[10px] text-gray-400 mt-0.5">
                        {language === "en" ? "Final digital copy dispatch with government seal signature" : "సంతకంతో కూడిన అసలు సర్టిఫికేట్ మొబైల్‌కు అందుతుంది"}
                      </p>
                    </div>
                  </div>

                </div>

              </div>
            )}

          </div>

          {/* Subsection 2: Voice Audio Guidance Simulator */}
          <div className="bg-white border border-gray-200 rounded-2xl shadow-2xs p-6 space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-gray-50">
              <Volume2 className="text-emerald-700 shrink-0" size={22} />
              <h3 className="text-md font-bold text-gray-800">
                {DICTIONARY.voiceAssistanceTitle[language]}
              </h3>
            </div>

            <p className="text-xs text-gray-500 leading-relaxed font-normal">
              {DICTIONARY.voiceAssistanceDesc[language]}
            </p>

            <div className="bg-emerald-50/50 border border-emerald-100 rounded-xl p-4 flex flex-col sm:flex-row gap-3 items-center justify-between">
              <div className="flex items-center gap-2.5 text-emerald-950">
                <Mic size={18} className="text-emerald-700 shrink-0" />
                <span className="text-xs font-bold">
                  {isSpeaking 
                    ? (language === "en" ? "🔊 Now playing speech guide..." : "🔊 గైడ్ సమాచారం ప్లే అవుతోంది...") 
                    : (language === "en" ? "Auditory Guide ready to read" : "ఆడియో పద్ధతి వినడానికి సిద్ధం")}
                </span>
              </div>
              
              <div className="flex gap-2">
                {isSpeaking ? (
                  <button
                    onClick={stopSpeaking}
                    className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-lg cursor-pointer transition-colors"
                  >
                    {language === "en" ? "Stop ⏹" : "ఆపండి ⏹"}
                  </button>
                ) : (
                  <>
                    <button
                      onClick={() => speakGuide("en")}
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg cursor-pointer transition-colors"
                    >
                      {DICTIONARY.voicePlayEn[language]}
                    </button>
                    <button
                      onClick={() => speakGuide("te")}
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg cursor-pointer transition-colors"
                    >
                      {DICTIONARY.voicePlayTe[language]}
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>

        </div>

        {/* Right Column (5 units): Help Desk / Interactive Chat Widget simulation */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="bg-white border border-gray-200 rounded-2xl shadow-xs overflow-hidden flex flex-col h-[520px]">
            
            {/* Chat header area */}
            <div className="gov-gradient text-white p-4 flex items-center gap-3 border-b border-emerald-850">
              <div className="p-2 bg-white/10 rounded-full text-white backdrop-blur-3xs relative">
                <MessageSquare size={18} />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-emerald-600"></span>
              </div>
              <div>
                <h4 className="font-bold text-xs">
                  {DICTIONARY.liveChatHeader[language]}
                </h4>
                <span className="text-[10px] text-emerald-250 font-normal">
                  {language === "en" ? "Spandana Assistant (Online)" : "స్పందన సహాయకురాలు (ఆన్‌లైన్)"}
                </span>
              </div>
            </div>

            {/* Interactive conversation area */}
            <div className="p-4 flex-1 overflow-y-auto space-y-4 bg-gray-50/50">
              {messages.map((msg, index) => {
                const isBot = msg.sender === "bot";
                return (
                  <div key={index} className={`flex ${isBot ? "justify-start" : "justify-end"} items-end gap-2`}>
                    
                    {isBot && (
                      <div className="p-1 bg-emerald-150 rounded-full text-emerald-800 shrink-0 border border-emerald-200">
                        <MessageSquare size={12} />
                      </div>
                    )}

                    <div className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 shadow-3xs text-xs font-semibold leading-normal ${
                      isBot 
                        ? "bg-white text-gray-800 rounded-bl-none border border-gray-200" 
                        : "bg-emerald-600 text-white rounded-br-none"
                    }`}>
                      <p>{msg.text}</p>
                      <span className={`text-[8px] mt-1 block text-right font-normal ${isBot ? "text-gray-400" : "text-emerald-200"}`}>
                        {msg.time}
                      </span>
                    </div>

                  </div>
                );
              })}
            </div>

            {/* Quick click suggestions buttons */}
            <div className="px-3 py-2 bg-white border-t border-gray-100 flex gap-1.5 overflow-x-auto whitespace-nowrap">
              <button 
                onClick={() => handleSendMessage(language === "en" ? "Income Certificate fees" : "ఆదాయ పత్రం ఫీజు")}
                className="px-2.5 py-1.5 text-[10px] font-bold bg-gray-50 hover:bg-emerald-50 text-gray-600 hover:text-emerald-800 rounded-lg border border-gray-200 cursor-pointer"
              >
                📝 {language === "en" ? "Income cert info" : "ఆదాయ పత్రం వివరాలు"}
              </button>
              <button 
                onClick={() => handleSendMessage(language === "en" ? "Caste Certificate duration" : "కుల ధృవీకరణ పత్రం సమయం")}
                className="px-2.5 py-1.5 text-[10px] font-bold bg-gray-50 hover:bg-emerald-50 text-gray-600 hover:text-emerald-800 rounded-lg border border-gray-200 cursor-pointer"
              >
                👥 {language === "en" ? "Caste cert duration" : "కుల ధృవీకరణ పత్రం పట్టే సమయం"}
              </button>
              <button 
                onClick={() => handleSendMessage(language === "en" ? "Ration Rice card apply" : "రేషన్ కార్డ్ దరఖాస్తు")}
                className="px-2.5 py-1.5 text-[10px] font-bold bg-gray-50 hover:bg-emerald-50 text-gray-600 hover:text-emerald-800 rounded-lg border border-gray-200 cursor-pointer"
              >
                🌾 {language === "en" ? "Ration Rice card" : "రేషన్ బియ్యం కార్డు"}
              </button>
              <button 
                onClick={() => handleSendMessage(language === "en" ? "YSR Pension apply info" : "పింఛను దరఖాస్తు")}
                className="px-2.5 py-1.5 text-[10px] font-bold bg-gray-50 hover:bg-emerald-50 text-gray-600 hover:text-emerald-800 rounded-lg border border-gray-200 cursor-pointer"
              >
                🪙 {language === "en" ? "YSR Pension" : "పింఛను సాయం"}
              </button>
            </div>

            {/* Chat text input and send trigger bar */}
            <div className="p-3 bg-white border-t border-gray-150 flex items-center gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") handleSendMessage(chatInput); }}
                placeholder={language === "en" ? "Type assistance query here..." : "మీ ప్రశ్నను ఇక్కడ అడగండి..."}
                className="w-full text-xs font-semibold focus:outline-none placeholder-gray-400 text-gray-700 bg-gray-50 border border-gray-150 rounded-xl px-3.5 py-2.5"
              />
              <button
                onClick={() => handleSendMessage(chatInput)}
                disabled={!chatInput.trim()}
                className="p-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-200 text-white rounded-xl transition-colors shrink-0 cursor-pointer"
              >
                <Send size={15} />
              </button>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
