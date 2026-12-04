import React, { useEffect, useState } from "react";
import { papeterieProducts, papeterieServices } from "@/data/businessData";
import { getProductInquiryUrl, getServiceInquiryUrl } from "@/lib/whatsapp";
import { useLanguage } from "@/context/LanguageContext";
import { ProductDetailModal } from "@/components/ProductDetailModal";
import { api } from "@/services/api";
import { ProductItem } from "@/types";

export const PapeteriePage: React.FC = () => {
  const { t, language } = useLanguage();
  const [products, setProducts] = useState(papeterieProducts);
  const [services, setServices] = useState(papeterieServices);
  const [activeTab, setActiveTab] = useState<"products" | "services">("products");
  const [productCategory, setProductCategory] = useState<"all" | "school" | "office" | "it">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [unavailableProductImages, setUnavailableProductImages] = useState<Set<string>>(
    () => new Set()
  );

  useEffect(() => {
    api.getProducts().then(setProducts);
    api.getServices().then((items) => {
      setServices(items.filter((service) =>
        ["it_training", "photography", "egov_secretariat", "print_binding"].includes(service.category)
      ));
    });
  }, []);

  const filteredProducts = products.filter((item) => {
    const localized = t.papeterie.productCatalog[item.id] || item;
    const hasProductPhoto =
      Boolean(item.imageUrl?.trim()) && !unavailableProductImages.has(item.id);
    const matchesCat = productCategory === "all" || item.category === productCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      localized.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      localized.description.toLowerCase().includes(searchQuery.toLowerCase());
    return hasProductPhoto && matchesCat && matchesSearch;
  });

  const getLocalizedProduct = (product: ProductItem) =>
    t.papeterie.productCatalog[product.id] || product;

  const getLocalizedService = (service: (typeof papeterieServices)[number]) =>
    service.category in t.papeterie.serviceCatalog
      ? t.papeterie.serviceCatalog[
          service.category as keyof typeof t.papeterie.serviceCatalog
        ]
      : null;

  return (
    <div className="min-h-screen pb-24">
      {/* Hero: Abstract black-and-gold pattern background */}
      <section className="sf-papeterie-hero text-white py-16 px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-4">
          <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-xs font-semibold">
            <span>{t.papeterie.badge}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-extrabold tracking-tight">
            {t.papeterie.heroTitle}
          </h1>

          <p className="text-sm sm:text-base text-blue-100 max-w-2xl mx-auto leading-relaxed">
            {t.papeterie.heroSub}
          </p>

          {/* Products and services selector */}
          <div
            role="group"
            aria-label={`${t.papeterie.tabProducts} / ${t.papeterie.tabServices}`}
            className="mx-auto mt-7 grid w-full max-w-sm grid-cols-2 rounded-2xl border border-white/20 bg-slate-950/45 p-1.5 shadow-lg shadow-slate-950/10 backdrop-blur-md"
          >
            <button
              type="button"
              aria-pressed={activeTab === "products"}
              onClick={() => setActiveTab("products")}
              className={`min-h-12 rounded-xl px-4 py-3 text-xs sm:text-sm font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 ${
                activeTab === "products"
                  ? "bg-white text-slate-900 shadow-md"
                  : "text-white/80 hover:bg-white/10 hover:text-white"
              }`}
            >
              {t.papeterie.tabProducts}
            </button>

            <button
              type="button"
              aria-pressed={activeTab === "services"}
              onClick={() => setActiveTab("services")}
              className={`min-h-12 rounded-xl px-4 py-3 text-xs sm:text-sm font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 ${
                activeTab === "services"
                  ? "bg-white text-slate-900 shadow-md"
                  : "text-white/80 hover:bg-white/10 hover:text-white"
              }`}
            >
              {t.papeterie.tabServices}
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 1: PRODUCTS (WHAT WE SELL) */}
      {activeTab === "products" && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
          
          {/* Category Filter & Search Bar */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
              <button
                onClick={() => setProductCategory("all")}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  productCategory === "all"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                {t.papeterie.catAll}
              </button>

              <button
                onClick={() => setProductCategory("school")}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  productCategory === "school"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                <span>{t.papeterie.catSchool}</span>
              </button>

              <button
                onClick={() => setProductCategory("office")}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  productCategory === "office"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                <span>{t.papeterie.catOffice}</span>
              </button>

              <button
                onClick={() => setProductCategory("it")}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  productCategory === "it"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                <span>{t.papeterie.catIt}</span>
              </button>
            </div>

            {/* Search box */}
            <div className="relative w-full md:w-72">
              <input
                type="text"
                placeholder={t.papeterie.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 bg-white border border-slate-200 rounded-full text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all flex flex-col justify-between"
              >
                <div>
                  {product.imageUrl && (
                    <div className="-mx-6 -mt-6 mb-5 aspect-[4/3] overflow-hidden rounded-t-3xl border-b border-slate-100 bg-slate-50">
                      <img
                        src={product.imageUrl}
                        alt={getLocalizedProduct(product).name}
                        loading="lazy"
                        className="h-full w-full object-contain p-3"
                        onError={() => {
                          setUnavailableProductImages((current) =>
                            new Set(current).add(product.id)
                          );
                        }}
                      />
                    </div>
                  )}

                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                      {product.category === "school"
                        ? t.papeterie.catSchool
                        : product.category === "office"
                        ? t.papeterie.catOffice
                        : t.papeterie.catIt}
                    </span>
                    <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-md ${
                      product.inStock
                        ? "text-emerald-600 bg-emerald-50"
                        : "text-slate-500 bg-slate-100"
                    }`}>
                      {product.inStock ? t.papeterie.inStock : t.papeterie.outOfStock}
                    </span>
                  </div>

                  <h3 className="font-serif font-bold text-base text-slate-900">
                    {getLocalizedProduct(product).name}
                  </h3>

                  <p className="text-xs text-slate-600 mt-2 line-clamp-3 leading-relaxed">
                    {getLocalizedProduct(product).description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <a
                      href={getProductInquiryUrl(getLocalizedProduct(product).name, language)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-bold text-slate-900 block hover:text-blue-600 transition-colors"
                    >
                      {t.papeterie.contactForAvailability}
                    </a>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(product)}
                      className="px-3 py-2 text-xs font-semibold text-slate-600 hover:text-blue-600 hover:bg-slate-100 rounded-full transition-colors"
                    >
                      {t.papeterie.detailsBtn}
                    </button>
                    <a
                      href={getProductInquiryUrl(getLocalizedProduct(product).name, language)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2 rounded-full shadow-sm transition-all"
                    >
                      <span>{t.papeterie.orderBtn}</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12 bg-white rounded-3xl border border-slate-200">
              <p className="text-sm text-slate-500">{t.papeterie.noResults}</p>
            </div>
          )}

        </section>
      )}

      {/* SECTION 2: SERVICES (WHAT WE DO) */}
      {activeTab === "services" && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-12">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {service.imageUrl && (
                    <div className="-mx-6 -mt-6 sm:-mx-8 sm:-mt-8 mb-6 aspect-[16/9] overflow-hidden rounded-t-3xl border-b border-slate-100 bg-slate-50">
                      <img
                        src={service.imageUrl}
                        alt={getLocalizedService(service)?.title || service.title}
                        loading="lazy"
                        className="h-full w-full object-contain p-2 sm:p-3"
                        onError={(event) => {
                          const fallbackImage = papeterieServices.find(item => item.id === service.id)?.imageUrl;
                          if (fallbackImage && event.currentTarget.src !== fallbackImage) {
                            event.currentTarget.src = fallbackImage;
                          }
                        }}
                      />
                    </div>
                  )}

                  <h3 className="font-serif font-bold text-xl text-slate-900">
                    {getLocalizedService(service)?.title || service.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {getLocalizedService(service)?.description || service.description}
                  </p>

                  {(service.category === "egov_secretariat" ||
                    service.category === "it_training" ||
                    service.category === "training") &&
                    (service.partnerLogos?.length ?? 0) > 0 && (
                    <div className="pt-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                        {service.category === "egov_secretariat"
                          ? t.papeterie.supportedAgencies
                          : t.papeterie.trainingPartners}
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {service.partnerLogos?.map((logo, idx) => (
                          <span
                            key={idx}
                            className="bg-slate-100 text-slate-700 text-xs font-bold px-3 py-1 rounded-lg border border-slate-200"
                          >
                            {logo}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Deliverables list */}
                  <div className="space-y-1.5 pt-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                      {t.papeterie.whatIncluded}
                    </span>
                    {(getLocalizedService(service)?.deliverables || service.deliverables).map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" aria-hidden="true" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-medium">{t.papeterie.deskAvailable}</span>
                  <a
                    href={getServiceInquiryUrl(getLocalizedService(service)?.title || service.title, "Papeterie", language)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-5 py-2.5 rounded-full shadow-sm transition-all"
                  >
                    <span>{t.papeterie.serviceInquireBtn}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

        </section>
      )}

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
};
