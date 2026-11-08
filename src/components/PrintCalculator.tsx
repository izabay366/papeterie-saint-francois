"use client";

import React, { useState } from "react";
import { Printer, Calculator, Check, UploadCloud, FileText, Stamp, Sparkles } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

export default function PrintCalculator() {
  const [pages, setPages] = useState<number>(30);
  const [copies, setCopies] = useState<number>(1);
  const [colorMode, setColorMode] = useState<"bw" | "color">("bw");
  const [paperWeight, setPaperWeight] = useState<"80g" | "100g" | "160g">("80g");
  const [binding, setBinding] = useState<"none" | "spiral" | "thermal">("spiral");
  const [laminationCount, setLaminationCount] = useState<number>(0);
  const [includeStamp, setIncludeStamp] = useState<boolean>(false);
  const [stampText, setStampText] = useState<string>("");

  // Client details
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Price matrix
  const pageRate = colorMode === "bw" ? 0.05 : 0.25;
  const paperMultiplier = paperWeight === "80g" ? 1.0 : paperWeight === "100g" ? 1.3 : 1.7;
  const printCostPerPage = pageRate * paperMultiplier;
  const totalPrintCost = pages * copies * printCostPerPage;

  const bindingCost =
    binding === "spiral" ? 2.5 * copies : binding === "thermal" ? 5.5 * copies : 0;

  const laminationCost = laminationCount * 0.8;
  const stampCost = includeStamp ? 24.0 : 0;

  const grandTotal = Math.max(1.0, totalPrintCost + bindingCost + laminationCost + stampCost);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="py-16 bg-gradient-to-b from-slate-900 to-slate-950 text-white" id="calculator">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/30 text-xs font-semibold">
            <Calculator className="w-3.5 h-3.5" />
            <span>Interactive Cost Estimator</span>
          </div>
          <h2 className="text-3xl font-serif font-bold text-white">
            Instant Printing, Binding & Stamp Calculator
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Configure your thesis, legal briefs, company contracts, or flyers. Get an immediate quote and transmit your order to our workshop desk.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Column */}
          <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
            
            {/* Pages & Copies */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                  Number of Pages per Document
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="1"
                    max="500"
                    value={pages}
                    onChange={(e) => setPages(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-full accent-amber-500"
                  />
                  <input
                    type="number"
                    min="1"
                    max="1000"
                    value={pages}
                    onChange={(e) => setPages(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-20 bg-slate-800 border border-slate-700 rounded-lg p-2 text-center text-sm font-bold text-amber-400"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                  Number of Copies (Exemplaires)
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="1"
                    max="50"
                    value={copies}
                    onChange={(e) => setCopies(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-full accent-amber-500"
                  />
                  <input
                    type="number"
                    min="1"
                    max="200"
                    value={copies}
                    onChange={(e) => setCopies(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-20 bg-slate-800 border border-slate-700 rounded-lg p-2 text-center text-sm font-bold text-amber-400"
                  />
                </div>
              </div>
            </div>

            {/* Color Mode */}
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-2">
                Color & Ink Mode
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setColorMode("bw")}
                  className={`p-3 rounded-xl border text-left transition-all flex items-center justify-between ${
                    colorMode === "bw"
                      ? "bg-amber-500/10 border-amber-500 text-white"
                      : "bg-slate-800/60 border-slate-700 text-slate-400 hover:border-slate-600"
                  }`}
                >
                  <div>
                    <span className="font-semibold text-xs block text-white">Black & White (Laser)</span>
                    <span className="text-[11px] text-slate-400">$0.05 / page</span>
                  </div>
                  {colorMode === "bw" && <Check className="w-4 h-4 text-amber-400" />}
                </button>

                <button
                  type="button"
                  onClick={() => setColorMode("color")}
                  className={`p-3 rounded-xl border text-left transition-all flex items-center justify-between ${
                    colorMode === "color"
                      ? "bg-amber-500/10 border-amber-500 text-white"
                      : "bg-slate-800/60 border-slate-700 text-slate-400 hover:border-slate-600"
                  }`}
                >
                  <div>
                    <span className="font-semibold text-xs block text-white">Full Color HD</span>
                    <span className="text-[11px] text-slate-400">$0.25 / page</span>
                  </div>
                  {colorMode === "color" && <Check className="w-4 h-4 text-amber-400" />}
                </button>
              </div>
            </div>

            {/* Paper Type */}
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-2">
                Paper Thickness & Quality
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: "80g", label: "Standard 80g", note: "Everyday prints" },
                  { id: "100g", label: "Executive 100g", note: "Contracts & briefs" },
                  { id: "160g", label: "Cardstock 160g", note: "Covers & certificates" },
                ].map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPaperWeight(p.id as any)}
                    className={`p-3 rounded-xl border text-left text-xs transition-all ${
                      paperWeight === p.id
                        ? "bg-amber-500/10 border-amber-500 text-amber-400 font-bold"
                        : "bg-slate-800/60 border-slate-700 text-slate-400"
                    }`}
                  >
                    <span className="block text-white font-medium">{p.label}</span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">{p.note}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Binding Type */}
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-2">
                Document Binding Style
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: "none", label: "No Binding", price: "Free (Stapled)" },
                  { id: "spiral", label: "Spiral Plastic / Wire", price: "+$2.50 / copy" },
                  { id: "thermal", label: "Thermal Book Spine", price: "+$5.50 / copy" },
                ].map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setBinding(b.id as any)}
                    className={`p-3 rounded-xl border text-left text-xs transition-all ${
                      binding === b.id
                        ? "bg-amber-500/10 border-amber-500 text-amber-400 font-bold"
                        : "bg-slate-800/60 border-slate-700 text-slate-400"
                    }`}
                  >
                    <span className="block text-white font-medium">{b.label}</span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">{b.price}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Stamp Add-on */}
            <div className="pt-2 border-t border-slate-800 space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeStamp}
                  onChange={(e) => setIncludeStamp(e.target.checked)}
                  className="w-4 h-4 rounded text-amber-500 accent-amber-500"
                />
                <span className="text-xs font-semibold text-slate-200">
                  Add Custom Self-Inking Rubber Stamp (Trodat Printy) — (+$24.00)
                </span>
              </label>

              {includeStamp && (
                <div className="animate-fadeIn pl-7">
                  <input
                    type="text"
                    placeholder="Stamp lines: Company Name, Reg N°, Address, Contact"
                    value={stampText}
                    onChange={(e) => setStampText(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-xs text-white placeholder-slate-500"
                  />
                </div>
              )}
            </div>

          </div>

          {/* Realtime Summary & Direct Submit Column */}
          <div className="lg:col-span-5 bg-slate-900 border border-amber-500/30 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs uppercase tracking-wider text-amber-400 font-bold">
                  Calculation Summary
                </span>
                <h3 className="text-lg font-serif font-bold text-white">Estimated Quote</h3>
              </div>
              <Sparkles className="w-5 h-5 text-amber-400" />
            </div>

            {/* Line items */}
            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex justify-between">
                <span>
                  Printing ({pages} pages × {copies} {copies > 1 ? "copies" : "copy"} @ {colorMode === "bw" ? "B&W" : "Color"}):
                </span>
                <span className="font-semibold text-white">{formatCurrency(totalPrintCost)}</span>
              </div>

              {binding !== "none" && (
                <div className="flex justify-between">
                  <span>
                    Binding ({binding === "spiral" ? "Spiral" : "Thermal Book"} × {copies}):
                  </span>
                  <span className="font-semibold text-white">{formatCurrency(bindingCost)}</span>
                </div>
              )}

              {includeStamp && (
                <div className="flex justify-between text-amber-300">
                  <span>Custom Trodat Rubber Stamp:</span>
                  <span className="font-semibold">{formatCurrency(stampCost)}</span>
                </div>
              )}

              <div className="pt-3 border-t border-slate-800 flex justify-between items-baseline">
                <span className="text-sm font-bold text-white">Grand Total Estimate:</span>
                <span className="text-2xl font-bold font-serif text-amber-400">
                  {formatCurrency(grandTotal)}
                </span>
              </div>
            </div>

            {/* Direct Order Transmission Form */}
            {submitted ? (
              <div className="bg-emerald-950/60 border border-emerald-500/40 p-4 rounded-xl text-center space-y-2">
                <Check className="w-6 h-6 text-emerald-400 mx-auto" />
                <h4 className="text-sm font-bold text-white">Print Job Logged!</h4>
                <p className="text-xs text-slate-300">
                  We have queued your print estimate of <strong className="text-amber-400">{formatCurrency(grandTotal)}</strong>. Bring your USB flash drive or email files to <strong>print@papeteria-stfrancois.com</strong> quoting this order.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-xs text-amber-400 hover:underline pt-1"
                >
                  Configure another job
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3 pt-2">
                <span className="text-xs font-semibold text-slate-400 block">
                  Send this order to St François Desk:
                </span>

                <input
                  type="text"
                  required
                  placeholder="Your Name / Organisation"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-xs text-white placeholder-slate-500"
                />

                <input
                  type="tel"
                  required
                  placeholder="WhatsApp / Phone number (+...)"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-xs text-white placeholder-slate-500"
                />

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg transition-all"
                >
                  <Printer className="w-4 h-4" />
                  <span>Transmit Print Order & Reserve Slot</span>
                </button>
              </form>
            )}

            <p className="text-[11px] text-slate-500 text-center">
              Payment upon collection at desk (Cash, Card, Mobile Money). Turnaround within 2 hours.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

