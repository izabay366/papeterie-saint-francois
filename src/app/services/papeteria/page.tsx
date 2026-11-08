import React from "react";
import Link from "next/link";
import StationeryCatalog from "@/components/StationeryCatalog";
import PrintCalculator from "@/components/PrintCalculator";
import { Printer, Stamp, BookOpen, Layers, CheckCircle2, ArrowRight } from "lucide-react";

export default function PapeteriaPage() {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Banner */}
      <section className="bg-slate-950 text-white py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/20 text-orange-400 text-xs font-semibold border border-orange-500/30">
              <Printer className="w-3.5 h-3.5" />
              <span>Papeteria & Fournitures Officielles St François</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              Stationery, Professional Printing & Corporate Stamps
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Equip your office and streamline your printing requirements. We provide high-opacity copy paper, custom-manufactured Trodat & Colop rubber stamps, thermal book bindings, and archiving supplies.
            </p>
          </div>
        </div>
      </section>

      {/* Feature Pillars for Papeteria */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
                <Stamp className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-bold text-base text-slate-900">Custom Rubber Stamps</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Self-inking Trodat Printy and Colop models with company name, registration number, address, and logo. Manufactured within 2 to 4 hours.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-900 flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-bold text-base text-slate-900">Spiral & Thermal Binding</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Clean document presentation for academic theses, corporate audits, statutes, financial reports, and project tenders.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-bold text-base text-slate-900">Paper & Office Supplies</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Multipurpose 80g / 100g A4 reams, lever arch binders, archival folders, document pens, and laminating films at wholesale-friendly prices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Catalog */}
      <StationeryCatalog />

      {/* Interactive Print Calculator */}
      <PrintCalculator />
    </div>
  );
}

