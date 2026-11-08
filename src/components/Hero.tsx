import React from "react";
import Link from "next/link";
import { Scale, Printer, Shield, CheckCircle, ArrowRight, Clock, FileText, Stamp, Star } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 text-white py-16 lg:py-24 border-b border-slate-800">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Heading & Value Prop */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/90 border border-amber-500/30 text-xs font-semibold text-amber-300">
              <Shield className="w-3.5 h-3.5 text-amber-400" />
              <span>Cabinet de Conseil Juridique & Bureau de Papeterie Officielle</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
              Legal Advisory & Quality Papeteria{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500">
                Under One Roof
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              From <strong className="text-white">company formation</strong> and <strong className="text-white">bulletproof contract drafting</strong> to <strong className="text-white">official corporate stamps</strong>, <strong className="text-white">thermal document binding</strong>, and premium office supplies.
            </p>

            {/* CTA action buttons */}
            <div className="pt-2 flex flex-col sm:flex-row gap-4">
              <Link
                href="/booking"
                className="inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold px-6 py-3.5 rounded-xl shadow-lg hover:shadow-amber-500/20 transition-all text-sm group"
              >
                <Scale className="w-4 h-4 text-slate-950" />
                <span>Book a Legal Consultation</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/print-order"
                className="inline-flex items-center justify-center gap-2.5 bg-slate-800/80 hover:bg-slate-800 text-slate-200 hover:text-white font-semibold px-6 py-3.5 rounded-xl border border-slate-700 transition-all text-sm"
              >
                <Printer className="w-4 h-4 text-orange-400" />
                <span>Print & Stamp Price Calculator</span>
              </Link>
            </div>

            {/* Quick trust metrics */}
            <div className="pt-6 grid grid-cols-3 gap-4 border-t border-slate-800/80">
              <div>
                <div className="text-2xl font-bold text-white font-serif">1,200+</div>
                <div className="text-xs text-slate-400">Contracts & Dossiers Formed</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-amber-400 font-serif">2-4 Hrs</div>
                <div className="text-xs text-slate-400">Express Rubber Stamps</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white font-serif">100%</div>
                <div className="text-xs text-slate-400">Statutory Legal Rigor</div>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Dual Service Card */}
          <div className="lg:col-span-5 space-y-4">
            {/* Legal Advisory Card */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-800/90 to-slate-900/90 border border-amber-500/20 shadow-xl backdrop-blur-sm relative overflow-hidden group hover:border-amber-500/40 transition-all">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400">
                    <Scale className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white text-base">Legal Advisory Department</h3>
                    <p className="text-xs text-amber-300/90">Bylaws, Commercial Leases, Amicable Settlements</p>
                  </div>
                </div>
                <span className="text-xs bg-amber-400/10 text-amber-400 px-2.5 py-1 rounded-full font-semibold border border-amber-400/20">
                  Certified
                </span>
              </div>
              <ul className="mt-3.5 space-y-2 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>Company Formation & Trade Registry (SARL, LLC, Sole)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>Custom Contract Drafting & Formal Demand Letters</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>Confidential In-person or Video Legal Consultations</span>
                </li>
              </ul>
              <div className="mt-4 pt-3 border-t border-slate-700/60 flex justify-between items-center text-xs">
                <span className="text-slate-400">Consultation fee: from $50</span>
                <Link href="/services/legal" className="text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-1">
                  Explore legal practice <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>

            {/* Papeteria & Print Bureau Card */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-800/90 to-slate-900/90 border border-orange-500/20 shadow-xl backdrop-blur-sm relative overflow-hidden group hover:border-orange-500/40 transition-all">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-orange-500/20 text-orange-400">
                    <Printer className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white text-base">Papeteria & Printing Bureau</h3>
                    <p className="text-xs text-orange-300/90">Official Stamps, Bindings, Office Supplies</p>
                  </div>
                </div>
                <span className="text-xs bg-orange-400/10 text-orange-400 px-2.5 py-1 rounded-full font-semibold border border-orange-400/20">
                  Same-Day
                </span>
              </div>
              <ul className="mt-3.5 space-y-2 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                  <span>Trodat & Colop Custom Self-Inking Rubber Stamps</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                  <span>Spiral & Book-Grade Thermal Document Binding</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                  <span>High-Speed Digital Copies & Premium A4 Reams</span>
                </li>
              </ul>
              <div className="mt-4 pt-3 border-t border-slate-700/60 flex justify-between items-center text-xs">
                <span className="text-slate-400">A4 Reams: $6.50 | Stamps: from $19</span>
                <Link href="/services/papeteria" className="text-orange-400 hover:text-orange-300 font-semibold flex items-center gap-1">
                  View full catalog <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

