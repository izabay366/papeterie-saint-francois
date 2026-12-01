import React, { useEffect, useState } from "react";
import { joyfulServices } from "@/data/businessData";
import { getServiceInquiryUrl } from "@/lib/whatsapp";
import { useLanguage } from "@/context/LanguageContext";
import { api } from "@/services/api";

export const JoyfulAdvisorPage: React.FC = () => {
  const { t, language } = useLanguage();
  const [services, setServices] = useState(joyfulServices);
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [selectedService, setSelectedService] = useState(joyfulServices[0].title);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    api.getServices().then((items) => {
      setServices(items.filter((service) =>
        ["consultancy", "proposals", "management", "training"].includes(service.category)
      ));
    });
  }, []);

  const getLocalizedService = (service: (typeof joyfulServices)[number]) =>
    t.joyful.serviceCatalog[service.category as keyof typeof t.joyful.serviceCatalog] || service;

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.submitInquiry({
      customerName: clientName,
      phone: clientPhone,
      department: "Joyful Advisor Ltd",
      service: selectedService,
      message: notes || `Consultation request for ${selectedService}`,
    });
    setInquirySubmitted(true);
  };

  return (
    <div className="min-h-screen pb-24">
      {/* Hero: Growth background with a dark overlay for readable text */}
      <section className="sf-joyful-hero text-white py-16 px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-4">
          <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-xs font-semibold">
            <span>{t.joyful.badge}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-extrabold tracking-tight">
            {t.joyful.heroTitle}
          </h1>

          <p className="text-sm sm:text-base text-blue-100 max-w-2xl mx-auto leading-relaxed">
            {t.joyful.heroSub}
          </p>

          {/* Kinyarwanda Motto lines */}
          <div className="pt-2 text-xs text-blue-200 font-medium max-w-xl mx-auto space-y-1">
            <p className="italic">{t.joyful.kinyarwandaMotto}</p>
            <p className="text-white font-semibold">{t.joyful.kinyarwandaSub}</p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-12">
          <h2 className="text-3xl font-serif font-bold text-slate-900">
            {t.joyful.pillarsTitle}
          </h2>
          <p className="text-slate-600 text-sm">
            {t.joyful.pillarsSub}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                {service.imageUrl && (
                  <div className="-mx-6 -mt-6 sm:-mx-8 sm:-mt-8 mb-6 aspect-[16/9] overflow-hidden rounded-t-3xl border-b border-slate-100 bg-slate-50">
                    <img
                      src={service.imageUrl}
                      alt={getLocalizedService(service).title}
                      loading="lazy"
                      className="h-full w-full object-contain p-2 sm:p-3"
                      onError={(event) => {
                        const fallbackImage = joyfulServices.find(item => item.id === service.id)?.imageUrl;
                        if (fallbackImage && event.currentTarget.src !== fallbackImage) {
                          event.currentTarget.src = fallbackImage;
                        }
                      }}
                    />
                  </div>
                )}

                <div className="flex justify-end">
                  <span className="text-xs font-bold bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full border border-emerald-100">
                    {getLocalizedService(service).badge}
                  </span>
                </div>

                <h3 className="font-serif font-bold text-xl text-slate-900">
                  {getLocalizedService(service).title}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {getLocalizedService(service).description}
                </p>

                <div className="space-y-2 pt-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                    {t.joyful.keyDeliverables}
                  </span>
                  {getLocalizedService(service).deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" aria-hidden="true" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
                <a
                  href={getServiceInquiryUrl(getLocalizedService(service).title, "Joyful Advisor", language)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-auto inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-5 py-2.5 rounded-full shadow-sm transition-all"
                >
                  <span>{t.joyful.inquireBtn}</span>
                </a>
              </div>
            </div>
          ))}
        </div>

      </section>

      {/* Advisory Inquiry & Booking Card */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-md">
          <div className="text-center max-w-xl mx-auto space-y-2 mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
              {t.joyful.formBadge}
            </span>
            <h3 className="text-2xl font-serif font-bold text-slate-900">
              {t.joyful.formTitle}
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm">
              {t.joyful.formSub}
            </p>
          </div>

          {inquirySubmitted ? (
            <div className="py-8 text-center space-y-3 bg-emerald-50 border border-emerald-100 rounded-2xl p-6">
              <h4 className="font-serif font-bold text-lg text-slate-900">{t.joyful.successTitle}</h4>
              <p className="text-xs text-slate-600 max-w-md mx-auto">
                {t.joyful.successDesc}
              </p>
              <button
                onClick={() => setInquirySubmitted(false)}
                className="text-xs font-bold text-blue-600 hover:underline pt-2 block mx-auto"
              >
                {t.joyful.anotherMessage}
              </button>
            </div>
          ) : (
            <form onSubmit={handleInquirySubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">{t.joyful.nameLabel}</label>
                  <input
                    type="text"
                    required
                    placeholder={t.joyful.namePlaceholder}
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full text-xs sm:text-sm p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">{t.joyful.phoneLabel}</label>
                  <input
                    type="tel"
                    required
                    placeholder={t.joyful.phonePlaceholder}
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    className="w-full text-xs sm:text-sm p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">{t.joyful.serviceLabel}</label>
                <select
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full text-xs sm:text-sm p-3 bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  {services.map((s) => (
                    <option key={s.id} value={s.title}>
                      {getLocalizedService(s).title}
                    </option>
                  ))}
                  <option value="General Business Consultation">{t.joyful.otherServiceOption}</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">{t.joyful.notesLabel}</label>
                <textarea
                  rows={3}
                  placeholder={t.joyful.notesPlaceholder}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full text-xs sm:text-sm p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-full text-xs sm:text-sm shadow-md transition-all"
              >
                <span>{t.joyful.submitBtn}</span>
              </button>
            </form>
          )}

        </div>
      </section>

    </div>
  );
};
