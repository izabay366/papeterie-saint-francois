import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { papeterieProducts, papeterieServices, joyfulServices } from "@/data/businessData";
import { api, CustomerInquiry, IdeaSubmission } from "@/services/api";
import { ProductItem, ServiceItem } from "@/types";
import {
  Package,
  Briefcase,
  MessageSquare,
  Lightbulb,
  LogOut,
  Lock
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
  const [isServiceFormOpen, setServiceFormOpen] = useState(false);
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [serviceForm, setServiceForm] = useState<ServiceFormState>(emptyServiceForm);

  useEffect(() => {
    if (!adminToken) return;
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
  }, [adminToken]);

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

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    try {
      const result = await api.adminLogin(loginEmail, loginPassword);
      await loadCatalog(result.token);
      setAdminToken(result.token);
      setLoginEmail(result.user.email);
      setIsAuthenticated(true);
      setLoginPassword("");
    } catch (error) {
      setLoginError(error instanceof Error ? error.message : "Could not sign in.");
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
        partnerLogos: serviceForm.partnerLogosText.split("\n").map(item => item.trim()).filter(Boolean),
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
      await api.adminLogout(adminToken);
    } catch (error) {
      setLoginError(error instanceof Error ? error.message : "Could not end the admin session.");
    } finally {
      setAdminToken("");
      setIsAuthenticated(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center p-4">
        <div className="bg-slate-950 border border-slate-800 max-w-md w-full rounded-3xl p-8 space-y-6 shadow-2xl">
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

          <form onSubmit={handleLogin} className="space-y-4 text-xs">
            <div>
              <label className="text-slate-300 block mb-1 font-semibold">Owner Email</label>
              <input
                type="email"
                required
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
                placeholder="••••••••••••"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-full text-xs transition-all shadow-md mt-2"
            >
              Sign In to Management Dashboard
            </button>
          </form>

          <div className="text-center pt-2">
            <Link to="/" className="text-xs text-slate-500 hover:text-slate-300">
              ← Return to Public Website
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
    <div className="min-h-screen bg-slate-100 flex flex-col">
      {/* Admin Header */}
      <header className="bg-slate-900 text-white border-b border-slate-800 py-4 px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center font-bold font-serif text-sm">
            SF
          </div>
          <div>
            <h1 className="font-bold text-sm">Saint François Business Group — Owner Dashboard</h1>
            <span className="text-[10px] text-slate-400">Authenticated as: {loginEmail}</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link to="/" className="text-xs text-slate-300 hover:text-white px-3 py-1.5 rounded-lg border border-slate-700">
            View Public Site
          </Link>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 bg-red-600/20 text-red-300 hover:bg-red-600/30 border border-red-500/30 px-3 py-1.5 rounded-lg text-xs font-semibold"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </header>

      {/* Main Admin Area */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        
        {/* Metric Cards (Milestone 8) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-2">
            <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase">
              <span>Catalog Products</span>
              <Package className="w-4 h-4 text-blue-600" />
            </div>
            <div className="text-3xl font-bold font-serif text-slate-900">{totalProducts}</div>
            <span className="text-[11px] text-emerald-600 font-medium">All published live</span>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-2">
            <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase">
              <span>Active Services</span>
              <Briefcase className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-3xl font-bold font-serif text-slate-900">{totalServices}</div>
            <span className="text-[11px] text-slate-500">Papeterie & Joyful Advisor</span>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-2">
            <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase">
              <span>New Inquiries</span>
              <MessageSquare className="w-4 h-4 text-orange-600" />
            </div>
            <div className="text-3xl font-bold font-serif text-orange-600">{newInquiriesCount}</div>
            <span className="text-[11px] text-slate-500">{inquiries.length} total received</span>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-2">
            <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase">
              <span>Idea Submissions</span>
              <Lightbulb className="w-4 h-4 text-amber-500" />
            </div>
            <div className="text-3xl font-bold font-serif text-amber-600">{newIdeasCount}</div>
            <span className="text-[11px] text-slate-500">Community recommendations</span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
          <button
            onClick={() => setActiveTab("overview")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === "overview" ? "bg-blue-600 text-white shadow-sm" : "bg-white text-slate-700 hover:bg-slate-200"
            }`}
          >
            Inquiries Management ({inquiries.length})
          </button>
          <button
            onClick={() => setActiveTab("ideas")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === "ideas" ? "bg-blue-600 text-white shadow-sm" : "bg-white text-slate-700 hover:bg-slate-200"
            }`}
          >
            Community Ideas ({ideas.length})
          </button>
          <button
            onClick={() => setActiveTab("products")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === "products" ? "bg-blue-600 text-white shadow-sm" : "bg-white text-slate-700 hover:bg-slate-200"
            }`}
          >
            Products ({totalProducts})
          </button>
          <button
            onClick={() => setActiveTab("services")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === "services" ? "bg-blue-600 text-white shadow-sm" : "bg-white text-slate-700 hover:bg-slate-200"
            }`}
          >
            Services ({totalServices})
          </button>
        </div>

        {/* Tab 1: Inquiries Management */}
        {activeTab === "overview" && (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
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
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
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
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden p-6 space-y-4">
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
                <label className="text-xs font-semibold text-slate-700">
                  Price (USD)
                  <input required type="number" min="0" step="0.01" value={productForm.priceUsd} onChange={event => setProductForm({ ...productForm, priceUsd: Number(event.target.value) })} className="mt-1 w-full rounded-lg border border-slate-200 bg-white p-2.5" />
                </label>
                <label className="text-xs font-semibold text-slate-700 md:col-span-2">
                  Description
                  <textarea required rows={3} value={productForm.description} onChange={event => setProductForm({ ...productForm, description: event.target.value })} className="mt-1 w-full rounded-lg border border-slate-200 bg-white p-2.5" />
                </label>
                <label className="text-xs font-semibold text-slate-700 md:col-span-2">
                  Image URL (optional)
                  <input type="url" value={productForm.imageUrl || ""} onChange={event => setProductForm({ ...productForm, imageUrl: event.target.value })} className="mt-1 w-full rounded-lg border border-slate-200 bg-white p-2.5" />
                </label>
                <div className="flex gap-6 text-xs text-slate-700 md:col-span-2">
                  <label className="flex items-center gap-2"><input type="checkbox" checked={productForm.inStock} onChange={event => setProductForm({ ...productForm, inStock: event.target.checked })} /> In stock</label>
                  <label className="flex items-center gap-2"><input type="checkbox" checked={productForm.featured || false} onChange={event => setProductForm({ ...productForm, featured: event.target.checked })} /> Featured</label>
                </div>
                <div className="flex justify-end gap-2 md:col-span-2">
                  <button type="button" onClick={() => setProductFormOpen(false)} className="rounded-full border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700">Cancel</button>
                  <button type="submit" className="rounded-full bg-blue-600 px-5 py-2 text-xs font-bold text-white hover:bg-blue-700">Save product</button>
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
                    <th className="p-3">Price (USD)</th>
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
                      <td className="p-3 text-slate-500">${p.priceUsd.toFixed(2)}</td>
                      <td className="p-3">
                        <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full text-[10px] font-bold">
                          {p.inStock ? "In stock" : "Out of stock"}
                        </span>
                      </td>
                      <td className="p-3">
                        <div className="flex gap-2">
                          <button type="button" onClick={() => editProduct(p)} className="font-semibold text-blue-700 hover:underline">Edit</button>
                          <button type="button" onClick={() => removeProduct(p)} className="font-semibold text-red-600 hover:underline">Delete</button>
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
          <div className="space-y-5">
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
                  <select value={serviceForm.category} onChange={event => setServiceForm({ ...serviceForm, category: event.target.value as ServiceItem["category"] })} className="mt-1 w-full rounded-lg border border-slate-200 bg-white p-2.5">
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
                <label className="text-xs font-semibold text-slate-700">
                  Partner names (one per line, optional)
                  <textarea rows={5} value={serviceForm.partnerLogosText} onChange={event => setServiceForm({ ...serviceForm, partnerLogosText: event.target.value })} className="mt-1 w-full rounded-lg border border-slate-200 p-2.5" />
                </label>
                <div className="flex justify-end gap-2 md:col-span-2">
                  <button type="button" onClick={() => setServiceFormOpen(false)} className="rounded-full border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700">Cancel</button>
                  <button type="submit" className="rounded-full bg-blue-600 px-5 py-2 text-xs font-bold text-white hover:bg-blue-700">Save service</button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {services.map(service => (
                <article key={service.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wide text-blue-700">{service.category}</span>
                      <h4 className="mt-1 font-bold text-slate-900">{service.title}</h4>
                    </div>
                    <div className="flex shrink-0 gap-3 text-xs">
                      <button type="button" onClick={() => editService(service)} className="font-semibold text-blue-700 hover:underline">Edit</button>
                      <button type="button" onClick={() => removeService(service)} className="font-semibold text-red-600 hover:underline">Delete</button>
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
