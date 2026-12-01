import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { businessLogos, papeterieProducts, papeterieServices, joyfulServices } from "@/data/businessData";
import { api, CustomerInquiry, IdeaSubmission } from "@/services/api";
import { ProductItem, ServiceItem } from "@/types";
import { supabase, supabaseConfigError } from "@/lib/supabase";
import type { Session } from "@supabase/supabase-js";
import {
  Package,
  Briefcase,
  MessageSquare,
  Lightbulb,
  LogOut,
  Lock,
  ArrowLeft,
  Pencil,
  Trash2
} from "lucide-react";

type ProductFormState = Omit<ProductItem, "id">;
type ServiceFormState = Omit<ServiceItem, "id" | "deliverables" | "partnerLogos"> & {
  deliverablesText: string;
  partnerLogosText: string;
};

const emptyProductForm: ProductFormState = {
  name: "",
  nameRw: "",
  category: "school",
  description: "",
  imageUrl: "",
  priceRwf: 0,
  priceUsd: 0,
  unit: "per unit",
  inStock: true,
  featured: false,
};

const emptyServiceForm: ServiceFormState = {
  title: "",
  category: "it_training",
  description: "",
  imageUrl: "",
  badge: "",
  deliverablesText: "",
  partnerLogosText: "",
};

