import React from "react";
import { Link } from "react-router-dom";
import { groupInfo } from "@/data/businessData";
import { Phone, Mail, MapPin, MessageCircle, ArrowUpRight, Twitter, Instagram, Linkedin } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { useLanguage } from "@/context/LanguageContext";

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 pt-12 pb-8">
          {/* Column 1: Papeterie Saint François */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-xs uppercase tracking-wider">{t.footer.papTitle}</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <Link to="/papeterie" className="hover:text-blue-400 transition-colors">
                  {t.footer.papSchool}
                </Link>
              </li>
              <li>
                <Link to="/papeterie" className="hover:text-blue-400 transition-colors">
                  {t.footer.papOffice}
                </Link>
              </li>
              <li>
                <Link to="/papeterie" className="hover:text-blue-400 transition-colors">
                  {t.footer.papIt}
                </Link>
              </li>
              <li>
                <Link to="/papeterie" className="hover:text-blue-400 transition-colors">
                  {t.footer.papTraining}
                </Link>
              </li>
              <li>
                <Link to="/papeterie" className="hover:text-blue-400 transition-colors">
                  {t.footer.papEgov}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Joyful Advisor */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-xs uppercase tracking-wider">{t.footer.joyfulTitle}</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <Link to="/joyful-advisor" className="hover:text-blue-400 transition-colors">
                  {t.footer.joyfulAccounting}
                </Link>
              </li>
              <li>
                <Link to="/joyful-advisor" className="hover:text-blue-400 transition-colors">
                  {t.footer.joyfulProposals}
                </Link>
              </li>
              <li>
                <Link to="/joyful-advisor" className="hover:text-blue-400 transition-colors">
                  {t.footer.joyfulManagement}
                </Link>
              </li>
              <li>
                <Link to="/joyful-advisor" className="hover:text-blue-400 transition-colors">
                  {t.footer.joyfulTraining}
                </Link>
              </li>
              <li>
                <Link to="/publication" className="hover:text-blue-400 transition-colors flex items-center gap-1">
                  <span>{t.footer.publicationBy}</span>
                  <ArrowUpRight className="w-3 h-3 text-blue-400" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Hours */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-xs uppercase tracking-wider">
              {t.footer.contactLocation}
            </h4>
            <div className="space-y-2 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0" />
                <span>{groupInfo.address}</span>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  {groupInfo.phoneLines.map((line) => (
                    <a key={line} href={`tel:${line.replace(/\s/g, "")}`} className="block text-blue-300 hover:text-blue-200">
                      {line}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <a href={`mailto:${groupInfo.email}`} className="text-blue-300 hover:text-blue-200 break-all">
                  {groupInfo.email}
                </a>
              </div>
              <div className="pt-2">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-semibold text-xs"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>{t.footer.whatsapp}: +250 788 247 068</span>
                </a>
              </div>
            </div>
          </div>

        </div>

        <section className="sf-footer-social border-b border-slate-800" aria-labelledby="footer-social-title">
          <div className="sf-footer-social-copy">
            <h2 id="footer-social-title">{t.footer.socialTitle}</h2>
            <p>{t.footer.socialSubtitle}</p>
          </div>
          <div className="sf-footer-social-icons" aria-label={t.footer.socialTitle}>
            <a
              className="sf-footer-social-icon sf-footer-facebook"
              href="https://www.facebook.com/munyampundu.vedaste"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Vedaste on Facebook"
              title="Vedaste on Facebook"
            >
              <span aria-hidden="true">f</span>
            </a>
            <a
              className="sf-footer-social-icon"
              href="https://www.linkedin.com/in/munyampundu-v%C3%A9daste-4376522b0/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Vedaste on LinkedIn"
              title="Vedaste on LinkedIn"
            >
              <Linkedin aria-hidden="true" />
            </a>
            <a
              className="sf-footer-social-icon"
              href="https://x.com/munyampund53081"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Vedaste on X"
              title="Vedaste on X"
            >
              <Twitter aria-hidden="true" />
            </a>
            <a
              className="sf-footer-social-icon"
              href="https://www.instagram.com/vedaste_munyampundu/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Vedaste on Instagram"
              title="Vedaste on Instagram"
            >
              <Instagram aria-hidden="true" />
            </a>
            <a
              className="sf-footer-social-icon"
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              title="WhatsApp"
            >
              <MessageCircle aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* Bottom copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>{t.footer.copyright.replace("{year}", String(new Date().getFullYear()))}</p>
          <Link to="/admin" className="text-blue-400 hover:text-blue-300 font-medium">{t.footer.adminConsole}</Link>
        </div>
      </div>
    </footer>
  );
};
