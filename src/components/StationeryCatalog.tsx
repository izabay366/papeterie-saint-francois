"use client";

import React, { useState } from "react";
import { stationeryItems } from "@/data/stationeryItems";
import { StationeryCategory, StationeryItem } from "@/types";
import {
  Printer,
  Search,
  ShoppingCart,
  Stamp,
  FileSpreadsheet,
  BookOpen,
  Check,
  Send,
  X,
  PhoneCall
} from "lucide-react";
import { formatCurrency } from "@/lib/utils";

export default function StationeryCatalog() {
  const [selectedCategory, setSelectedCategory] = useState<StationeryCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState<{ item: StationeryItem; quantity: number }[]>([]);
  const [showCartDrawer, setShowCartDrawer] = useState(false);
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  // Form states for quote checkout
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");

  const categories = [
    { id: "all" as StationeryCategory, label: "All Supplies" },
    { id: "paper" as StationeryCategory, label: "Copy Paper & Printing" },
    { id: "stamps" as StationeryCategory, label: "Official Stamps" },
    { id: "office" as StationeryCategory, label: "Filing & Archiving" },
    { id: "binding" as StationeryCategory, label: "Spiral & Thermal Binding" },
    { id: "school" as StationeryCategory, label: "Pens & Supplies" },
  ];

  const filteredItems = stationeryItems.filter((item) => {
    const matchesCategory =
      selectedCategory === "all" || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (item: StationeryItem) => {
    setCart((prev) => {
      const existing = prev.find((entry) => entry.item.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.item.id === item.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const updateQuantity = (itemId: string, qty: number) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((entry) => entry.item.id !== itemId));
    } else {
      setCart((prev) =>
        prev.map((entry) =>
          entry.item.id === itemId ? { ...entry, quantity: qty } : entry
        )
      );
    }
  };

  const totalEstimate = cart.reduce(
    (sum, entry) => sum + entry.item.price * entry.quantity,
    0
  );

  const totalItemCount = cart.reduce((sum, entry) => sum + entry.quantity, 0);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone) {
      alert("Please enter your name and phone number.");
      return;
    }
    setOrderSubmitted(true);
  };

  return (
    <section className="py-16 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-semibold">
              <Printer className="w-3.5 h-3.5" />
              <span>Papeteria & Fournitures de Bureau</span>
            </div>
            <h2 className="text-3xl font-serif font-bold text-slate-900">
              Stationery, Rubber Stamps & Office Supplies
            </h2>
            <p className="text-slate-600 text-sm max-w-xl">
              High-opacity paper reams, customizable corporate rubber stamps, lever arch binders, and fast document binding for your business needs.
            </p>
          </div>

          {/* Quick Cart Pill */}
          <button
            onClick={() => setShowCartDrawer(true)}
            className="self-start md:self-auto inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-amber-400 px-5 py-2.5 rounded-xl text-sm font-semibold shadow-sm transition-all"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>Order / Quote Request</span>
            {totalItemCount > 0 && (
              <span className="bg-amber-400 text-slate-950 text-xs px-2 py-0.5 rounded-full font-bold">
                {totalItemCount}
              </span>
            )}
          </button>
        </div>

        {/* Search & Categories Bar */}
        <div className="flex flex-col md:flex-row items-center gap-4 mb-8">
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search paper, stamps, binders..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder-slate-400"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto w-full pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`whitespace-nowrap px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  selectedCategory === cat.id
                    ? "bg-orange-600 text-white shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-lg hover:border-orange-300 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex justify-between items-start mb-3">
                  <span className="text-[11px] uppercase tracking-wider text-orange-600 font-bold bg-orange-50 px-2 py-0.5 rounded-md">
                    {item.category}
                  </span>
                  {item.featured && (
                    <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-full">
                      Popular
                    </span>
                  )}
                </div>

                <h3 className="font-bold text-slate-900 text-sm group-hover:text-orange-600 transition-colors">
                  {item.name}
                </h3>

                <p className="text-xs text-slate-500 mt-1.5 line-clamp-2">
                  {item.description}
                </p>

                {/* Specs */}
                <div className="mt-3 space-y-1">
                  {item.specifications.slice(0, 3).map((spec, i) => (
                    <div key={i} className="text-[11px] text-slate-600 flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-slate-400" />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price & Add button */}
              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-base font-bold text-slate-900">
                    {formatCurrency(item.price)}
                  </span>
                  <span className="text-[10px] text-slate-400 block">{item.unit}</span>
                </div>

                <button
                  onClick={() => addToCart(item)}
                  className="bg-slate-900 hover:bg-orange-600 text-white p-2 rounded-xl transition-colors text-xs font-semibold flex items-center gap-1.5"
                  title="Add to Quote Request"
                >
                  <ShoppingCart className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state */}
        {filteredItems.length === 0 && (
          <div className="text-center py-12 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
            <p className="text-sm text-slate-500">No stationery items found matching your search.</p>
          </div>
        )}

      </div>

      {/* Cart / Quote Request Slide-over Drawer */}
      {showCartDrawer && (
        <div className="fixed inset-0 z-50 overflow-hidden bg-slate-950/50 backdrop-blur-sm flex justify-end">
          <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl animate-slideLeft">
            
            <div className="p-4 bg-slate-900 text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-amber-400" />
                <h3 className="font-semibold text-base">Your Supplies & Print Basket</h3>
              </div>
              <button
                onClick={() => setShowCartDrawer(false)}
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {orderSubmitted ? (
                <div className="p-6 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-slate-900 text-lg">Quotation Request Received!</h4>
                  <p className="text-xs text-slate-600">
                    Thank you, <strong className="text-slate-900">{customerName}</strong>. Our Papeteria desk has received your request. We will contact you at <strong className="text-slate-900">{customerPhone}</strong> within 1 hour with invoice details and collection time.
                  </p>
                  <button
                    onClick={() => {
                      setCart([]);
                      setOrderSubmitted(false);
                      setShowCartDrawer(false);
                    }}
                    className="w-full bg-slate-900 text-amber-400 font-bold py-2.5 rounded-xl text-xs"
                  >
                    Close & Continue Browsing
                  </button>
                </div>
              ) : (
                <>
                  {cart.length === 0 ? (
                    <div className="text-center py-12 text-slate-400 space-y-2">
                      <ShoppingCart className="w-10 h-10 mx-auto text-slate-300" />
                      <p className="text-sm">Your basket is empty.</p>
                      <p className="text-xs">Click "Add" on any product or stamp to prepare an order.</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {cart.map(({ item, quantity }) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200"
                        >
                          <div className="space-y-0.5 max-w-[200px]">
                            <h4 className="text-xs font-bold text-slate-900 truncate">
                              {item.name}
                            </h4>
                            <span className="text-[11px] text-slate-500">
                              {formatCurrency(item.price)} each
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQuantity(item.id, quantity - 1)}
                              className="w-6 h-6 rounded bg-slate-200 text-slate-700 text-xs font-bold flex items-center justify-center hover:bg-slate-300"
                            >
                              -
                            </button>
                            <span className="text-xs font-bold w-4 text-center">{quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, quantity + 1)}
                              className="w-6 h-6 rounded bg-slate-200 text-slate-700 text-xs font-bold flex items-center justify-center hover:bg-slate-300"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      ))}

                      <div className="pt-3 border-t border-slate-200 flex justify-between items-center text-sm font-bold text-slate-900">
                        <span>Total Estimated:</span>
                        <span className="text-orange-600 text-base">{formatCurrency(totalEstimate)}</span>
                      </div>

                      {/* Client order form */}
                      <form onSubmit={handleCheckoutSubmit} className="pt-4 space-y-3 border-t border-slate-200">
                        <span className="text-xs font-bold text-slate-800 uppercase tracking-wider block">
                          Pickup / Invoice Information
                        </span>

                        <input
                          type="text"
                          required
                          placeholder="Your Full Name or Company Name"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-lg"
                        />

                        <input
                          type="tel"
                          required
                          placeholder="Phone / WhatsApp (+...)"
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-lg"
                        />

                        <input
                          type="email"
                          placeholder="Email Address (for official proforma invoice)"
                          value={customerEmail}
                          onChange={(e) => setCustomerEmail(e.target.value)}
                          className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-lg"
                        />

                        <button
                          type="submit"
                          className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-2 shadow-md transition-colors"
                        >
                          <Send className="w-3.5 h-3.5" />
                          <span>Submit Order & Proforma Request</span>
                        </button>
                      </form>
                    </div>
                  )}
                </>
              )}
            </div>

          </div>
        </div>
      )}

    </section>
  );
}

