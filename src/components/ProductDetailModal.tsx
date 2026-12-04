import React, { useEffect, useRef, useState } from "react";
import { ProductItem } from "@/types";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { useLanguage } from "@/context/LanguageContext";

interface ProductDetailModalProps {
  product: ProductItem | null;
  onClose: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({ product, onClose }) => {
  const { t } = useLanguage();
  const [quantity, setQuantity] = useState(1);
  const [previewText, setPreviewText] = useState("");
  const [textPosition, setTextPosition] = useState({ x: 50, y: 50 });
  const [isDraggingText, setIsDraggingText] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setPreviewText("");
    setTextPosition({ x: 50, y: 50 });
    setIsDraggingText(false);
  }, [product?.id]);

  if (!product) return null;

  const localizedProduct = t.papeterie.productCatalog[product.id] || product;

  const handleOrderWhatsApp = () => {
    const msg = t.papeterie.orderMessage
      .replace("{quantity}", String(quantity))
      .replace("{productName}", localizedProduct.name);
    const customization = previewText.trim()
      ? `\n${t.papeterie.textOnPhoto}: "${previewText.trim()}"`
      : "";

    window.open(getWhatsAppUrl(`${msg}${customization}`), "_blank");
  };

  const moveTextToPointer = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingText || !previewRef.current) return;

    const bounds = previewRef.current.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;
    setTextPosition({
      x: Math.max(0, Math.min(100, x)),
      y: Math.max(0, Math.min(100, y)),
    });
  };

  const nudgeText = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const movements = {
      ArrowLeft: { x: -2, y: 0 },
      ArrowRight: { x: 2, y: 0 },
      ArrowUp: { x: 0, y: -2 },
      ArrowDown: { x: 0, y: 2 },
    };
    const movement = movements[event.key as keyof typeof movements];
    if (!movement) return;

    event.preventDefault();
    setTextPosition((position) => ({
      x: Math.max(0, Math.min(100, position.x + movement.x)),
      y: Math.max(0, Math.min(100, position.y + movement.y)),
    }));
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-white max-w-4xl w-full max-h-[90vh] rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-fadeIn flex flex-col"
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
              {localizedProduct.name}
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
        <div className="p-6 space-y-5 text-xs sm:text-sm overflow-y-auto">
          
          {product.imageUrl && (
            <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_16rem]">
              <div
                ref={previewRef}
                className="relative aspect-[4/3] overflow-hidden rounded-xl border border-slate-100 bg-slate-50 touch-none"
                onPointerMove={moveTextToPointer}
                onPointerUp={() => setIsDraggingText(false)}
                onPointerCancel={() => setIsDraggingText(false)}
              >
                <img
                  src={product.imageUrl}
                  alt={localizedProduct.name}
                  draggable={false}
                  className="h-full w-full object-contain p-3 pointer-events-none select-none"
                />
                {previewText.trim() && (
                  <div
                    role="group"
                    tabIndex={0}
                    aria-label={t.papeterie.previewInstructions}
                    onKeyDown={nudgeText}
                    onPointerDown={(event) => {
                      if (event.button !== 0) return;
                      event.currentTarget.setPointerCapture(event.pointerId);
                      setIsDraggingText(true);
                    }}
                    onPointerUp={() => setIsDraggingText(false)}
                    onPointerCancel={() => setIsDraggingText(false)}
                    className={`absolute max-w-[90%] -translate-x-1/2 -translate-y-1/2 whitespace-pre-wrap break-words rounded bg-white/80 px-2 py-1 text-center font-bold text-slate-900 shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                      isDraggingText ? "cursor-grabbing" : "cursor-grab"
                    }`}
                    style={{ left: `${textPosition.x}%`, top: `${textPosition.y}%` }}
                  >
                    {previewText}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="product-preview-text"
                  className="block text-[11px] font-bold uppercase tracking-wider text-slate-500"
                >
                  {t.papeterie.previewTextLabel}
                </label>
                <textarea
                  id="product-preview-text"
                  value={previewText}
                  onChange={(event) => setPreviewText(event.target.value)}
                  placeholder={t.papeterie.previewTextPlaceholder}
                  rows={4}
                  className="w-full resize-y rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                <p className="text-[11px] leading-relaxed text-slate-500">
                  {t.papeterie.previewInstructions}
                </p>
              </div>
            </div>
          )}

          {/* Price & Stock Header */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <button
                type="button"
                onClick={handleOrderWhatsApp}
                className="text-sm font-bold font-serif text-slate-900 text-left hover:text-green-600 transition-colors"
              >
                {t.papeterie.contactForAvailability}
              </button>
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
              {localizedProduct.description}
            </p>
          </div>

          {/* Quantity Selector */}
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

          </div>

          <div className="text-[11px] text-slate-500">
            <span>{t.papeterie.authenticGuarantee}</span>
          </div>

        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-3 shrink-0">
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
