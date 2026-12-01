import React from "react";
import { featuredPublication } from "@/data/businessData";
import { getPublicationInquiryUrl } from "@/lib/whatsapp";
import { useLanguage } from "@/context/LanguageContext";
import { MessageCircle } from "lucide-react";

export const PublicationPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen pb-24">
      {/* Hero: Blue publication artwork */}
      <section className="sf-publication-hero text-white py-16 px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-4">
          <div className="inline-block px-5 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm sm:text-base font-semibold">
            <span>{t.publication.badge}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-extrabold tracking-tight">
            {t.publication.heroTitle}
          </h1>

          <p className="text-sm sm:text-base text-blue-100 max-w-2xl mx-auto leading-relaxed">
            {t.publication.heroSub}
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* Left Column: Visual Book Card & Order Action */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 bg-gradient-to-b from-white to-blue-50/70 rounded-3xl p-6 sm:p-8 border border-blue-100 shadow-lg shadow-blue-950/5 space-y-7 text-center">
            
            <div className="relative isolate w-full max-w-[17rem] aspect-[2/3] mx-auto rounded-r-2xl rounded-l-md bg-gradient-to-br from-blue-600 via-blue-800 to-slate-950 text-white p-6 sm:p-7 pl-8 flex flex-col justify-between shadow-2xl shadow-blue-950/30 border border-white/40 border-l-[10px] border-l-slate-950/50 ring-1 ring-slate-900/10 -rotate-1 hover:rotate-0 transition-transform duration-300 overflow-hidden group">
              <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-300/15 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute -bottom-16 -left-12 w-48 h-48 bg-blue-300/10 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute inset-x-7 top-1/2 h-px bg-white/10 pointer-events-none" />
              
              <div className="relative z-10 text-left space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-blue-200 block">
                  {t.publication.bookSeries}
                </span>
                <span className="inline-block text-[10px] font-semibold text-slate-200 border border-white/20 bg-white/10 rounded-full px-2.5 py-1">{t.publication.edition}</span>
              </div>

              <div className="relative z-10 text-center space-y-4 my-auto py-8">
                <h3 className="font-serif font-black text-3xl tracking-tight leading-tight text-white drop-shadow-lg">
                  {t.publication.coverTitle}
                </h3>
                <div className="h-1 w-14 bg-amber-300 mx-auto rounded-full" />
                <p className="text-[11px] text-blue-100 uppercase tracking-[0.18em] font-bold leading-relaxed">
                  {t.publication.coverSubtitle}
                </p>
              </div>

              <div className="relative z-10 text-right border-t border-white/25 pt-4">
                <p className="text-[11px] text-slate-300">{t.publication.authorLabel}</p>
                <p className="font-serif font-bold text-base text-white">{featuredPublication.author}</p>
              </div>
            </div>

            {/* Price and Order Actions */}
            <div className="max-w-sm mx-auto border-t border-blue-100 pt-5 space-y-4">
              <div className="space-y-2">
                <span className="text-[11px] uppercase tracking-wider text-slate-500 block font-bold">{t.publication.priceLabel}</span>
                <a
                  href={getPublicationInquiryUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-blue-50 border border-blue-100 px-5 py-2.5 text-base font-bold text-blue-800 hover:bg-blue-100 hover:border-blue-200 transition-colors"
                >
                  {t.papeterie.contactForAvailability}
                </a>
              </div>

              <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
                {t.publication.formatLabel}
              </p>

              <a
                href={getPublicationInquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-2xl text-xs sm:text-sm shadow-md shadow-blue-900/20 transition-all hover:-translate-y-0.5"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>{t.publication.orderBtn}</span>
              </a>
            </div>

          </div>

          {/* Right Column: Book Synopsis & Chapters */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 border-l-4 border-l-blue-600 shadow-sm space-y-4 hover:shadow-md transition-shadow">
              <h2 className="font-serif font-bold text-2xl text-slate-900">
                {t.publication.aboutTitle}
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                {t.publication.aboutP1}
              </p>
              <p className="text-slate-600 text-sm leading-relaxed">
                {t.publication.aboutP2}
              </p>
            </div>

            {/* Key Takeaways */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5 hover:shadow-md transition-shadow">
              <h3 className="font-serif font-bold text-xl text-slate-900">
                {t.publication.takeawaysTitle}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  t.publication.takeaway1,
                  t.publication.takeaway2,
                  t.publication.takeaway3,
                  t.publication.takeaway4,
                ].map((point, idx) => (
                  <div key={idx} className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-4 text-xs sm:text-sm leading-relaxed text-slate-700">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" aria-hidden="true" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Target Readership */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5 hover:shadow-md transition-shadow">
              <h3 className="font-serif font-bold text-xl text-slate-900">
                {t.publication.targetReadership}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                {t.publication.targetAudience.map((audience, idx) => (
                  <div key={idx} className="bg-gradient-to-br from-blue-50 to-white p-4 rounded-2xl border border-blue-100 flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0" />
                    <span className="font-medium text-slate-800">{audience}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>
    </div>
  );
};
