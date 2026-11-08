import React from "react";
import Link from "next/link";
import Hero from "@/components/Hero";
import LegalServicesGrid from "@/components/LegalServicesGrid";
import StationeryCatalog from "@/components/StationeryCatalog";
import PrintCalculator from "@/components/PrintCalculator";
import BookingForm from "@/components/BookingForm";
import Testimonials from "@/components/Testimonials";
import FAQAccordion from "@/components/FAQAccordion";
import { Scale, Printer, CheckCircle, ArrowRight, ShieldCheck, Clock, FileText, Phone } from "lucide-react";

export default function HomePage() {
  return (
    <div>
      {/* 1. Hero */}
      <Hero />

      {/* 2. Key Pillars / Why Choose Us */}
      <section className="py-12 bg-white border-b border-slate-150">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
              <div className="p-2.5 rounded-lg bg-blue-100 text-blue-900 shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm">Certified Legal Advice</h4>
                <p className="text-xs text-slate-500 mt-1">Rigorous statutory compliance, contracts, and company bylaws.</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
              <div className="p-2.5 rounded-lg bg-orange-100 text-orange-900 shrink-0">
                <Printer className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm">Express Rubber Stamps</h4>
                <p className="text-xs text-slate-500 mt-1">Trodat & Colop stamps engraved and ready within 2 to 4 hours.</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
              <div className="p-2.5 rounded-lg bg-emerald-100 text-emerald-900 shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm">Prompt Document Turnaround</h4>
                <p className="text-xs text-slate-500 mt-1">High-volume printing, spiral binding, and formal notices in 24h.</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
              <div className="p-2.5 rounded-lg bg-amber-100 text-amber-900 shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm">One-Stop Administrative Desk</h4>
                <p className="text-xs text-slate-500 mt-1">Everything from stationery supplies to legal advice in one visit.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Legal Advisory Showcase */}
      <LegalServicesGrid />

      {/* 4. Interactive Print & Stamp Cost Calculator */}
      <PrintCalculator />

      {/* 5. Stationery & Supplies Catalog */}
      <StationeryCatalog />

      {/* 6. Quick Booking Section */}
      <section className="py-16 bg-slate-100" id="book-consultation">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-100/80 px-3 py-1 rounded-full">
              Confidential Scheduling
            </span>
            <h2 className="text-3xl font-serif font-bold text-slate-900">
              Book Your Legal Consultation Online
            </h2>
            <p className="text-slate-600 text-sm">
              Lock in your appointment with our counsel. Choose between an in-person conference at St François office or a secure video consultation.
            </p>
          </div>

          <BookingForm />
        </div>
      </section>

      {/* 7. Testimonials */}
      <Testimonials />

      {/* 8. FAQ */}
      <FAQAccordion />

      {/* 9. Pre-Footer Call to Action */}
      <section className="py-12 bg-gradient-to-r from-blue-950 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="font-serif text-2xl font-bold text-white">
              Need Urgent Contract Review or a Rubber Stamp Today?
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm">
              Our legal advisors and print technicians are ready at our St François desk to assist you.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/booking"
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-6 py-3 rounded-xl text-xs sm:text-sm shadow-md transition-all"
            >
              Book Consultation Now
            </Link>
            <Link
              href="/contact"
              className="bg-slate-800 hover:bg-slate-700 text-white font-semibold px-6 py-3 rounded-xl text-xs sm:text-sm border border-slate-700 transition-all"
            >
              Desk Directions & Hours
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

