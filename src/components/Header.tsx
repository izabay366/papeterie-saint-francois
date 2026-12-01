import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Globe, Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { businessLogos } from "@/data/businessData";

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const location = useLocation();
  const { language, setLanguage, t } = useLanguage();

  const navLinks = [
    { path: "/", label: t.nav.whoWeAre },
    { path: "/papeterie", label: t.nav.papeterie },
    { path: "/joyful-advisor", label: t.nav.joyful },
    { path: "/publication", label: t.nav.publication },
  ];

  const isActive = (path: string) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  const closeMobile = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200/90 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Left: Logo & Brand Name */}
          <Link to="/" onClick={closeMobile} className="sf-header-brand flex items-center gap-3 group">
            <div className="sf-header-logos" aria-label="Papeterie Saint François and Joyful Advisor">
              <span className="sf-header-logo">
                <img src={businessLogos.papeterie} alt="Papeterie Saint François logo" />
              </span>
              <span className="sf-header-logo">
                <img src={businessLogos.joyfulAdvisor} alt="Joyful Advisor logo" />
              </span>
            </div>
            <div>
              <span className="sf-header-brand-name font-serif font-bold text-lg tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors block">
                {t.nav.groupName}
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-600 block -mt-0.5">
                {t.nav.groupLabel}
              </span>
            </div>
          </Link>

          {/* Center: Navigation links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((tab) => {
              const active = isActive(tab.path);
              return (
                <Link
                  key={tab.path}
                  to={tab.path}
                  aria-current={active ? "page" : undefined}
                  className={`px-4 py-2.5 rounded-full text-sm font-semibold transition-all ${
                    active
                      ? "bg-blue-50 text-blue-700 shadow-sm"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  {tab.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Actions */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Language Selector Dropdown */}
            <div className="relative">
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors"
                title={t.nav.languageTitle}
              >
                <Globe className="w-3.5 h-3.5 text-blue-600" />
                <span>{language === 'EN' ? 'English (EN)' : language === 'RW' ? 'Kinyarwanda (RW)' : 'Français (FR)'}</span>
              </button>

              {langDropdownOpen && (
                <div
                  className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-slate-200 p-2 z-50 animate-fadeIn"
                  onMouseLeave={() => setLangDropdownOpen(false)}
                >
                  <button
                    onClick={() => {
                      setLanguage('EN');
                      setLangDropdownOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold ${
                      language === 'EN' ? 'bg-blue-50 text-blue-600 font-bold' : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>{t.nav.english}</span>
                    {language === 'EN' && <Check className="w-3.5 h-3.5 text-blue-600" />}
                  </button>

                  <button
                    onClick={() => {
                      setLanguage('RW');
                      setLangDropdownOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold ${
                      language === 'RW' ? 'bg-blue-50 text-blue-600 font-bold' : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>{t.nav.kinyarwanda}</span>
                    {language === 'RW' && <Check className="w-3.5 h-3.5 text-blue-600" />}
                  </button>

                  <button
                    onClick={() => {
                      setLanguage('FR');
                      setLangDropdownOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold ${
                      language === 'FR' ? 'bg-blue-50 text-blue-600 font-bold' : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>{t.nav.french}</span>
                    {language === 'FR' && <Check className="w-3.5 h-3.5 text-blue-600" />}
                  </button>
                </div>
              )}
            </div>

            {/* Contact Us Solid Blue Rounded Button */}
            <Link
              to="/contact"
              className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-5 py-2 text-xs font-bold shadow-sm hover:shadow transition-all"
            >
              {t.nav.contactUs}
            </Link>
          </div>

          {/* Mobile hamburger menu button */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={() => setLanguage(language === 'EN' ? 'RW' : language === 'RW' ? 'FR' : 'EN')}
              className="px-2.5 py-1 rounded-full border border-slate-200 text-xs font-bold text-slate-700 bg-slate-50"
            >
              {language === 'EN' ? 'RW' : language === 'RW' ? 'FR' : 'EN'}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-lg text-slate-700 hover:text-blue-600 hover:bg-slate-100 transition-colors focus:outline-none"
              aria-label={t.nav.toggleMenu}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm" onClick={closeMobile}>
          <div
            className="fixed top-0 right-0 w-4/5 max-w-sm h-full bg-white shadow-2xl p-6 flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="sf-header-logos sf-header-logos--drawer" aria-label="Papeterie Saint François and Joyful Advisor">
                    <span className="sf-header-logo">
                      <img src={businessLogos.papeterie} alt="Papeterie Saint François logo" />
                    </span>
                    <span className="sf-header-logo">
                      <img src={businessLogos.joyfulAdvisor} alt="Joyful Advisor logo" />
                    </span>
                  </div>
                  <span className="font-serif font-bold text-sm text-slate-900">
                    {t.nav.groupName}
                  </span>
                </div>
                <button
                  onClick={closeMobile}
                  className="p-2 text-slate-400 hover:text-slate-900 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Language Selection in mobile drawer */}
              <div className="mt-4 p-2 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-around text-xs font-bold">
                <button
                  onClick={() => setLanguage('EN')}
                  className={`flex-1 py-1.5 rounded-xl transition-all ${
                    language === 'EN' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600'
                  }`}
                >
                  {t.nav.english}
                </button>
                <button
                  onClick={() => setLanguage('RW')}
                  className={`flex-1 py-1.5 rounded-xl transition-all ${
                    language === 'RW' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600'
                  }`}
                >
                  {t.nav.kinyarwanda}
                </button>
                <button
                  onClick={() => setLanguage('FR')}
                  className={`flex-1 py-1.5 rounded-xl transition-all ${
                    language === 'FR' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600'
                  }`}
                >
                  {t.nav.french}
                </button>
              </div>

              {/* Mobile Navigation Links */}
              <nav className="mt-6 space-y-2">
                {navLinks.map((tab) => {
                  const active = isActive(tab.path);
                  return (
                    <Link
                      key={tab.path}
                      to={tab.path}
                      onClick={closeMobile}
                      className={`block px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                        active
                          ? "bg-blue-50 text-blue-600 font-bold"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      {tab.label}
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="pt-6 border-t border-slate-100 space-y-3">
              <Link
                to="/contact"
                onClick={closeMobile}
                className="w-full inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-full text-sm shadow-md"
              >
                {t.nav.contactUs}
              </Link>
            </div>

          </div>
        </div>
      )}
    </header>
  );
};