export const AdminDashboard: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [authStep, setAuthStep] = useState<"credentials" | "enroll" | "verify">("credentials");
  const [authBusy, setAuthBusy] = useState(false);
  const [mfaCode, setMfaCode] = useState("");
  const [mfaFactorId, setMfaFactorId] = useState("");
  const [mfaQrCode, setMfaQrCode] = useState("");
  const [mfaSecret, setMfaSecret] = useState("");

  const [activeTab, setActiveTab] = useState<"overview" | "inquiries" | "ideas" | "products" | "services">("overview");

  const [adminToken, setAdminToken] = useState("");
  const [inquiries, setInquiries] = useState<CustomerInquiry[]>([]);
  const [ideas, setIdeas] = useState<IdeaSubmission[]>([]);
  const [products, setProducts] = useState<ProductItem[]>(papeterieProducts);
  const [services, setServices] = useState<ServiceItem[]>([...papeterieServices, ...joyfulServices]);
  const [catalogError, setCatalogError] = useState("");
  const [catalogMessage, setCatalogMessage] = useState("");
  const [isProductFormOpen, setProductFormOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [productForm, setProductForm] = useState<ProductFormState>(emptyProductForm);
  const [isProductImageUploading, setProductImageUploading] = useState(false);
  const [isServiceFormOpen, setServiceFormOpen] = useState(false);
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [serviceForm, setServiceForm] = useState<ServiceFormState>(emptyServiceForm);

  useEffect(() => {
    if (!supabase) return;
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setAdminToken(session?.access_token || "");
    });
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!adminToken || !isAuthenticated) return;
    async function loadData() {
      const [inqs, ids] = await Promise.all([
        api.getInquiries(adminToken),
        api.getIdeas(adminToken),
      ]);
      setInquiries(inqs);
      setIdeas(ids);
    }
    loadData().catch((error: unknown) => {
      setCatalogError(error instanceof Error ? error.message : "Could not load admin records.");
    });
  }, [adminToken, isAuthenticated]);

  const loadCatalog = async (token: string) => {
    const [items, serviceCatalog] = await Promise.all([
      api.getProducts(),
      api.getAdminServices(token),
    ]);
    const loadedServices = serviceCatalog.initialized
      ? serviceCatalog.services
      : await api.initializeServices([...papeterieServices, ...joyfulServices], token);
    setProducts(items);
    setServices(loadedServices);
  };

  const finishAdminLogin = async (session: Session) => {
    await loadCatalog(session.access_token);
    setAdminToken(session.access_token);
    setLoginEmail(session.user.email || loginEmail);
    setIsAuthenticated(true);
    setAuthStep("credentials");
    setLoginPassword("");
    setMfaCode("");
    setMfaFactorId("");
    setMfaQrCode("");
    setMfaSecret("");
    setLoginError("");
  };

  const continueWithMfa = async (session: Session) => {
    if (!supabase) throw new Error("Supabase authentication is not configured for this website.");

    const { data: assurance, error: assuranceError } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
    if (assuranceError) throw assuranceError;
    if (assurance.currentLevel === "aal2" && assurance.nextLevel === "aal2") {
      await finishAdminLogin(session);
      return;
    }

    const { data: factors, error: factorsError } = await supabase.auth.mfa.listFactors();
    if (factorsError) throw factorsError;

    const verifiedFactor = factors.totp.find(factor => factor.status === "verified");
    if (verifiedFactor) {
      setMfaFactorId(verifiedFactor.id);
      setAuthStep("verify");
      return;
    }

    for (const factor of factors.totp) {
      const { error } = await supabase.auth.mfa.unenroll({ factorId: factor.id });
      if (error) throw error;
    }

    const { data: enrollment, error: enrollmentError } = await supabase.auth.mfa.enroll({
      factorType: "totp",
      friendlyName: "Saint Francois Admin",
    });
    if (enrollmentError) throw enrollmentError;

    setMfaFactorId(enrollment.id);
    setMfaQrCode(enrollment.totp.qr_code);
    setMfaSecret(enrollment.totp.secret);
    setAuthStep("enroll");
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setAuthBusy(true);
    try {
      if (!supabase) {
        throw new Error(supabaseConfigError || "Supabase authentication is not configured in the frontend environment.");
      }
      const { data, error } = await supabase.auth.signInWithPassword({
        email: loginEmail.trim(),
        password: loginPassword,
      });
      if (error) throw error;
      if (!data.session) throw new Error("Supabase did not create an admin session.");
      setLoginPassword("");
      await continueWithMfa(data.session);
    } catch (error) {
      setLoginError(error instanceof Error ? error.message : "Could not sign in.");
    } finally {
      setAuthBusy(false);
    }
  };

  const handleMfaVerification = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setAuthBusy(true);
    try {
      if (!supabase || !mfaFactorId) {
        throw new Error("The authenticator setup is incomplete. Sign in again to restart it.");
      }
      const { data: challenge, error: challengeError } = await supabase.auth.mfa.challenge({
        factorId: mfaFactorId,
      });
      if (challengeError) throw challengeError;

      const { error: verifyError } = await supabase.auth.mfa.verify({
        factorId: mfaFactorId,
        challengeId: challenge.id,
        code: mfaCode.trim(),
      });
      if (verifyError) throw verifyError;

      const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
      if (sessionError) throw sessionError;
      if (!sessionData.session) throw new Error("The verified admin session could not be loaded.");
      await finishAdminLogin(sessionData.session);
    } catch (error) {
      setLoginError(error instanceof Error ? error.message : "Authenticator verification failed.");
    } finally {
      setAuthBusy(false);
    }
  };

  const updateInquiryStatus = async (id?: string, status?: string) => {
    if (!id || !status) return;
    try {
      await api.updateInquiryStatus(id, status, adminToken);
      setInquiries(prev => prev.map(inq => inq.id === id ? { ...inq, status } : inq));
      setCatalogError("");
    } catch (error) {
      setCatalogError(error instanceof Error ? error.message : "Could not update inquiry.");
    }
  };

  const removeInquiry = async (inquiry: CustomerInquiry) => {
    if (!inquiry.id || !window.confirm(`Delete the inquiry from ${inquiry.customerName}? This cannot be undone.`)) return;
    try {
      await api.deleteInquiry(inquiry.id, adminToken);
      setInquiries(prev => prev.filter(item => item.id !== inquiry.id));
      setCatalogMessage("Inquiry deleted.");
      setCatalogError("");
    } catch (error) {
      setCatalogError(error instanceof Error ? error.message : "Could not delete inquiry.");
      setCatalogMessage("");
    }
  };

  const removeIdea = async (idea: IdeaSubmission) => {
    if (!idea.id || !window.confirm(`Delete the community idea from ${idea.authorName}? This cannot be undone.`)) return;
    try {
      await api.deleteIdea(idea.id, adminToken);
      setIdeas(prev => prev.filter(item => item.id !== idea.id));
      setCatalogMessage("Community idea deleted.");
      setCatalogError("");
    } catch (error) {
      setCatalogError(error instanceof Error ? error.message : "Could not delete community idea.");
      setCatalogMessage("");
    }
  };

  const editProduct = (product: ProductItem) => {
    setEditingProductId(product.id);
    setProductForm({ ...product, nameRw: product.nameRw || "", imageUrl: product.imageUrl || "" });
    setProductFormOpen(true);
    setCatalogError("");
    setCatalogMessage("");
  };

  const uploadProductImage = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const supportedTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!supportedTypes.includes(file.type)) {
      setCatalogError("Choose a JPG, PNG, or WebP image.");
      event.target.value = "";
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setCatalogError("Choose an image smaller than 5 MB.");
      event.target.value = "";
      return;
    }

    setProductImageUploading(true);
    setCatalogError("");
    setCatalogMessage("");
    try {
      const imageUrl = await api.uploadProductImage(file, adminToken);
      setProductForm(current => ({ ...current, imageUrl }));
    } catch (error) {
      setCatalogError(error instanceof Error ? error.message : "Could not upload product image.");
    } finally {
      setProductImageUploading(false);
      event.target.value = "";
    }
  };

  const saveProduct = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      const values = {
        ...productForm,
        name: productForm.name.trim(),
        description: productForm.description.trim(),
        imageUrl: productForm.imageUrl?.trim() || "",
        priceRwf: Number(productForm.priceRwf),
        priceUsd: Number(productForm.priceUsd),
      };
      const saved = editingProductId
        ? await api.updateProduct({ ...values, id: editingProductId }, adminToken)
        : await api.createProduct(values, adminToken);
      setProducts(prev => editingProductId
        ? prev.map(product => product.id === saved.id ? saved : product)
        : [saved, ...prev]);
      setProductFormOpen(false);
      setEditingProductId(null);
      setProductForm(emptyProductForm);
      setCatalogMessage("Product saved.");
      setCatalogError("");
    } catch (error) {
      setCatalogError(error instanceof Error ? error.message : "Could not save product.");
    }
  };

  const removeProduct = async (product: ProductItem) => {
    if (!window.confirm(`Delete "${product.name}" from the catalog?`)) return;
    try {
      await api.deleteProduct(product.id, adminToken);
      setProducts(prev => prev.filter(item => item.id !== product.id));
      setCatalogMessage("Product deleted.");
      setCatalogError("");
    } catch (error) {
      setCatalogError(error instanceof Error ? error.message : "Could not delete product.");
    }
  };

  const editService = (service: ServiceItem) => {
    setEditingServiceId(service.id);
    setServiceForm({
      title: service.title,
      category: service.category,
      description: service.description,
      imageUrl: service.imageUrl || "",
      badge: service.badge || "",
      deliverablesText: service.deliverables.join("\n"),
      partnerLogosText: service.partnerLogos?.join("\n") || "",
    });
    setServiceFormOpen(true);
    setCatalogError("");
    setCatalogMessage("");
  };

  const saveService = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      const values = {
        title: serviceForm.title.trim(),
        category: serviceForm.category,
        description: serviceForm.description.trim(),
        imageUrl: serviceForm.imageUrl?.trim() || "",
        badge: serviceForm.badge?.trim() || "",
        deliverables: serviceForm.deliverablesText.split("\n").map(item => item.trim()).filter(Boolean),
        partnerLogos: serviceForm.category === "egov_secretariat" ||
          serviceForm.category === "it_training" ||
          serviceForm.category === "training"
          ? serviceForm.partnerLogosText.split("\n").map(item => item.trim()).filter(Boolean)
          : [],
      };
      const saved = editingServiceId
        ? await api.updateService({ ...values, id: editingServiceId }, adminToken)
        : await api.createService(values, adminToken);
      setServices(prev => editingServiceId
        ? prev.map(service => service.id === saved.id ? saved : service)
        : [saved, ...prev]);
      setServiceFormOpen(false);
      setEditingServiceId(null);
      setServiceForm(emptyServiceForm);
      setCatalogMessage("Service saved.");
      setCatalogError("");
    } catch (error) {
      setCatalogError(error instanceof Error ? error.message : "Could not save service.");
    }
  };

  const removeService = async (service: ServiceItem) => {
    if (!window.confirm(`Delete "${service.title}" from the services?`)) return;
    try {
      await api.deleteService(service.id, adminToken);
      setServices(prev => prev.filter(item => item.id !== service.id));
      setCatalogMessage("Service deleted.");
      setCatalogError("");
    } catch (error) {
      setCatalogError(error instanceof Error ? error.message : "Could not delete service.");
    }
  };

  const handleLogout = async () => {
    try {
      if (!supabase) throw new Error("Supabase authentication is not configured.");
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
    } catch (error) {
      setLoginError(error instanceof Error ? error.message : "Could not end the admin session.");
    } finally {
      setAdminToken("");
      setIsAuthenticated(false);
      setAuthStep("credentials");
      setMfaFactorId("");
      setMfaQrCode("");
      setMfaSecret("");
      setMfaCode("");
    }
  };

  const cancelMfaSetup = async () => {
    try {
      if (supabase) {
        const { error } = await supabase.auth.signOut();
        if (error) throw error;
      }
    } catch (error) {
      setLoginError(error instanceof Error ? error.message : "Could not cancel authenticator setup.");
    } finally {
      setAdminToken("");
      setIsAuthenticated(false);
      setAuthStep("credentials");
      setMfaFactorId("");
      setMfaQrCode("");
      setMfaSecret("");
      setMfaCode("");
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="admin-login min-h-screen text-white flex items-center justify-center p-4">
        <div className="admin-login-card max-w-md w-full rounded-3xl p-8 space-y-6 shadow-2xl">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-blue-600/20 text-blue-400 border border-blue-500/30 flex items-center justify-center mx-auto">
              <Lock className="w-6 h-6" />
            </div>
            <h2 className="font-serif font-bold text-2xl text-white">Owner Admin Portal</h2>
            <p className="text-xs text-slate-400">
              Saint François Business Group • Protected Management Console
            </p>
          </div>

          {loginError && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-300 text-xs p-3 rounded-xl text-center">
              {loginError}
            </div>
          )}

          {authStep === "credentials" && (
            <form onSubmit={handleLogin} className="space-y-4 text-xs">
              <div>
                <label className="text-slate-300 block mb-1 font-semibold">Owner Email</label>
                <input
                  type="email"
                  required
                  autoComplete="username"
                  placeholder="admin@saintfrancoisgroup.rw"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="text-slate-300 block mb-1 font-semibold">Password</label>
                <input
                  type="password"
                  required
                  autoComplete="current-password"
                  placeholder="••••••••••••"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <button
                type="submit"
                disabled={authBusy}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-full text-xs transition-all shadow-md mt-2 disabled:cursor-wait disabled:opacity-60"
              >
                {authBusy ? "Checking credentials…" : "Continue securely"}
              </button>
            </form>
          )}

          {authStep === "enroll" && (
            <div className="space-y-4 text-center text-xs">
              <div>
                <h3 className="font-bold text-white">Set up your authenticator</h3>
                <p className="mt-1 text-slate-400">
                  Scan this QR code with an authenticator app on your phone. The app will generate a new sign-in code; no SMS is sent.
                </p>
              </div>
              {mfaQrCode && (
                <img
                  src={mfaQrCode}
                  alt="One-time QR code for setting up admin two-factor authentication"
                  className="mx-auto h-44 w-44 rounded-xl bg-white p-2"
                />
              )}
              {mfaSecret && (
                <p className="text-left text-slate-400">
                  Can’t scan? Enter this setup key in your authenticator app:
                  <code className="mt-2 block break-all rounded-lg bg-slate-950 p-3 text-center text-blue-200 select-all">
                    {mfaSecret}
                  </code>
                </p>
              )}
              <form onSubmit={handleMfaVerification} className="space-y-3 text-left">
                <label htmlFor="admin-mfa-code" className="text-slate-300 block font-semibold">
                  Enter the 6-digit code from your app
                </label>
                <input
                  id="admin-mfa-code"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  pattern="[0-9]{6}"
                  maxLength={6}
                  required
                  value={mfaCode}
                  onChange={(e) => setMfaCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-center text-lg tracking-[0.4em] text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                <button
                  type="submit"
                  disabled={authBusy || mfaCode.length !== 6}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-full text-xs transition-all shadow-md disabled:cursor-wait disabled:opacity-60"
                >
                  {authBusy ? "Verifying…" : "Verify and enable protection"}
                </button>
              </form>
              <button
                type="button"
                onClick={cancelMfaSetup}
                className="text-slate-400 hover:text-white"
              >
                Cancel setup
              </button>
            </div>
          )}

          {authStep === "verify" && (
            <div className="space-y-4 text-xs">
              <div className="text-center">
                <h3 className="font-bold text-white">Verify it’s you</h3>
                <p className="mt-1 text-slate-400">
                  Open your authenticator app and enter its current 6-digit code.
                </p>
              </div>
              <form onSubmit={handleMfaVerification} className="space-y-3">
                <label htmlFor="admin-mfa-code" className="text-slate-300 block font-semibold">
                  Authenticator code
                </label>
                <input
                  id="admin-mfa-code"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  pattern="[0-9]{6}"
                  maxLength={6}
                  required
                  value={mfaCode}
                  onChange={(e) => setMfaCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-center text-lg tracking-[0.4em] text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                <button
                  type="submit"
                  disabled={authBusy || mfaCode.length !== 6}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-full text-xs transition-all shadow-md disabled:cursor-wait disabled:opacity-60"
                >
                  {authBusy ? "Verifying…" : "Verify and sign in"}
                </button>
              </form>
              <div className="text-center">
                <button
                  type="button"
                  onClick={cancelMfaSetup}
                  className="text-slate-400 hover:text-white"
                >
                  Cancel sign-in
                </button>
              </div>
            </div>
          )}

          <div className="flex justify-center pt-1">
            <Link
              to="/"
              className="group inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/40 px-4 py-2.5 text-xs font-semibold text-slate-300 transition-colors hover:border-blue-400/50 hover:bg-blue-500/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
            >
              <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
              Return to Public Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const totalProducts = products.length;
  const totalServices = services.length;
  const newInquiriesCount = inquiries.filter(i => i.status === "new").length;
  const newIdeasCount = ideas.filter(i => i.status === "new").length;

  return (
    <div className="admin-dashboard min-h-screen flex flex-col">
      <video
        className="admin-background-video"
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        tabIndex={-1}
      >
        <source src="/admin-dashboard-background.mp4" type="video/mp4" />
      </video>
      <div className="admin-background-overlay" aria-hidden="true" />

      {/* Admin Header */}
      <header className="admin-topbar text-white py-4 px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="admin-brand-logos" aria-label="Papeterie Saint François and Joyful Advisor">
            <div className="admin-brand-logo">
              <img src={businessLogos.papeterie} alt="Papeterie Saint François logo" />
            </div>
            <div className="admin-brand-logo">
              <img src={businessLogos.joyfulAdvisor} alt="Joyful Advisor logo" />
            </div>
          </div>
          <div>
            <h1 className="font-bold text-sm">Saint François Business Group</h1>
            <span className="text-[11px] text-slate-400">Papeterie · Joyful Advisor · Signed in as {loginEmail}</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link to="/" className="admin-topbar-link text-xs text-slate-300 hover:text-white px-3 py-2 rounded-lg border border-slate-700">
            View Public Site
          </Link>
          <button
            onClick={handleLogout}
            className="admin-logout flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </header>

      {/* Main Admin Area */}
      <div className="admin-content max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="admin-welcome">
          <div>
            <span className="admin-eyebrow">Management overview</span>
            <h2>Good to see you</h2>
            <p>Keep track of your catalog and the latest messages from your community.</p>
          </div>
          <div className="admin-date">
            <span>Today</span>
            <strong>{new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}</strong>
          </div>
        </div>

        <div className="admin-metrics grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="admin-metric-card admin-metric-card--products bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <div className="admin-metric-icon"><Package aria-hidden="true" /></div>
            <div className="admin-metric-label">Catalog products</div>
            <div className="admin-metric-value">{totalProducts}</div>
            <span className="admin-metric-note">All published live</span>
          </div>

          <div className="admin-metric-card admin-metric-card--services bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <div className="admin-metric-icon"><Briefcase aria-hidden="true" /></div>
            <div className="admin-metric-label">Active services</div>
            <div className="admin-metric-value">{totalServices}</div>
            <span className="admin-metric-note">Papeterie & Joyful Advisor</span>
          </div>

          <div className="admin-metric-card admin-metric-card--inquiries bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <div className="admin-metric-icon"><MessageSquare aria-hidden="true" /></div>
            <div className="admin-metric-label">New inquiries</div>
            <div className="admin-metric-value">{newInquiriesCount}</div>
            <span className="admin-metric-note">{inquiries.length} total received</span>
          </div>

          <div className="admin-metric-card admin-metric-card--ideas bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <div className="admin-metric-icon"><Lightbulb aria-hidden="true" /></div>
            <div className="admin-metric-label">Idea submissions</div>
            <div className="admin-metric-value">{newIdeasCount}</div>
            <span className="admin-metric-note">Community recommendations</span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="admin-tabs flex items-center gap-2 border-b border-slate-200 pb-3" role="tablist" aria-label="Dashboard sections">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "overview"}
            onClick={() => setActiveTab("overview")}
            className={`admin-tab ${activeTab === "overview" ? "is-active" : ""}`}
          >
            <MessageSquare aria-hidden="true" />
            <span>Inquiries</span>
            <span className="admin-tab-count">{inquiries.length}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "ideas"}
            onClick={() => setActiveTab("ideas")}
            className={`admin-tab ${activeTab === "ideas" ? "is-active" : ""}`}
          >
            <Lightbulb aria-hidden="true" />
            <span>Community ideas</span>
            <span className="admin-tab-count">{ideas.length}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "products"}
            onClick={() => setActiveTab("products")}
            className={`admin-tab ${activeTab === "products" ? "is-active" : ""}`}
          >
            <Package aria-hidden="true" />
            <span>Products</span>
            <span className="admin-tab-count">{totalProducts}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "services"}
            onClick={() => setActiveTab("services")}
            className={`admin-tab ${activeTab === "services" ? "is-active" : ""}`}
          >
            <Briefcase aria-hidden="true" />
            <span>Services</span>
            <span className="admin-tab-count">{totalServices}</span>
          </button>
        </div>

        {/* Tab 1: Inquiries Management */}
        {activeTab === "overview" && (
          <div className="admin-panel bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="font-serif font-bold text-lg text-slate-900">Customer Inquiries & Quotation Requests</h3>
                <p className="text-xs text-slate-500">Review messages sent through the website contact forms.</p>
              </div>
            </div>

            <div className="divide-y divide-slate-100">
              {inquiries.map((inq) => (
                <div key={inq.id} className="p-6 space-y-3 hover:bg-slate-50/60 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-bold text-slate-400">{inq.id}</span>
                      <h4 className="font-bold text-sm text-slate-900">{inq.customerName}</h4>
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">
                        {inq.department}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <select
                        value={inq.status}
                        onChange={(e) => updateInquiryStatus(inq.id, e.target.value)}
                        className={`text-xs font-bold rounded-lg px-2.5 py-1 border ${
                          inq.status === "new"
                            ? "bg-orange-50 border-orange-200 text-orange-700"
                            : inq.status === "in_progress"
                            ? "bg-blue-50 border-blue-200 text-blue-700"
                            : "bg-emerald-50 border-emerald-200 text-emerald-700"
                        }`}
                      >
                        <option value="new">● New</option>
                        <option value="in_progress">◐ In Progress</option>
                        <option value="resolved">✓ Resolved</option>
                      </select>
                      <span className="text-xs text-slate-400">{inq.date}</span>
                      <button
                        type="button"
                        onClick={() => removeInquiry(inq)}
                        className="rounded-full border border-red-200 px-3 py-1 text-xs font-semibold text-red-600 hover:bg-red-50"
                      >
                        Delete
                      </button>
                    </div>
                  </div>

                  <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
                    "{inq.message}"
                  </p>

                  <div className="flex items-center gap-4 text-xs text-slate-500">
                    <span>Phone: <strong className="text-slate-800">{inq.phone}</strong></span>
                    <span>Email: <strong className="text-slate-800">{inq.email}</strong></span>
                    <span>Requested: <strong className="text-slate-800">{inq.service}</strong></span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Idea Submissions */}
        {activeTab === "ideas" && (
          <div className="admin-panel bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100">
              <h3 className="font-serif font-bold text-lg text-slate-900">"Share Your Ideas & Suggestions" Submissions</h3>
              <p className="text-xs text-slate-500">Suggestions submitted by students, schools, and business clients.</p>
            </div>

            <div className="divide-y divide-slate-100">
              {ideas.map((idea) => (
                <div key={idea.id} className="p-6 space-y-2 hover:bg-slate-50/60 transition-colors">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-slate-400">{idea.id}</span>
                      <h4 className="font-bold text-sm text-slate-900">{idea.authorName}</h4>
                      <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                        {idea.category}
                      </span>
                    </div>
                    <div className="flex shrink-0 items-center gap-3">
                      <span className="text-xs text-slate-400">{idea.date}</span>
                      <button
                        type="button"
                        onClick={() => removeIdea(idea)}
                        className="rounded-full border border-red-200 px-3 py-1 text-xs font-semibold text-red-600 hover:bg-red-50"
                      >
                        Delete
                      </button>
                    </div>
                  </div>

                  <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
                    "{idea.text}"
                  </p>
                  <div className="text-xs text-slate-500">
                    Contact: <strong className="text-slate-800">{idea.phone}</strong>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {(catalogError || catalogMessage) && (
          <div
            role={catalogError ? "alert" : "status"}
            className={`rounded-xl border px-4 py-3 text-sm ${
              catalogError
                ? "border-red-200 bg-red-50 text-red-700"
                : "border-emerald-200 bg-emerald-50 text-emerald-700"
            }`}
          >
            {catalogError || catalogMessage}
          </div>
        )}

        {/* Product Management */}
        {activeTab === "products" && (
          <div className="admin-panel bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="font-serif font-bold text-lg text-slate-900">Manage Products</h3>
                <p className="text-xs text-slate-500">Add, edit, or remove products shown on the Papeterie page.</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setEditingProductId(null);
                  setProductForm(emptyProductForm);
                  setProductFormOpen(true);
                  setCatalogError("");
                  setCatalogMessage("");
                }}
                className="rounded-full bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700"
              >
                Add product
              </button>
            </div>

            {isProductFormOpen && (
              <form onSubmit={saveProduct} className="grid grid-cols-1 gap-4 rounded-2xl border border-blue-100 bg-blue-50/50 p-5 md:grid-cols-2">
                <h4 className="font-bold text-slate-900 md:col-span-2">{editingProductId ? "Edit product" : "New product"}</h4>
                <label className="text-xs font-semibold text-slate-700">
                  Product name
                  <input required value={productForm.name} onChange={event => setProductForm({ ...productForm, name: event.target.value })} className="mt-1 w-full rounded-lg border border-slate-200 bg-white p-2.5" />
                </label>
                <label className="text-xs font-semibold text-slate-700">
                  Name in Kinyarwanda
                  <input value={productForm.nameRw || ""} onChange={event => setProductForm({ ...productForm, nameRw: event.target.value })} className="mt-1 w-full rounded-lg border border-slate-200 bg-white p-2.5" />
                </label>
                <label className="text-xs font-semibold text-slate-700">
                  Category
                  <select value={productForm.category} onChange={event => setProductForm({ ...productForm, category: event.target.value as ProductItem["category"] })} className="mt-1 w-full rounded-lg border border-slate-200 bg-white p-2.5">
                    <option value="school">School</option>
                    <option value="office">Office</option>
                    <option value="it">IT</option>
                  </select>
                </label>
                <label className="text-xs font-semibold text-slate-700">
                  Unit
                  <input required value={productForm.unit} onChange={event => setProductForm({ ...productForm, unit: event.target.value })} className="mt-1 w-full rounded-lg border border-slate-200 bg-white p-2.5" />
                </label>
                <label className="text-xs font-semibold text-slate-700">
                  Price (RWF)
                  <input required type="number" min="0" step="1" value={productForm.priceRwf} onChange={event => setProductForm({ ...productForm, priceRwf: Number(event.target.value) })} className="mt-1 w-full rounded-lg border border-slate-200 bg-white p-2.5" />
                </label>
            
                <label className="text-xs font-semibold text-slate-700 md:col-span-2">
                  Description
                  <textarea required rows={3} value={productForm.description} onChange={event => setProductForm({ ...productForm, description: event.target.value })} className="mt-1 w-full rounded-lg border border-slate-200 bg-white p-2.5" />
                </label>
                <label className="text-xs font-semibold text-slate-700 md:col-span-2">
                  Image URL (optional; you can also upload a picture)
                  <input type="url" value={productForm.imageUrl || ""} onChange={event => setProductForm({ ...productForm, imageUrl: event.target.value })} className="mt-1 w-full rounded-lg border border-slate-200 bg-white p-2.5" />
                </label>
                <div className="admin-image-upload md:col-span-2">
                  <label className="text-xs font-semibold text-slate-700">
                    Choose a picture
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={uploadProductImage}
                      disabled={isProductImageUploading}
                      className="mt-1 block w-full text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-blue-50 file:px-4 file:py-2.5 file:font-semibold file:text-blue-700 hover:file:bg-blue-100"
                    />
                  </label>
                  <p className="mt-1 text-[11px] text-slate-500">
                    {isProductImageUploading ? "Uploading picture…" : "JPG, PNG, or WebP · maximum 5 MB"}
                  </p>
                  {productForm.imageUrl && (
                    <img className="admin-image-preview" src={productForm.imageUrl} alt="Product image preview" />
                  )}
                </div>
                <div className="flex gap-6 text-xs text-slate-700 md:col-span-2">
                  <label className="flex items-center gap-2"><input type="checkbox" checked={productForm.inStock} onChange={event => setProductForm({ ...productForm, inStock: event.target.checked })} /> In stock</label>
                  <label className="flex items-center gap-2"><input type="checkbox" checked={productForm.featured || false} onChange={event => setProductForm({ ...productForm, featured: event.target.checked })} /> Featured</label>
                </div>
                <div className="flex justify-end gap-2 md:col-span-2">
                  <button type="button" onClick={() => setProductFormOpen(false)} className="rounded-full border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700">Cancel</button>
                  <button type="submit" disabled={isProductImageUploading} className="rounded-full bg-blue-600 px-5 py-2 text-xs font-bold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60">Save product</button>
                </div>
              </form>
            )}

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 font-bold uppercase border-b border-slate-100">
                  <tr>
                    <th className="p-3">Product Name</th>
                    <th className="p-3">Category</th>
                    <th className="p-3">Price (RWF)</th>
                  
                    <th className="p-3">Status</th>
                    <th className="p-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {products.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50">
                      <td className="p-3 font-semibold text-slate-900">{p.name}</td>
                      <td className="p-3 uppercase text-[10px] font-bold text-slate-500">{p.category}</td>
                      <td className="p-3 font-bold text-slate-900">{p.priceRwf.toLocaleString()} RWF</td>
                    
                      <td className="p-3">
                        <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full text-[10px] font-bold">
                          {p.inStock ? "In stock" : "Out of stock"}
                        </span>
                      </td>
                      <td className="p-3">
                        <div className="admin-row-actions flex items-center gap-2">
                          <button type="button" onClick={() => editProduct(p)} className="admin-action-button admin-action-button--edit" aria-label={`Edit ${p.name}`} title="Edit product">
                            <Pencil aria-hidden="true" />
                            <span>Edit</span>
                          </button>
                          <button type="button" onClick={() => removeProduct(p)} className="admin-action-button admin-action-button--delete" aria-label={`Delete ${p.name}`} title="Delete product">
                            <Trash2 aria-hidden="true" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Service Management */}
        {activeTab === "services" && (
          <div className="admin-services space-y-5">
            <div className="flex items-center justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div>
                <h3 className="font-serif font-bold text-lg text-slate-900">Manage Services</h3>
                <p className="text-xs text-slate-500">Changes appear on the Papeterie or Joyful Advisor page based on the service category.</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setEditingServiceId(null);
                  setServiceForm(emptyServiceForm);
                  setServiceFormOpen(true);
                  setCatalogError("");
                  setCatalogMessage("");
                }}
                className="rounded-full bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700"
              >
                Add service
              </button>
            </div>

            {isServiceFormOpen && (
              <form onSubmit={saveService} className="grid grid-cols-1 gap-4 rounded-3xl border border-blue-100 bg-white p-6 shadow-sm md:grid-cols-2">
                <h4 className="font-bold text-slate-900 md:col-span-2">{editingServiceId ? "Edit service" : "New service"}</h4>
                <label className="text-xs font-semibold text-slate-700">
                  Service title
                  <input required value={serviceForm.title} onChange={event => setServiceForm({ ...serviceForm, title: event.target.value })} className="mt-1 w-full rounded-lg border border-slate-200 p-2.5" />
                </label>
                <label className="text-xs font-semibold text-slate-700">
                  Page and category
                  <select value={serviceForm.category} onChange={event => setServiceForm({ ...serviceForm, category: event.target.value as ServiceItem["category"], partnerLogosText: "" })} className="mt-1 w-full rounded-lg border border-slate-200 bg-white p-2.5">
                    <optgroup label="Papeterie">
                      <option value="it_training">IT training</option>
                      <option value="photography">Photography</option>
                      <option value="egov_secretariat">E-Government</option>
                      <option value="print_binding">Printing and binding</option>
                    </optgroup>
                    <optgroup label="Joyful Advisor">
                      <option value="consultancy">Consultancy</option>
                      <option value="proposals">Proposals</option>
                      <option value="management">Management</option>
                      <option value="training">Training</option>
                    </optgroup>
                  </select>
                </label>
                <label className="text-xs font-semibold text-slate-700 md:col-span-2">
                  Description
                  <textarea required rows={3} value={serviceForm.description} onChange={event => setServiceForm({ ...serviceForm, description: event.target.value })} className="mt-1 w-full rounded-lg border border-slate-200 p-2.5" />
                </label>
                <label className="text-xs font-semibold text-slate-700">
                  Badge (optional)
                  <input value={serviceForm.badge || ""} onChange={event => setServiceForm({ ...serviceForm, badge: event.target.value })} className="mt-1 w-full rounded-lg border border-slate-200 p-2.5" />
                </label>
                <label className="text-xs font-semibold text-slate-700">
                  Image URL (optional)
                  <input type="url" value={serviceForm.imageUrl || ""} onChange={event => setServiceForm({ ...serviceForm, imageUrl: event.target.value })} className="mt-1 w-full rounded-lg border border-slate-200 p-2.5" />
                </label>
                <label className="text-xs font-semibold text-slate-700">
                  Deliverables (one per line)
                  <textarea rows={5} value={serviceForm.deliverablesText} onChange={event => setServiceForm({ ...serviceForm, deliverablesText: event.target.value })} className="mt-1 w-full rounded-lg border border-slate-200 p-2.5" />
                </label>
                {(serviceForm.category === "egov_secretariat" ||
                  serviceForm.category === "it_training" ||
                  serviceForm.category === "training") && (
                  <label className="text-xs font-semibold text-slate-700">
                    {serviceForm.category === "egov_secretariat"
                      ? "Platforms & institutions we assist with (one per line)"
                      : "Training partners (one per line, optional)"}
                    <textarea rows={5} value={serviceForm.partnerLogosText} onChange={event => setServiceForm({ ...serviceForm, partnerLogosText: event.target.value })} className="mt-1 w-full rounded-lg border border-slate-200 p-2.5" />
                  </label>
                )}
                <div className="flex justify-end gap-2 md:col-span-2">
                  <button type="button" onClick={() => setServiceFormOpen(false)} className="rounded-full border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700">Cancel</button>
                  <button type="submit" className="rounded-full bg-blue-600 px-5 py-2 text-xs font-bold text-white hover:bg-blue-700">Save service</button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {services.map(service => (
                <article key={service.id} className="admin-service-card rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wide text-blue-700">{service.category}</span>
                      <h4 className="mt-1 font-bold text-slate-900">{service.title}</h4>
                    </div>
                    <div className="admin-row-actions flex shrink-0 items-center gap-2">
                      <button type="button" onClick={() => editService(service)} className="admin-action-button admin-action-button--edit" aria-label={`Edit ${service.title}`} title="Edit service">
                        <Pencil aria-hidden="true" />
                        <span>Edit</span>
                      </button>
                      <button type="button" onClick={() => removeService(service)} className="admin-action-button admin-action-button--delete" aria-label={`Delete ${service.title}`} title="Delete service">
                        <Trash2 aria-hidden="true" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-600">{service.description}</p>
                  {service.imageUrl && <p className="mt-3 truncate text-[11px] text-slate-400">Image: {service.imageUrl}</p>}
                </article>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
