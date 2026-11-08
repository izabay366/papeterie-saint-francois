import React from "react";
import { featuredPublication } from "@/data/businessData";
import { formatPrice } from "@/lib/utils";
import { getPublicationInquiryUrl } from "@/lib/whatsapp";
import { useLanguage } from "@/context/LanguageContext";
import { BookOpen, User, CheckCircle, MessageCircle, Award } from "lucide-react";

export const PublicationPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen pb-24">
      {/* Hero: Solid blue banner */}
      <section className="bg-blue-600 text-white py-16 px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-xs font-semibold">
            <BookOpen className="w-4 h-4" />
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Visual Book Card & Order Action */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6 text-center">
            
            <div className="w-64 h-96 mx-auto rounded-2xl bg-gradient-to-br from-blue-700 via-blue-800 to-slate-900 text-white p-6 flex flex-col justify-between shadow-2xl border-4 border-white relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-xl pointer-events-none" />
              
              <div className="text-left space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-widest text-blue-200 block">
                  {t.publication.bookSeries}
                </span>
                <span className="text-xs font-semibold text-slate-300">{t.publication.edition}</span>
              </div>

              <div className="text-center space-y-3 my-auto">
                <h3 className="font-serif font-black text-2xl tracking-tight leading-tight text-white">
                  {t.publication.coverTitle}
                </h3>
                <div className="h-0.5 w-12 bg-white mx-auto" />
                <p className="text-xs text-blue-200 uppercase tracking-widest font-semibold">
                  {t.publication.coverSubtitle}
                </p>
              </div>

              <div className="text-right border-t border-white/20 pt-3">
                <p className="text-[11px] text-slate-300">{t.publication.authorLabel}</p>
                <p className="font-serif font-bold text-sm text-white">{featuredPublication.author}</p>
              </div>
            </div>

            {/* Price and Order Actions */}
            <div className="space-y-3 pt-2">
              <div>
                <span className="text-xs text-slate-400 block font-medium">{t.publication.priceLabel}</span>
                <span className="text-3xl font-serif font-extrabold text-slate-900">
                  {formatPrice(featuredPublication.priceRwf, featuredPublication.priceUsd, "RWF")}
                </span>
                <span className="text-xs text-slate-500 block mt-0.5">
                  ({formatPrice(featuredPublication.priceRwf, featuredPublication.priceUsd, "USD")})
                </span>
              </div>

              <p className="text-xs text-slate-500">
                {t.publication.formatLabel}
              </p>

              <div className="pt-2">
                <a
                  href={getPublicationInquiryUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-full text-xs sm:text-sm shadow-md transition-all"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>{t.publication.orderBtn}</span>
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Book Synopsis & Chapters */}
          <div className="lg:col-span-7 space-y-8">
            
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-4">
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
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-4">
              <h3 className="font-serif font-bold text-xl text-slate-900 flex items-center gap-2">
                <Award className="w-5 h-5 text-blue-600" />
                <span>{t.publication.takeawaysTitle}</span>
              </h3>

              <div className="space-y-3">
                {[
                  t.publication.takeaway1,
                  t.publication.takeaway2,
                  t.publication.takeaway3,
                  t.publication.takeaway4,
                ].map((point, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-700">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Target Readership */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-4">
              <h3 className="font-serif font-bold text-xl text-slate-900 flex items-center gap-2">
                <User className="w-5 h-5 text-blue-600" />
                <span>{t.publication.targetReadership}</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                {featuredPublication.targetAudience.map((audience, idx) => (
                  <div key={idx} className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 flex items-center gap-2">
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
