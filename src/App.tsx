import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { LanguageProvider, useLanguage } from "@/context/LanguageContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhoWeArePage } from "@/pages/WhoWeArePage";
import { PapeteriePage } from "@/pages/PapeteriePage";
import { JoyfulAdvisorPage } from "@/pages/JoyfulAdvisorPage";
import { PublicationPage } from "@/pages/PublicationPage";
import { ContactPage } from "@/pages/ContactPage";
import { AdminDashboard } from "@/pages/admin/AdminDashboard";
import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";

function FloatingWhatsAppAction() {
  const { t } = useLanguage();

  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 bg-emerald-500 hover:bg-emerald-600 text-white p-3.5 rounded-full shadow-xl hover:shadow-2xl hover:scale-105 transition-all flex items-center gap-2 group border-2 border-white"
      title={t.nav.chatWhatsApp}
    >
      <MessageCircle className="w-6 h-6 fill-white text-emerald-500" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out text-xs font-bold pr-1">
        {t.nav.chatWhatsApp}
      </span>
    </a>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <Router>
        <AppContent />
      </Router>
    </LanguageProvider>
  );
}

function AppContent() {
  const isAdminPage = useLocation().pathname === "/admin";

  return (
    <div className={`${isAdminPage ? "min-h-screen" : "sf-site-background min-h-screen"} flex flex-col font-sans antialiased text-slate-800 selection:bg-blue-600 selection:text-white`}>
      {!isAdminPage && <Header />}

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<WhoWeArePage />} />
          <Route path="/papeterie" element={<PapeteriePage />} />
          <Route path="/joyful-advisor" element={<JoyfulAdvisorPage />} />
          <Route path="/publication" element={<PublicationPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </main>

      {!isAdminPage && <Footer />}
      {!isAdminPage && <FloatingWhatsAppAction />}
    </div>
  );
}

export default App;
