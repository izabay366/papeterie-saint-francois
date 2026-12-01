import React, { useState } from "react";
import { groupInfo } from "@/data/businessData";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { useLanguage } from "@/context/LanguageContext";
import { api } from "@/services/api";
import { MapPin, Phone, Mail, MessageCircle, Clock, Send, Check } from "lucide-react";

export const ContactPage: React.FC = () => {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [targetCompany, setTargetCompany] = useState("General Group Inquiries");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.submitInquiry({
      customerName: name,
      phone,
      department: targetCompany,
      service: "General Inquiry",
      message,
    });
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen pb-24">
      {/* Hero: Contact-themed image */}
      <section className="sf-contact-hero text-white py-16 px-4 text-center">
        <div className="sf-contact-hero-content max-w-4xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-xs font-semibold">
            <MapPin className="w-4 h-4" />
            <span>{t.contact.badge}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-extrabold tracking-tight">
            {t.contact.heroTitle}
          </h1>

          <p className="text-sm sm:text-base text-blue-100 max-w-2xl mx-auto leading-relaxed">
            {t.contact.heroSub}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Coordinates Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
              <h3 className="font-serif font-bold text-xl text-slate-900 border-b border-slate-100 pb-3">
                {t.contact.deskTitle}
              </h3>

              <div className="space-y-4 text-xs sm:text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-2xl bg-blue-50 text-blue-600 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-slate-900 block font-semibold">{t.contact.addressLabel}</strong>
                    <span>{groupInfo.address}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-2xl bg-blue-50 text-blue-600 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-slate-900 block font-semibold">{t.contact.phoneLabel}</strong>
                    <div className="space-y-0.5 mt-0.5">
                      {groupInfo.phoneLines.map((line) => (
                        <a key={line} href={`tel:${line.replace(/\s/g, "")}`} className="block text-blue-600 hover:underline font-medium">
                          {line}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-2xl bg-blue-50 text-blue-600 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-slate-900 block font-semibold">{t.contact.emailLabel}</strong>
                    <a href={`mailto:${groupInfo.email}`} className="text-blue-600 hover:underline font-medium break-all">
                      {groupInfo.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-2xl bg-blue-50 text-blue-600 shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-slate-900 block font-semibold">{t.contact.hoursLabel}</strong>
                    <div className="text-xs text-slate-600 space-y-0.5 mt-1">
                      <p>{t.contact.hoursWeek}</p>
                      <p>{t.contact.hoursSat}</p>
                      <p className="text-blue-600 font-medium">{t.contact.hoursSun}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-full text-xs sm:text-sm shadow-md transition-all"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>{t.contact.whatsAppBtn}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
            <h3 className="font-serif font-bold text-2xl text-slate-900 mb-2">
              {t.contact.formTitle}
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm mb-6">
              {t.contact.formSub}
            </p>

            {submitted ? (
              <div className="py-8 text-center space-y-3 bg-emerald-50 border border-emerald-100 rounded-2xl p-6">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="font-serif font-bold text-lg text-slate-900">{t.contact.successTitle}</h4>
                <p className="text-xs text-slate-600 max-w-sm mx-auto">
                  {t.contact.successDesc}
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-xs font-bold text-blue-600 hover:underline pt-2 block mx-auto"
                >
                  {t.contact.sendAnotherBtn}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">{t.contact.nameLabel}</label>
                    <input
                      type="text"
                      required
                      placeholder={t.contact.namePlaceholder}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full text-xs sm:text-sm p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">{t.contact.phoneInputLabel}</label>
                    <input
                      type="tel"
                      required
                      placeholder={t.contact.phonePlaceholder}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full text-xs sm:text-sm p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">{t.contact.deptLabel}</label>
                  <select
                    value={targetCompany}
                    onChange={(e) => setTargetCompany(e.target.value)}
                    className="w-full text-xs sm:text-sm p-3 bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    <option value="Papeterie Saint François (Stationery, School & Office Supplies)">
                      {t.contact.deptPapeterieSupplies}
                    </option>
                    <option value="Papeterie Saint François (IT, Printers, Training, Photography)">
                      {t.contact.deptPapeterieIt}
                    </option>
                    <option value="Joyful Advisor (Accounting, Proposals, Training)">
                      {t.contact.deptJoyful}
                    </option>
                    <option value="Publication Order (Customer Care to Improve Sales Volume)">
                      {t.contact.deptPublication}
                    </option>
                    <option value="General Group Inquiries">{t.contact.deptGeneral}</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">{t.contact.msgLabel}</label>
                  <textarea
                    rows={4}
                    required
                    placeholder={t.contact.messagePlaceholder}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full text-xs sm:text-sm p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-full text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>{t.contact.sendBtn}</span>
                </button>
              </form>
            )}

          </div>

        </div>
      </section>
    </div>
  );
};
