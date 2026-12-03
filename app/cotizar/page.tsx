"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import PublicQuoterWizard from "@/components/quote/PublicQuoterWizard";
import QuotePreferenceModal, {
  type ClientType,
  type Language,
} from "@/components/quote/QuotePreferenceModal";

export default function QuotePage() {
  const [language, setLanguage] = useState<Language>("es");
  const [clientType, setClientType] = useState<ClientType | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(true);
  const [wizardStarted, setWizardStarted] = useState(false);

  const handleConfirmPreferences = (prefs: { language: Language; clientType: ClientType }) => {
    setLanguage(prefs.language);
    setClientType(prefs.clientType);
    setIsModalOpen(false);
  };

  const t = {
    title: language === "en" ? "Estimate your project" : "Cotiza tu proyecto",
    subtitle:
      language === "en"
        ? "Tell me about your project and get an instant estimate range for web design, UI/UX, e-commerce and software."
        : "Cuéntame de tu proyecto y recibe al instante un rango de precio para diseño web, UX/UI, e-commerce y software.",
    cta: language === "en" ? "Start estimate" : "Empezar la cotización",
    backToPortfolio: language === "en" ? "Back to the site" : "Volver al sitio",
    step1: language === "en" ? "Choose a service" : "Elige el servicio",
    step1Desc: language === "en" ? "Pick what you need from my services" : "Escoge lo que necesitas entre mis servicios",
    step2: language === "en" ? "Describe the scope" : "Cuenta el alcance",
    step2Desc: language === "en" ? "Answer a few questions about your project" : "Responde unas preguntas sobre tu proyecto",
    step3: language === "en" ? "Instant estimate" : "Recibe tu estimación",
    step3Desc: language === "en" ? "Get a price range in COP" : "Un rango de precio en pesos colombianos",
    disclaimer:
      language === "en"
        ? "Estimates are approximate. I confirm the final price after a call to understand your project in detail."
        : "La estimación es aproximada. Confirmo el precio final después de una llamada para entender tu proyecto en detalle.",
    clientTagEmpresa: language === "en" ? "Company" : "Empresa",
    clientTagPersona: language === "en" ? "Individual" : "Persona natural",
    editPreferences: language === "en" ? "Preferences" : "Preferencias",
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-between px-4 py-8 text-slate-900">
      {/* Onboarding Preference Modal */}
      <QuotePreferenceModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleConfirmPreferences}
        initialLanguage={language}
        initialClientType={clientType}
      />

      {/* Top Navigation Bar */}
      <header className="w-full max-w-6xl flex items-center justify-between py-4 border-b border-slate-200/60 mb-8 flex-wrap gap-3">
        <Link
          href="/"
          aria-label={t.backToPortfolio}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 rounded-lg p-1 transition-colors group"
        >
          <span className="material-symbols-outlined text-lg group-hover:-translate-x-1 transition-transform" aria-hidden="true">
            arrow_back
          </span>
          <span className="text-xs font-semibold">{t.backToPortfolio}</span>
        </Link>
        <Image src="/marca/palabra-tinta.svg" alt="mtb labs" width={96} height={32} className="h-7 w-auto" />

        <div className="flex items-center gap-3 flex-wrap">
          {/* Preferences Badge & Modal Re-opener */}
          {clientType && (
            <button
              onClick={() => setIsModalOpen(true)}
              aria-label={t.editPreferences}
              className="px-3 py-1 rounded-full bg-purple-50 hover:bg-purple-100 text-purple-900 text-xs font-bold border border-purple-200/80 shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm" aria-hidden="true">
                {clientType === "empresa" ? "domain" : "person"}
              </span>
              <span>
                {clientType === "empresa" ? t.clientTagEmpresa : t.clientTagPersona}
              </span>
              <span className="text-slate-300">|</span>
              <span className="material-symbols-outlined text-xs">tune</span>
            </button>
          )}

          {/* Language Switcher */}
          <div
            role="group"
            aria-label="Language selector"
            className="flex items-center gap-1 bg-white/80 backdrop-blur-md rounded-full p-1 border border-slate-200/80 shadow-sm"
          >
            <button
              onClick={() => setLanguage("en")}
              aria-label="Switch language to English"
              aria-pressed={language === "en"}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 ${
                language === "en"
                  ? "bg-slate-900 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLanguage("es")}
              aria-label="Cambiar idioma a Español"
              aria-pressed={language === "es"}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 ${
                language === "es"
                  ? "bg-slate-900 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              ES
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="w-full max-w-4xl my-auto">
        {!wizardStarted ? (
          <div className="text-center space-y-8 py-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-slate-200/80 shadow-sm">
              <span className="material-symbols-outlined text-purple-600 text-lg" aria-hidden="true">
                request_quote
              </span>
              <span className="text-xs font-bold tracking-widest text-slate-700 uppercase">
                Cotizador
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl text-slate-700">
              {t.title}
            </h1>

            <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              {t.subtitle}
            </p>

            {/* How It Works 3-Step Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left my-8">
              {[
                { num: "01", icon: "category", title: t.step1, desc: t.step1Desc },
                { num: "02", icon: "tune", title: t.step2, desc: t.step2Desc },
                { num: "03", icon: "calculate", title: t.step3, desc: t.step3Desc },
              ].map((step) => (
                <div
                  key={step.num}
                  className="relative bg-white/70 backdrop-blur-md border border-slate-200/60 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all group"
                >
                  <span className="absolute top-4 right-4 text-4xl text-slate-200 group-hover:text-purple-500/10 transition-colors" aria-hidden="true">
                    {step.num}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-slate-700 text-white flex items-center justify-center mb-4">
                    <span className="material-symbols-outlined text-xl" aria-hidden="true">
                      {step.icon}
                    </span>
                  </div>
                  <h2 className="text-lg text-slate-700 mb-1">{step.title}</h2>
                  <p className="text-xs text-slate-500 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>

            {/* Start CTA Button */}
            <button
              onClick={() => setWizardStarted(true)}
              aria-label={t.cta}
              className="group relative px-10 py-4 bg-slate-700 text-white rounded-full text-lg hover:bg-purple-600 transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-slate-900/30"
            >
              <span className="flex items-center gap-3">
                {t.cta}
                <span className="material-symbols-outlined text-xl group-hover:translate-x-1 transition-transform" aria-hidden="true">
                  arrow_forward
                </span>
              </span>
            </button>

            <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
              {t.disclaimer}
            </p>
          </div>
        ) : (
          /* Active Interactive Wizard Component */
          <div className="py-4">
            <PublicQuoterWizard language={language} clientType={clientType} />
          </div>
        )}
      </main>

      {/* Footer Branding */}
      <footer className="w-full max-w-6xl flex items-center justify-between py-6 border-t border-slate-200/60 text-xs text-slate-400 mt-12">
        <span>© {new Date().getFullYear()} mtb labs · María Alejandra Tavera</span>
        <span className="text-[11px] tracking-[.16em] uppercase">
          Cotizador mtb labs
        </span>
      </footer>
    </div>
  );
}
