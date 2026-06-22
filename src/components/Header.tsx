import React, { useState } from "react";
import { Landmark, Menu, X, Globe, PhoneCall } from "lucide-react";
import { DICTIONARY } from "../data";

interface HeaderProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  language: "en" | "te";
  setLanguage: (lang: "en" | "te") => void;
}

export default function Header({
  currentTab,
  setCurrentTab,
  language,
  setLanguage,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "home", label: DICTIONARY.navHome[language] },
    { id: "services", label: DICTIONARY.navServices[language] },
    { id: "documents", label: DICTIONARY.requiredDocsTitle[language] },
    { id: "apply", label: DICTIONARY.howToApplyBtn[language] },
    { id: "digital", label: DICTIONARY.digitalSupportTitle[language] },
    { id: "faq", label: DICTIONARY.navFAQs[language] },
    { id: "feedback", label: DICTIONARY.navFeedback[language] },
    { id: "contact", label: DICTIONARY.navContact[language] },
  ];

  const handleNavClick = (tabId: string) => {
    setCurrentTab(tabId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-green-100 shadow-xs">
      {/* Top Banner with emergency helpline info */}
      <div className="bg-emerald-950 text-white py-1 px-4 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-1">
          <div className="flex items-center gap-1 text-emerald-100">
            <span className="font-mono bg-emerald-800 px-1.5 py-0.2 rounded text-[10px] uppercase tracking-wider text-emerald-200">
              {language === "en" ? "Official Portal" : "అధికారిక పోర్టల్"}
            </span>
            <span className="text-[11px] font-medium">
              {language === "en" ? "Government of Andhra Pradesh • Public Service Centre" : "ఆంధ్రప్రదేశ్ ప్రభుత్వం • ప్రజా సేవా కేంద్రం"}
            </span>
          </div>
          <div className="flex items-center gap-4 text-emerald-200 text-[11px]">
            <a href="tel:1902" className="flex items-center gap-1 hover:text-white transition-colors">
              <PhoneCall size={12} />
              <span>{language === "en" ? "Toll-Free Helpline: 1902" : "టోల్-ఫ్రీ హెల్ప్‌లైన్: 1902"}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          {/* Logo Brand Section */}
          <div className="flex items-center cursor-pointer select-none" onClick={() => setCurrentTab("home")}>
            <div className="flex items-center gap-3">
              {/* Logo Emblem Symbol */}
              <div className="p-2 sm:p-2.5 bg-emerald-50 rounded-full border border-emerald-100 flex items-center justify-center text-emerald-700 shadow-2xs">
                <Landmark size={28} className="stroke-[1.75]" />
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <h1 className="text-lg sm:text-xl font-bold text-gray-900 tracking-tight leading-tight">
                    {DICTIONARY.sachivalayamTitle[language]}
                  </h1>
                </div>
                <div className="text-[11px] sm:text-xs font-semibold text-emerald-700 tracking-wide uppercase">
                  {DICTIONARY.logoSubtitle[language]}
                </div>
              </div>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1">
            <nav className="flex space-x-1 mr-4">
              {navItems.map((item) => {
                const isActive = currentTab === item.id || 
                                (item.id === "services" && currentTab === "service-details");
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                      isActive
                        ? "bg-emerald-600 text-white shadow-xs"
                        : "text-gray-600 hover:text-emerald-700 hover:bg-emerald-50/50"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Language Selector Desktop */}
            <div className="flex items-center gap-1 border-l border-gray-200 pl-4 py-1.5">
              <Globe size={14} className="text-gray-400" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as "en" | "te")}
                className="bg-emerald-50 text-emerald-800 text-xs font-bold py-1.5 px-2.5 rounded-md border border-emerald-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
              >
                <option value="en">English (EN)</option>
                <option value="te">తెలుగు (TE)</option>
              </select>
            </div>
          </div>

          {/* Mobile Navigation controls */}
          <div className="flex lg:hidden items-center gap-2">
            {/* Quick Language Toggle on Mobile Header for quick access */}
            <button
              onClick={() => setLanguage(language === "en" ? "te" : "en")}
              className="flex items-center gap-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold py-1.5 px-2.5 rounded-lg border border-emerald-100 mr-1"
            >
              <Globe size={13} />
              <span>{language === "en" ? "TE" : "EN"}</span>
            </button>

            {/* Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-600 hover:text-emerald-600 rounded-lg hover:bg-emerald-50 focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-emerald-50 bg-emerald-50/95 backdrop-blur-md">
          <div className="px-2 pt-2 pb-4 space-y-1">
            {navItems.map((item) => {
              const isActive = currentTab === item.id || 
                              (item.id === "services" && currentTab === "service-details");
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`block w-full text-left px-4 py-2.5 rounded-lg text-sm font-bold transition-all ${
                    isActive
                      ? "bg-emerald-600 text-white shadow-xs"
                      : "text-gray-700 hover:bg-emerald-100"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}

            {/* Language Selection inside Drawer */}
            <div className="mt-4 pt-4 border-t border-emerald-100 px-4 flex justify-between items-center">
              <span className="text-xs text-gray-500 font-medium">Select Language / భాష</span>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setLanguage("en");
                    setMobileMenuOpen(false);
                  }}
                  className={`px-3 py-1 text-xs font-bold rounded-md border ${
                    language === "en"
                      ? "bg-emerald-600 text-white border-emerald-600"
                      : "bg-white text-gray-700 border-gray-200"
                  }`}
                >
                  English
                </button>
                <button
                  onClick={() => {
                    setLanguage("te");
                    setMobileMenuOpen(false);
                  }}
                  className={`px-3 py-1 text-xs font-bold rounded-md border ${
                    language === "te"
                      ? "bg-emerald-600 text-white border-emerald-600"
                      : "bg-white text-gray-700 border-gray-200"
                  }`}
                >
                  తెలుగు
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
