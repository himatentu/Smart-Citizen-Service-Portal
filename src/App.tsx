import React, { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomeView from "./components/HomeView";
import ServicesView from "./components/ServicesView";
import ServiceDetailsView from "./components/ServiceDetailsView";
import DocumentsView from "./components/DocumentsView";
import HowToApplyView from "./components/HowToApplyView";
import DigitalHelpView from "./components/DigitalHelpView";
import FAQView from "./components/FAQView";
import ContactView from "./components/ContactView";

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>("home");
  const [language, setLanguage] = useState<"en" | "te">("en");
  const [selectedServiceId, setSelectedServiceId] = useState<string>("income-cert");

  return (
    <div
      id="portal-app-root"
      className="min-h-screen bg-gray-50/50 flex flex-col font-sans selection:bg-emerald-600/10 selection:text-emerald-900 text-gray-800"
    >
      {/* Header component containing Andhra brand guidelines */}
      <Header
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        language={language}
        setLanguage={setLanguage}
      />

      {/* Primary Dynamic Main Content Render area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {/* HomeView render */}
        {currentTab === "home" && (
          <HomeView
            language={language}
            setCurrentTab={setCurrentTab}
            setSelectedServiceId={setSelectedServiceId}
          />
        )}

        {/* Services Listing Render */}
        {currentTab === "services" && (
          <ServicesView
            language={language}
            setSelectedServiceId={setSelectedServiceId}
            setCurrentTab={setCurrentTab}
          />
        )}

        {/* Service Details info */}
        {currentTab === "service-details" && (
          <ServiceDetailsView
            language={language}
            selectedServiceId={selectedServiceId}
            setSelectedServiceId={setSelectedServiceId}
            setCurrentTab={setCurrentTab}
          />
        )}

        {/* Required files checklist */}
        {currentTab === "documents" && (
          <DocumentsView
            language={language}
            selectedServiceId={selectedServiceId}
            setCurrentTab={setCurrentTab}
          />
        )}

        {/* Process guidelines helper */}
        {currentTab === "apply" && (
          <HowToApplyView language={language} setCurrentTab={setCurrentTab} />
        )}

        {/* Voice and chat diagnostic help widget */}
        {currentTab === "digital" && <DigitalHelpView language={language} />}

        {/* Accordions helper */}
        {currentTab === "faq" && (
          <FAQView language={language} setCurrentTab={setCurrentTab} />
        )}

        {/* Contact and Star Feedback Form */}
        {currentTab === "feedback" && (
          <ContactView language={language} selectedServiceId={selectedServiceId} />
        )}

        {/* Auxiliary Tab mapped to same contact component */}
        {currentTab === "contact" && (
          <ContactView language={language} selectedServiceId={selectedServiceId} />
        )}
      </main>

      {/* Core government footer */}
      <Footer language={language} setCurrentTab={setCurrentTab} />
    </div>
  );
}
