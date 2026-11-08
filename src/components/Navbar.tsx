"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Scale, Printer, Calendar, Phone, Menu, X, ArrowRight, ShieldCheck } from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm transition-all">
      {/* Top emergency / contact banner */}
      <div className="bg-slate-900 text-slate-300 text-xs px-4 py-1.5 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="font-medium text-white">Desk Open Today:</span> 8:00 AM – 6:00 PM
          </span>
          <span className="hidden sm:inline-block text-slate-400">|</span>
          <span className="hidden sm:inline-block">Confidential Legal Consultations & Urgent Printing</span>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="tel:+1234567890"
            className="hover:text-amber-400 transition-colors flex items-center gap-1"
          >
            <Phone className="w-3 h-3 text-amber-400" />
            <span className="font-semibold text-slate-200">+1 (800) 555-0199</span>
          </a>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-slate-900 to-blue-950 flex items-center justify-center text-amber-400 shadow-md group-hover:scale-105 transition-transform border border-amber-400/30">
              <Scale className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-serif font-black text-xl tracking-tight text-slate-900 group-hover:text-blue-900 transition-colors">
                  PAPETERIA ST FRANÇOIS
                </span>
              </div>
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-700 flex items-center gap-1">
                <span>& Legal Advisory Bureau</span>
                <ShieldCheck className="w-3.5 h-3.5 text-amber-600 inline" />
              </p>
            </div>
          </Link>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-700">
            <Link href="/" className="hover:text-blue-900 transition-colors">
              Home
            </Link>
            <Link
              href="/services/legal"
              className="flex items-center gap-1.5 hover:text-blue-900 transition-colors"
            >
              <Scale className="w-4 h-4 text-amber-600" />
              Legal Advisory
            </Link>
            <Link
              href="/services/papeteria"
              className="flex items-center gap-1.5 hover:text-blue-900 transition-colors"
            >
              <Printer className="w-4 h-4 text-orange-600" />
              Papeteria & Supplies
            </Link>
            <Link href="/print-order" className="hover:text-blue-900 transition-colors">
              Print & Stamp Calculator
            </Link>
            <Link href="/contact" className="hover:text-blue-900 transition-colors">
              Location & Contact
            </Link>
          </nav>

          {/* Action Button */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/booking"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-950 to-slate-900 hover:from-blue-900 hover:to-slate-800 text-white text-sm font-semibold px-5 py-2.5 rounded-lg shadow-md hover:shadow-lg transition-all border border-amber-500/30"
            >
              <Calendar className="w-4 h-4 text-amber-400" />
              <span>Book Consultation</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile hamburger */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:text-slate-950 hover:bg-slate-100"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3 animate-fadeIn">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 text-base font-medium text-slate-800 hover:bg-slate-50 rounded-lg"
          >
            Home
          </Link>
          <Link
            href="/services/legal"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2 px-3 py-2 text-base font-medium text-slate-800 hover:bg-slate-50 rounded-lg"
          >
            <Scale className="w-4 h-4 text-amber-600" />
            Legal Advisory Services
          </Link>
          <Link
            href="/services/papeteria"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2 px-3 py-2 text-base font-medium text-slate-800 hover:bg-slate-50 rounded-lg"
          >
            <Printer className="w-4 h-4 text-orange-600" />
            Papeteria & Supplies Catalog
          </Link>
          <Link
            href="/print-order"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 text-base font-medium text-slate-800 hover:bg-slate-50 rounded-lg"
          >
            Print & Stamp Calculator
          </Link>
          <Link
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 text-base font-medium text-slate-800 hover:bg-slate-50 rounded-lg"
          >
            Contact & Location
          </Link>

          <div className="pt-2">
            <Link
              href="/booking"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 bg-slate-900 text-amber-400 font-semibold px-4 py-3 rounded-lg text-sm"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Legal Consultation</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

