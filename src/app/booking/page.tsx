import React, { Suspense } from "react";
import BookingForm from "@/components/BookingForm";
import { Scale, ShieldCheck, MapPin, Phone, Clock, FileCheck } from "lucide-react";

export default function BookingPage({
  searchParams,
}: {
  searchParams: { service?: string };
}) {
  const serviceParam = searchParams?.service || "";

  return (
    <div className="bg-slate-50 min-h-screen py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-semibold">
            <Scale className="w-3.5 h-3.5 text-blue-800" />
            <span>Schedule Legal Advisory Session</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">
            Book an Appointment with Legal Counsel
          </h1>
          <p className="text-slate-600 text-sm sm:text-base">
            Select your preferred consultation format (in-office conference at St François or secure video/phone). We confirm your slot immediately with preparation guidelines.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Booking Form */}
          <div className="lg:col-span-8">
            <Suspense fallback={<div className="p-12 text-center text-sm text-slate-500">Loading booking form...</div>}>
              <BookingForm initialService={serviceParam} />
            </Suspense>
          </div>

          {/* Side Info Box */}
          <div className="lg:col-span-4 space-y-6">
            
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
              <h3 className="font-serif font-bold text-base text-slate-900 border-b border-slate-100 pb-2">
                Consultation Guidelines
              </h3>

              <div className="space-y-3 text-xs text-slate-600">
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 block">Duration & Punctuality:</strong>
                    Sessions run 45 to 60 minutes. Please arrive or join the link 5 minutes prior.
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <FileCheck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 block">Documents to Prepare:</strong>
                    Bring any current contracts, court correspondence, ID documents, or company papers.
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 block">Confidentiality:</strong>
                    All discussions are protected under professional secrecy.
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 text-white rounded-2xl p-6 space-y-3 shadow-md">
              <h4 className="font-serif font-bold text-sm text-amber-400">
                Immediate Urgent Assistance?
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                If you have received an imminent court summons, formal notice deadline, or emergency police/tax inspection, contact our urgent desk directly:
              </p>
              <div className="pt-2">
                <a
                  href="tel:+18005550199"
                  className="flex items-center gap-2 text-sm font-bold text-amber-400 hover:text-amber-300"
                >
                  <Phone className="w-4 h-4" />
                  <span>+1 (800) 555-0199 (Urgent Hotline)</span>
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

