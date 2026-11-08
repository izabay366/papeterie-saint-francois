import React, { useState } from "react";
import { ProductItem } from "@/types";
import { formatPrice } from "@/lib/utils";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { useLanguage } from "@/context/LanguageContext";

interface ProductDetailModalProps {
  product: ProductItem | null;
  onClose: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({ product, onClose }) => {
  const { t } = useLanguage();
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const totalPriceRwf = product.priceRwf * quantity;
  const totalPriceUsd = product.priceUsd * quantity;

  const handleOrderWhatsApp = () => {
    const msg = t.papeterie.orderMessage
      .replace("{quantity}", String(quantity))
      .replace("{productName}", product.name)
      .replace("{totalRwf}", totalPriceRwf.toLocaleString())
      .replace("{totalUsd}", totalPriceUsd.toFixed(2));

    window.open(getWhatsAppUrl(msg), "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-white max-w-lg w-full rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-fadeIn"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="p-6 bg-slate-900 text-white flex justify-between items-start">
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-400 bg-blue-950/80 px-2.5 py-0.5 rounded-full border border-blue-500/30">
              {product.category === "school"
                ? t.papeterie.catSchool
                : product.category === "office"
                ? t.papeterie.catOffice
                : t.papeterie.categoryIt}
            </span>
            <h3 className="font-serif font-bold text-xl text-white mt-1">
              {product.name}
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label={t.papeterie.closeBtn}
            className="px-2 py-1 text-slate-400 hover:text-white rounded-lg transition-colors"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5 text-xs sm:text-sm">
          
          {product.imageUrl && (
            <div className="aspect-[4/3] overflow-hidden rounded-xl border border-slate-100 bg-slate-50">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="h-full w-full object-contain p-3"
              />
            </div>
          )}

          {/* Price & Stock Header */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <span className="text-xs text-slate-400 block">{t.papeterie.unitPrice}</span>
              <span className="text-2xl font-bold font-serif text-slate-900">
                {formatPrice(product.priceRwf, product.priceUsd, "RWF")}
              </span>
              <span className="text-[11px] text-slate-500 block">
                ({formatPrice(product.priceRwf, product.priceUsd, "USD")}) • {product.unit}
              </span>
            </div>
            <span className={`text-xs font-bold border px-3 py-1 rounded-full ${
              product.inStock
                ? "text-emerald-700 bg-emerald-50 border-emerald-200"
                : "text-slate-600 bg-slate-100 border-slate-200"
            }`}>
              <span>{product.inStock ? t.papeterie.inStockAtDesk : t.papeterie.outOfStock}</span>
            </span>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
              {t.papeterie.productDetails}
            </span>
            <p className="text-slate-700 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Quantity Selector & Live Total */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-900 text-xs">
                {t.papeterie.selectQuantity}
              </span>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  aria-label={`${t.papeterie.selectQuantity} −`}
                  className="w-8 h-8 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold flex items-center justify-center hover:bg-slate-100"
                >
                  <span aria-hidden="true">−</span>
                </button>
                <span className="w-6 text-center font-bold text-sm text-slate-900">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  aria-label={`${t.papeterie.selectQuantity} +`}
                  className="w-8 h-8 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold flex items-center justify-center hover:bg-slate-100"
                >
                  <span aria-hidden="true">+</span>
                </button>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-200/80 flex items-center justify-between text-xs">
              <span className="text-slate-600 font-medium">{t.papeterie.calculatedTotal}</span>
              <span className="font-serif font-bold text-base text-blue-600">
                {formatPrice(totalPriceRwf, totalPriceUsd, "RWF")}
              </span>
            </div>
          </div>

          <div className="text-[11px] text-slate-500">
            <span>{t.papeterie.authenticGuarantee}</span>
          </div>

        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-full text-xs font-bold text-slate-600 hover:bg-slate-200 transition-colors"
          >
            {t.papeterie.closeBtn}
          </button>

          <button
            onClick={handleOrderWhatsApp}
            className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2.5 rounded-full text-xs shadow-md transition-all"
          >
            <span>{t.papeterie.orderOnWhatsApp} ({quantity})</span>
          </button>
        </div>

      </div>
    </div>
  );
};
