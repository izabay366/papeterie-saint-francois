"use client";

import React, { useState } from "react";
import Link from "next/link";
import { legalServices } from "@/data/legalServices";
import { LegalService } from "@/types";
import {
  Scale,
  Building2,
  FileCheck,
  Briefcase,
  AlertCircle,
  Home,
  Clock,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Info
} from "lucide-react";

export default function LegalServicesGrid() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeModalService, setActiveModalService] = useState<LegalService | null>(null);

  const categories = [
    { id: "all", label: "All Legal Practice Areas" },
    { id: "business", label: "Company Formation" },
    { id: "contracts", label: "Contracts & Agreements" },
    { id: "litigation", label: "Legal Advice & Dispute" },
    { id: "administrative", label: "Administrative Secretariat" },
  ];

  const filteredServices =
    selectedCategory === "all"
      ? legalServices
      : legalServices.filter((s) => s.category === selectedCategory);

  const getIcon = (name: string) => {
    switch (name) {
      case "Building2":
        return <Building2 className="w-6 h-6 text-amber-600" />;
      case "FileCheck":
        return <FileCheck className="w-6 h-6 text-amber-600" />;
      case "Scale":
        return <Scale className="w-6 h-6 text-amber-600" />;
      case "Briefcase":
        return <Briefcase className="w-6 h-6 text-amber-600" />;
      case "AlertCircle":
        return <AlertCircle className="w-6 h-6 text-amber-600" />;
      case "Home":
        return <Home className="w-6 h-6 text-amber-600" />;
      default:
        return <Scale className="w-6 h-6 text-amber-600" />;
    }
  };

  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-semibold">
            <Scale className="w-3.5 h-3.5" />
            <span>Cabinet de Conseil Juridique St François</span>
          </div>
          <h2 className="text-3xl font-serif font-bold text-slate-900">
            Tailored Legal Assistance & Corporate Guidance
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Professional legal drafting, statutory registrations, and strategic consultations designed to secure your business ventures and personal rights.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                selectedCategory === cat.id
                  ? "bg-slate-900 text-amber-400 shadow-sm"
                  : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md hover:border-amber-400/60 transition-all flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-200/60 group-hover:bg-amber-100/80 transition-colors">
                    {getIcon(service.icon)}
                  </div>
                  <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md">
                    {service.turnaroundTime}
                  </span>
                </div>

                <div>
                  <h3 className="font-serif font-bold text-lg text-slate-900 group-hover:text-blue-950 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 line-clamp-3">
                    {service.shortDesc}
                  </p>
                </div>

                {/* Key deliverables pills */}
                <div className="space-y-1.5 pt-2">
                  <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                    What we deliver:
                  </span>
                  {service.deliverables.slice(0, 2).map((item, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 text-xs text-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span className="truncate">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price & Action footer */}
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-slate-400 block font-medium">Pricing</span>
                  <span className="text-sm font-bold text-slate-900">{service.priceEstimate}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveModalService(service)}
                    className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg text-xs"
                    title="View service details"
                  >
                    <Info className="w-4 h-4" />
                  </button>

                  <Link
                    href={`/booking?service=${encodeURIComponent(service.title)}`}
                    className="inline-flex items-center gap-1.5 bg-slate-900 hover:bg-blue-950 text-amber-400 text-xs font-semibold px-3 py-2 rounded-lg transition-colors"
                  >
                    <span>Book</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal for in-depth service description */}
        {activeModalService && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white max-w-lg w-full rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-fadeIn">
              <div className="p-6 bg-slate-900 text-white flex justify-between items-start">
                <div className="space-y-1">
                  <span className="text-xs uppercase tracking-wider text-amber-400 font-semibold">
                    Legal Advisory Practice
                  </span>
                  <h3 className="font-serif font-bold text-xl">{activeModalService.title}</h3>
                </div>
                <button
                  onClick={() => setActiveModalService(null)}
                  className="text-slate-400 hover:text-white text-lg p-1"
                >
                  ✕
                </button>
              </div>

              <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
                <p className="text-sm text-slate-700 leading-relaxed">
                  {activeModalService.fullDesc}
                </p>

                <div className="bg-slate-50 p-4 rounded-xl space-y-2 border border-slate-100">
                  <span className="text-xs font-bold uppercase text-slate-900 block">
                    Deliverables Included:
                  </span>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    {activeModalService.deliverables.map((del, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-amber-50/60 p-4 rounded-xl space-y-2 border border-amber-200/50">
                  <span className="text-xs font-bold uppercase text-amber-900 block">
                    Required From Client:
                  </span>
                  <ul className="space-y-1 text-xs text-amber-950">
                    {activeModalService.requirements.map((req, i) => (
                      <li key={i} className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-600" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-600 pt-2">
                  <span>
                    Estimated duration: <strong className="text-slate-900">{activeModalService.turnaroundTime}</strong>
                  </span>
                  <span>
                    Estimate: <strong className="text-slate-900">{activeModalService.priceEstimate}</strong>
                  </span>
                </div>
              </div>

              <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  onClick={() => setActiveModalService(null)}
                  className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200 rounded-lg"
                >
                  Close
                </button>
                <Link
                  href={`/booking?service=${encodeURIComponent(activeModalService.title)}`}
                  className="px-4 py-2 text-xs font-bold bg-slate-900 text-amber-400 rounded-lg hover:bg-blue-950"
                  onClick={() => setActiveModalService(null)}
                >
                  Book Consultation for this Service
                </Link>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}

