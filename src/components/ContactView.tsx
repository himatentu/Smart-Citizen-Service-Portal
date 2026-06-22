import React, { useState } from "react";
import { 
  MapPin, PhoneCall, Mail, Clock, Star, Landmark, Send, 
  CheckCircle, MessageSquare, ShieldCheck, HeartHandshake 
} from "lucide-react";
import { SERVICES, DICTIONARY } from "../data";

interface ContactViewProps {
  language: "en" | "te";
  selectedServiceId: string;
}

export default function ContactView({ language, selectedServiceId }: ContactViewProps) {
  // Feedback form state declarations
  const [serviceRate, setServiceRate] = useState(selectedServiceId || "income-cert");
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [comments, setComments] = useState("");
  const [citizenName, setCitizenName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Office Contact Form state
  const [supportName, setSupportName] = useState("");
  const [supportPhone, setSupportPhone] = useState("");
  const [supportText, setSupportText] = useState("");
  const [supportSubmitted, setSupportSubmitted] = useState(false);

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comments.trim()) return;
    setSubmitted(true);
  };

  const handleSupportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!supportText.trim()) return;
    setSupportSubmitted(true);
  };

  const resetFeedbackForm = () => {
    setComments("");
    setCitizenName("");
    setRating(5);
    setSubmitted(false);
  };

  const resetSupportForm = () => {
    setSupportText("");
    setSupportName("");
    setSupportPhone("");
    setSupportSubmitted(false);
  };

  return (
    <div className="space-y-12 animate-fade-in">
      
      {/* Page header */}
      <div className="border-b border-gray-100 pb-5">
        <h2 className="text-2xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
          {DICTIONARY.contactPageTitle[language]}
        </h2>
        <p className="text-sm text-gray-500 mt-1 leading-relaxed">
          {language === "en"
            ? "Reach nearest sachivalayam desk officers, send instant grievance tickets, or submit service quality satisfaction surveys."
            : "సమీప సచివాలయ అధికారులను సంప్రదించండి, సమస్యల పత్రాలు పంపండి లేదా సేవల నాణ్యతపై మీ అభిప్రాయాన్ని పంచుకోండి."}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left column (5 blocks): Physical Location Addresses & Office Contacts */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-3xs space-y-5">
            <h3 className="text-sm font-bold text-gray-800 border-b border-gray-100 pb-2.5 flex items-center gap-2">
              <Landmark size={18} className="text-emerald-700" />
              <span>{language === "en" ? "Sachivalayam Office Details" : "సచివాలయ కార్యాలయ వివరాలు"}</span>
            </h3>

            {/* Address */}
            <div className="flex gap-3 items-start">
              <MapPin size={18} className="text-emerald-700 shrink-0 mt-0.5" />
              <div className="space-y-1 text-xs text-gray-600 font-semibold">
                <div className="text-gray-400 uppercase tracking-wider text-[10px] font-bold">
                  {DICTIONARY.officeAddressLabel[language]}
                </div>
                <p className="leading-relaxed leading-normal">
                  {DICTIONARY.officeAddressVal[language]}
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex gap-3 items-start">
              <PhoneCall size={18} className="text-emerald-700 shrink-0 mt-0.5" />
              <div className="space-y-0.5 text-xs text-gray-600 font-semibold">
                <div className="text-gray-400 uppercase tracking-wider text-[10px] font-bold">
                  {DICTIONARY.tollFreeLabel[language]}
                </div>
                <p className="text-emerald-800 font-extrabold text-sm font-mono leading-none">
                  {DICTIONARY.tollFreeVal[language]}
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="flex gap-3 items-start">
              <Mail size={18} className="text-emerald-700 shrink-0 mt-0.5" />
              <div className="space-y-0.5 text-xs text-gray-600 font-semibold">
                <div className="text-gray-400 uppercase tracking-wider text-[10px] font-bold">
                  {DICTIONARY.emailLabel[language]}
                </div>
                <p className="text-emerald-800 font-bold leading-none">
                  support-sachivalayam@ap.gov.in
                </p>
              </div>
            </div>

            {/* Timing */}
            <div className="flex gap-3 items-start">
              <Clock size={18} className="text-emerald-700 shrink-0 mt-0.5" />
              <div className="space-y-0.5 text-xs text-gray-600 font-bold">
                <div className="text-gray-400 uppercase tracking-wider text-[10px] font-extrabold">
                  {DICTIONARY.workingHoursLabel[language]}
                </div>
                <p className="leading-normal">
                  {DICTIONARY.workingHoursVal[language]}
                </p>
              </div>
            </div>

          </div>

          {/* Quick Help Ticket Submission */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-3xs">
            <h3 className="text-sm font-bold text-gray-800 pb-3 border-b border-gray-50 flex items-center gap-2">
              <HeartHandshake size={18} className="text-emerald-700" />
              <span>{language === "en" ? "Send Query Desk Ticket" : "అధికారులకు అర్జీ పంపండి"}</span>
            </h3>

            {supportSubmitted ? (
              <div className="py-8 text-center space-y-3 animate-fade-in">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center mx-auto text-lg">
                  ✔
                </div>
                <h4 className="font-bold text-xs text-emerald-950">
                  {language === "en" ? "Query Registered Successfully" : "అర్జీ నమోదు చేయబడింది"}
                </h4>
                <p className="text-[10px] text-gray-400 max-w-xs mx-auto leading-relaxed">
                  {language === "en"
                    ? "Your query has been logged under Spandana protocol. Resolution status will arrive on phone shortly."
                    : "సచివాలయ సిబ్బందికి మీ పిటిషన్ చేరింది. పరిష్కార పూర్తవగానే మీ ఫోన్ కు మెసేజ్ వస్తుంది."}
                </p>
                <button
                  onClick={resetSupportForm}
                  className="px-4 py-2 bg-emerald-600 text-white font-bold text-[10px] uppercase tracking-wider rounded-lg hover:bg-emerald-700 transition"
                >
                  {language === "en" ? "Submit New Query" : "మరో కొత్త అర్జీ పంపండి"}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSupportSubmit} className="space-y-4 pt-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400 block">
                    {language === "en" ? "Your Full Name" : "మీ పూర్తి పేరు"}
                  </label>
                  <input
                    type="text"
                    required
                    value={supportName}
                    onChange={(e) => setSupportName(e.target.value)}
                    placeholder={language === "en" ? "Enter your name" : "మీ పేరు నమోదు చేయండి"}
                    className="w-full text-xs font-semibold bg-gray-50/60 border border-gray-200 rounded-lg px-3.5 py-2.5 focus:outline-none focus:border-emerald-600 text-gray-700"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400 block">
                    {language === "en" ? "Mobile Number" : "మొబైల్ సంఖ్య"}
                  </label>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    value={supportPhone}
                    onChange={(e) => setSupportPhone(e.target.value)}
                    placeholder={language === "en" ? "Enter 10-digit number" : "10 అంకెల మొబైల్ సంఖ్య"}
                    className="w-full text-xs font-semibold bg-gray-50/60 border border-gray-200 rounded-lg px-3.5 py-2.5 focus:outline-none focus:border-emerald-600 text-gray-700 font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400 block">
                    {language === "en" ? "Describe your support need" : "సహాయ అవసరాన్ని వివరించండి"}
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={supportText}
                    onChange={(e) => setSupportText(e.target.value)}
                    placeholder={language === "en" ? "Detail your help issue here..." : "మీ సందేహ వివరాలు ఇక్కడ రాయండి..."}
                    className="w-full text-xs font-semibold bg-gray-50/60 border border-gray-200 rounded-lg px-3.5 py-2.5 focus:outline-none focus:border-emerald-600 text-gray-700"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition uppercase tracking-wider shadow-sm cursor-pointer"
                >
                  <Send size={13} />
                  <span>{language === "en" ? "Submit Query" : "అర్జీ సమర్పించండి"}</span>
                </button>
              </form>
            )}

          </div>

        </div>

        {/* Right column (7 blocks): Star Feedback Form with dynamic active highlights */}
        <div className="lg:col-span-7">
          
          <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-xs">
            <h3 className="text-base font-bold text-gray-900 border-b border-gray-100 pb-3 flex items-center gap-2">
              <Star size={18} className="text-amber-500 fill-amber-500 shrink-0" />
              <span>{DICTIONARY.feedbackGreeting[language]}</span>
            </h3>

            {submitted ? (
              <div className="text-center py-12 space-y-4 animate-fade-in">
                <div className="w-16 h-16 bg-emerald-100 border border-emerald-200 rounded-full flex items-center justify-center mx-auto text-emerald-800 text-2xl shadow-2xs">
                  ✔
                </div>
                
                <h4 className="text-md font-bold text-emerald-950">
                  {DICTIONARY.feedbackSuccess[language]}
                </h4>
                
                {/* Result overview display */}
                <div className="bg-emerald-50/50 border border-emerald-100 max-w-md mx-auto p-4 rounded-xl text-left space-y-2.5">
                  <div className="flex justify-between items-center text-[11px] text-emerald-800 font-extrabold pb-2 border-b border-emerald-100/60">
                    <span>
                      {language === "en" ? "Reviewing Service:" : "సమీక్షించిన సేవ:"}
                    </span>
                    <span className="bg-emerald-200 text-emerald-950 px-2 py-0.5 rounded uppercase font-mono">
                      {serviceRate}
                    </span>
                  </div>
                  
                  {/* Rating Stars preview */}
                  <div className="flex gap-1 items-center">
                    <span className="text-xs text-gray-500 font-bold mr-2">{language === "en" ? "Rated: " : "మదింపు: "}</span>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={15} className={`${i < rating ? "text-amber-400 fill-amber-400" : "text-gray-200"}`} />
                    ))}
                  </div>

                  <p className="text-xs text-gray-600 leading-relaxed italic">
                    "{comments}"
                  </p>
                  
                  {citizenName && (
                    <div className="text-[10px] text-gray-400 font-bold block text-right">
                      — {citizenName}
                    </div>
                  )}
                </div>

                <button
                  onClick={resetFeedbackForm}
                  className="px-6 py-3 bg-emerald-600 text-white font-bold text-xs rounded-xl hover:bg-emerald-700 shadow-xs transition"
                >
                  {language === "en" ? "Register Another Feedback" : "మరో సంతృప్తి సర్వే నమోదు చేయండి"}
                </button>
              </div>
            ) : (
              <form onSubmit={handleFeedbackSubmit} className="space-y-6 pt-4">
                
                {/* 1. Service list selectors */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400 block">
                    {DICTIONARY.labelSelectService[language]}
                  </label>
                  <select
                    value={serviceRate}
                    onChange={(e) => setServiceRate(e.target.value)}
                    className="w-full text-xs font-bold leading-none text-emerald-950 bg-gray-50 border border-gray-200 py-3.5 px-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 cursor-pointer"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name[language]}
                      </option>
                    ))}
                  </select>
                </div>

                {/* 2. Brand Star Rating clicker */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400 block">
                    {DICTIONARY.labelRatingStar[language]}
                  </label>
                  <div className="flex items-center gap-2 py-1">
                    {[...Array(5)].map((_, i) => {
                      const ratingValue = i + 1;
                      const isHighlighted = hoverRating !== null 
                        ? ratingValue <= hoverRating 
                        : ratingValue <= rating;
                      return (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setRating(ratingValue)}
                          onMouseEnter={() => setHoverRating(ratingValue)}
                          onMouseLeave={() => setHoverRating(null)}
                          className="text-gray-200 hover:scale-110 transition-all focus:outline-none focus:ring-2 focus:ring-amber-400 rounded cursor-pointer"
                        >
                          <Star 
                            size={32} 
                            className={`${
                              isHighlighted 
                                ? "text-amber-400 fill-amber-400" 
                                : "text-gray-200"
                            } transition-colors`} 
                          />
                        </button>
                      );
                    })}
                    <span className="text-xs font-extrabold text-gray-500 ml-3">
                      ({hoverRating !== null ? hoverRating : rating} / 5)
                    </span>
                  </div>
                </div>

                {/* Optional Citizens Name */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400 block">
                    {language === "en" ? "Your Name (Optional)" : "మీ పేరు (ఐచ్ఛికం)"}
                  </label>
                  <input
                    type="text"
                    value={citizenName}
                    onChange={(e) => setCitizenName(e.target.value)}
                    placeholder={language === "en" ? "Enter your name" : "మీ పేరు నమోదు చేయండి"}
                    className="w-full text-xs font-semibold bg-gray-50/60 border border-gray-200 rounded-lg px-3.5 py-3 focus:outline-none focus:border-emerald-600 text-gray-700"
                  />
                </div>

                {/* 3. Comment write block */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400 block">
                    {DICTIONARY.labelFeedbackText[language]}
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={comments}
                    onChange={(e) => setComments(e.target.value)}
                    placeholder={DICTIONARY.feedbackTextPlaceholder[language]}
                    className="w-full text-xs font-semibold bg-gray-50/60 border border-gray-200 rounded-lg px-3.5 py-3 focus:outline-none focus:border-emerald-600 text-gray-700"
                  />
                </div>

                {/* Submit trigger button */}
                <button
                  type="submit"
                  className="w-full py-4 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-md active:scale-98 cursor-pointer uppercase tracking-wider"
                >
                  <Send size={14} className="stroke-[2.5]" />
                  <span>{DICTIONARY.feedbackSubmitBtn[language]}</span>
                </button>

              </form>
            )}

            <div className="mt-8 pt-6 border-t border-gray-100 flex items-center gap-2 text-[10px] text-gray-400">
              <ShieldCheck size={14} className="text-emerald-600 shrink-0" />
              <span>
                {language === "en"
                  ? "Standard secure civic logging protocol. Feedbacks are reviewed weekly by Ward Administration assistants."
                  : "సమాచార భద్రత నిబంధనలకు అనుగుణంగా ఫీడ్‌బ్యాక్‌లు నిక్షిప్తం చేయబడతాయి."}
              </span>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
