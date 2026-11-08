import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Lightbulb, Send, CheckCircle, X, Sparkles } from "lucide-react";

interface IdeaSubmissionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const IdeaSubmissionModal: React.FC<IdeaSubmissionModalProps> = ({ isOpen, onClose }) => {
  const { language } = useLanguage();
  const [authorName, setAuthorName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [ideaCategory, setIdeaCategory] = useState("Stationery & Products");
  const [ideaText, setIdeaText] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const isRw = language === "RW";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setAuthorName("");
    setContactPhone("");
    setIdeaText("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-white max-w-lg w-full rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-fadeIn"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="p-6 bg-gradient-to-r from-blue-700 to-blue-900 text-white flex justify-between items-start">
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-200 bg-white/10 px-2.5 py-0.5 rounded-full">
              {isRw ? "Ibitecyerezo & Inama" : "Community & Business Feedback"}
            </span>
            <h3 className="font-serif font-bold text-xl text-white flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-amber-300" />
              <span>{isRw ? "Sangiza Igitekerezo cyawe" : "Share Your Ideas & Suggestions"}</span>
            </h3>
          </div>
          <button onClick={onClose} className="p-1.5 text-blue-200 hover:text-white rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {submitted ? (
            <div className="py-8 text-center space-y-3 bg-emerald-50 border border-emerald-100 rounded-2xl p-6">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle className="w-6 h-6" />
              </div>
              <h4 className="font-serif font-bold text-lg text-slate-900">
                {isRw ? "Murakoze Cyane ku Gitekerezo Cyanyu!" : "Thank You for Your Suggestion!"}
              </h4>
              <p className="text-xs text-slate-600 max-w-sm mx-auto leading-relaxed">
                {isRw
                  ? `Igitekerezo cyanyu cyakiriwe n'ubuyobozi bwa Saint François Business Group. Tuzabisuzuma twitonze kandi turabashimira umusanzu wanyu.`
                  : `Your valuable idea has been received by the management of Saint François Business Group. We review all feedback regularly to improve our services.`}
              </p>
              <button
                onClick={handleReset}
                className="mt-2 text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full transition-all"
              >
                {isRw ? "Funga" : "Close"}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
              <p className="text-slate-600 text-xs leading-relaxed">
                {isRw
                  ? "Dufasha kumenya ibyo wakwifuza ko twongera mu bicuruzwa byacu, amahugurwa mashya yakunganira urubyiruko, cyangwa uburyo bwo kurushaho kukunogera."
                  : "Help us expand our product offerings, suggest new computer or entrepreneurship training courses, or propose collaborative partnerships."}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    {isRw ? "Amazina Yanyu *" : "Your Name *"}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Aimable Bizimana"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    className="w-full text-xs p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    {isRw ? "Telefone / WhatsApp *" : "Phone / WhatsApp *"}
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +250 788 000 000"
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    className="w-full text-xs p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  {isRw ? "Icyiciro cy'Igitekerezo" : "Suggestion Category"}
                </label>
                <select
                  value={ideaCategory}
                  onChange={(e) => setIdeaCategory(e.target.value)}
                  className="w-full text-xs p-3 bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="New Stationery or Office Materials">
                    {isRw ? "Ibicuruzwa bishya bya Papeterie (Stationery)" : "New Stationery or Office Materials"}
                  </option>
                  <option value="Computer Training Courses">
                    {isRw ? "Amahugurwa mashya ya Mudasobwa" : "Computer Training Courses"}
                  </option>
                  <option value="Joyful Advisor Consultancy & Services">
                    {isRw ? "Serivisi z'Ubujyanama za Joyful Advisor" : "Joyful Advisor Consultancy & Services"}
                  </option>
                  <option value="Customer Care & Service Improvement">
                    {isRw ? "Kunoza imitangire ya Serivisi" : "Customer Care & Service Improvement"}
                  </option>
                  <option value="Partnership & Sponsorship">
                    {isRw ? "Ubufatanye mu Bucuruzi" : "Partnership & Collaboration"}
                  </option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  {isRw ? "Sobanura Igitekerezo cyawe *" : "Your Suggestion Details *"}
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder={
                    isRw
                      ? "Tanga ibisobanuro by'igitekerezo cyawe..."
                      : "Describe your idea, new items needed in your school or office, or recommended improvements..."
                  }
                  value={ideaText}
                  onChange={(e) => setIdeaText(e.target.value)}
                  className="w-full text-xs p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-full text-xs shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isRw ? "Ohereza Igitekerezo" : "Submit Suggestion"}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

