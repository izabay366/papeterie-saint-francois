import React from "react";
import Link from "next/link";
import LegalServicesGrid from "@/components/LegalServicesGrid";
import BookingForm from "@/components/BookingForm";
import { Scale, CheckCircle2, FileText, Building2, ShieldCheck, Clock, ArrowRight } from "lucide-react";

export default function LegalServicesPage() {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Banner */}
      <section className="bg-slate-950 text-white py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold border border-amber-500/30">
              <Scale className="w-3.5 h-3.5" />
              <span>Cabinet de Conseil Juridique St François</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              Legal Advisory, Contract Drafting & Corporate Registrations
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              We provide individuals, entrepreneurs, and established businesses with sound, pragmatic legal support. From initial company incorporation to rigorous contract drafting and dispute defense.
            </p>
            <div className="pt-2 flex items-center gap-4 text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                Statutory Compliance
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                Strict Confidentiality
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                Transparent Flat Fees
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <LegalServicesGrid />

      {/* Corporate Incorporation Focus Section */}
      <section className="py-16 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-semibold">
                <Building2 className="w-3.5 h-3.5" />
                <span>Turnkey Corporate Formation</span>
              </div>
              <h2 className="font-serif text-3xl font-bold text-slate-900 leading-tight">
                Launch Your Business with Absolute Legal Confidence
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                Starting a business requires precise legal drafting to avoid future shareholder disputes or regulatory penalties. We draft your bylaws (statuts d’entreprise), register your business with the Trade and Commercial Registry, obtain your Tax ID (NIF/RCCM), and deliver your official corporate seals and invoices.
              </p>

              <div className="space-y-3">
                {[
                  "Complete drafting of Articles of Association tailored to your capital structure",
                  "Appointment of directors and establishment of executive powers",
                  "Trade Registry filing and certificate of incorporation retrieval",
                  "Legal gazette announcement & tax registration delivery",
                  "Corporate stamp (Trodat self-inking seal) manufactured in our Papeteria"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  href="/booking?service=Company%20Formation%20%26%20Registration"
                  className="inline-flex items-center gap-2 bg-slate-900 hover:bg-blue-950 text-amber-400 font-bold px-6 py-3 rounded-xl text-xs sm:text-sm shadow-md transition-all"
                >
                  <span>Start Your Business Formation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Step card breakdown */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
              <h3 className="font-serif font-bold text-lg text-slate-900">
                The 4-Step Incorporation Workflow
              </h3>

              <div className="space-y-4">
                {[
                  {
                    step: "01",
                    title: "Initial Consultation & Structure Choice",
                    desc: "We analyze whether an SARL, SAS, Sole Proprietorship, or Partnership best fits your tax and liability goals."
                  },
                  {
                    step: "02",
                    title: "Bylaws & Document Drafting",
                    desc: "Our legal advisors produce customized Articles of Association within 48 hours for review."
                  },
                  {
                    step: "03",
                    title: "Registry & Tax Administration Filing",
                    desc: "We submit all dossiers to the court registry, commercial registrar, and tax department."
                  },
                  {
                    step: "04",
                    title: "Handover of Official Dossier & Stamp",
                    desc: "You collect your trade register extract, tax ID, and your official corporate rubber stamp."
                  }
                ].map((s) => (
                  <div key={s.step} className="flex items-start gap-4">
                    <span className="font-serif font-black text-xl text-amber-600 shrink-0">
                      {s.step}
                    </span>
                    <div>
                      <h4 className="font-bold text-slate-900 text-xs sm:text-sm">{s.title}</h4>
                      <p className="text-xs text-slate-600 mt-0.5">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Form on page */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <BookingForm />
        </div>
      </section>
    </div>
  );
}

