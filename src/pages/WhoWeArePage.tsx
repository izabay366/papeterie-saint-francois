import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/context/LanguageContext";
import { businessLogos } from "@/data/businessData";
import { ArrowRight } from "lucide-react";

export const WhoWeArePage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen">
      {/* Video background hero */}
      <section className="sf-who-hero relative isolate overflow-hidden text-white py-20 lg:py-28 px-4 text-center">
        <video
          className="sf-who-hero-video"
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src="/digital-media-wallpaper.mp4" type="video/mp4" />
        </video>
        <div className="sf-who-hero-content relative z-10 max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-xs font-semibold tracking-wide uppercase">
            <span>{t.whoWeAre.badge}</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            {t.whoWeAre.heroHeadline}
          </h1>

          <p className="text-base sm:text-lg text-blue-100 max-w-2xl mx-auto leading-relaxed">
            {t.whoWeAre.heroSub}
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/papeterie"
              className="bg-white text-blue-600 hover:bg-blue-50 font-bold px-7 py-3.5 rounded-full text-sm shadow-md transition-all flex items-center gap-2"
            >
              <span>{t.whoWeAre.explorePapeterie}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/joyful-advisor"
              className="bg-blue-700/80 hover:bg-blue-800 text-white font-bold px-7 py-3.5 rounded-full text-sm border border-white/30 transition-all flex items-center gap-2"
            >
              <span>{t.whoWeAre.exploreJoyful}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Two Business Units Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
            <h2 className="text-3xl font-serif font-bold text-slate-900">
              {t.whoWeAre.twoCompaniesTitle}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              {t.whoWeAre.twoCompaniesSub}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Unit 1: Papeterie Saint François */}
            <div className="sf-company-card sf-company-card--papeterie rounded-3xl p-8 border shadow-sm hover:shadow-lg transition-all flex flex-col justify-between group">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-16 h-16 rounded-2xl bg-white border border-orange-100 p-1.5 flex items-center justify-center shrink-0">
                    <img
                      src={businessLogos.papeterie}
                      alt="Papeterie Saint François logo"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="text-xs font-bold text-orange-600 bg-orange-50 px-3 py-1 rounded-full border border-orange-100">
                    {t.whoWeAre.papeterieBadge}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                  {t.whoWeAre.papeterieTitle}
                </h3>

                <p className="text-slate-600 text-sm leading-relaxed">
                  {t.whoWeAre.papeterieDesc}
                </p>

                <div className="space-y-2 pt-2 text-xs text-slate-700">
                  <div className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" aria-hidden="true" />
                    <span>{t.whoWeAre.papeterieBullet1}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" aria-hidden="true" />
                    <span>{t.whoWeAre.papeterieBullet2}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" aria-hidden="true" />
                    <span>{t.whoWeAre.papeterieBullet3}</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">{t.whoWeAre.papeterieCaption}</span>
                <Link
                  to="/papeterie"
                  className="sf-company-link inline-flex items-center gap-1.5 font-bold text-sm"
                >
                  <span>{t.whoWeAre.explorePapeterie}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Unit 2: Joyful Advisor */}
            <div className="sf-company-card sf-company-card--joyful rounded-3xl p-8 border shadow-sm hover:shadow-lg transition-all flex flex-col justify-between group">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-16 h-16 rounded-2xl bg-white border border-emerald-100 p-1.5 flex items-center justify-center shrink-0">
                    <img
                      src={businessLogos.joyfulAdvisor}
                      alt="Joyful Advisor logo"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
                    {t.whoWeAre.joyfulBadge}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                  {t.whoWeAre.joyfulTitle}
                </h3>

                <p className="text-slate-600 text-sm leading-relaxed">
                  {t.whoWeAre.joyfulDesc}
                </p>

                <div className="space-y-2 pt-2 text-xs text-slate-700">
                  <div className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" aria-hidden="true" />
                    <span>{t.whoWeAre.joyfulBullet1}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" aria-hidden="true" />
                    <span>{t.whoWeAre.joyfulBullet2}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" aria-hidden="true" />
                    <span>{t.whoWeAre.joyfulBullet3}</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">{t.whoWeAre.joyfulCaption}</span>
                <Link
                  to="/joyful-advisor"
                  className="sf-company-link inline-flex items-center gap-1.5 font-bold text-sm"
                >
                  <span>{t.whoWeAre.exploreJoyful}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Vision and mission */}
      <section className="py-16 sm:py-20 border-t border-slate-100/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
            <div className="sf-purpose-card sf-purpose-card--vision rounded-3xl border border-blue-100 p-8 sm:p-10 shadow-sm">
              <h3 className="font-serif font-bold text-lg text-slate-900">{t.whoWeAre.visionTitle}</h3>
              <p className="mt-4 max-w-prose text-slate-700 text-sm sm:text-base leading-relaxed">
                {t.whoWeAre.visionDesc}
              </p>
            </div>

            <div className="sf-purpose-card sf-purpose-card--mission rounded-3xl border border-amber-100 p-8 sm:p-10 shadow-sm">
              <h3 className="font-serif font-bold text-lg text-slate-900">{t.whoWeAre.missionTitle}</h3>
              <p className="mt-4 max-w-prose text-slate-700 text-sm sm:text-base leading-relaxed">
                {t.whoWeAre.missionDesc}
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Featured Publication Preview Banner */}
      <section className="py-8 sm:py-10">
        <div className="sf-publication-promo max-w-5xl mx-auto px-6 py-8 sm:px-10 sm:py-9 rounded-3xl border border-amber-300/70 border-l-8 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-flex text-xs font-bold uppercase tracking-wider text-slate-900 bg-amber-300 px-3 py-1 rounded-full">
              {t.whoWeAre.pubBadge}
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              {t.whoWeAre.pubTitle}
            </h3>
            <p className="text-blue-50 text-sm max-w-xl leading-relaxed">
              {t.whoWeAre.pubDesc}
            </p>
          </div>

          <Link
            to="/publication"
            className="inline-flex items-center gap-2 bg-amber-300 hover:bg-amber-200 text-slate-950 font-bold px-6 py-3.5 rounded-full text-xs sm:text-sm shadow-lg transition-all hover:-translate-y-0.5 shrink-0"
          >
            <span>{t.whoWeAre.pubBtn}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};
