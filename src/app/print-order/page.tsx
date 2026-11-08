import React from "react";
import PrintCalculator from "@/components/PrintCalculator";
import { Printer, Upload, CheckCircle2, ShieldAlert, Sparkles } from "lucide-react";

export default function PrintOrderPage() {
  return (
    <div className="bg-slate-900 min-h-screen">
      <div className="pt-8">
        <PrintCalculator />
      </div>

      {/* Printing Specifications Details */}
      <section className="py-16 bg-slate-950 text-slate-300 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <h3 className="font-serif text-2xl font-bold text-white">
              Printing & Manufacturing Specifications
            </h3>
            <p className="text-xs text-slate-400">
              Technical standards adhered to at our Papeteria St François print lab.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
            <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-2">
              <span className="font-bold text-white text-sm block">Laser Printing Engines</span>
              <p className="text-slate-400 leading-relaxed">
                We utilize production digital presses with true 1200 x 1200 DPI resolution, ensuring sharp micro-text in legal clauses and vibrant full-color company reports.
              </p>
            </div>

            <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-2">
              <span className="font-bold text-white text-sm block">Trodat Laser Stamp Engraving</span>
              <p className="text-slate-400 leading-relaxed">
                Rubber dies are laser-engraved with precision optics to guarantee crisp ink impressions, sharp logos, and longevity exceeding 10,000 imprints before pad replacement.
              </p>
            </div>

            <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-2">
              <span className="font-bold text-white text-sm block">Thermal & Spiral Bindings</span>
              <p className="text-slate-400 leading-relaxed">
                High-strength polymer resins and coated wire rings. Crystal clear 200-micron front covers with scratch-resistant back boards for court and academic presentation.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

