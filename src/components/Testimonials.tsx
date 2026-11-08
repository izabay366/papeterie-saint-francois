import React from "react";
import { testimonialsList } from "@/data/faqData";
import { Star, Quote, CheckCircle } from "lucide-react";

export default function Testimonials() {
  return (
    <section className="py-16 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="text-xs uppercase tracking-widest text-amber-700 font-bold bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
            Client Experiences
          </span>
          <h2 className="text-3xl font-serif font-bold text-slate-900">
            Trusted by Entrepreneurs, Jurists & Professionals
          </h2>
          <p className="text-slate-600 text-sm">
            Read what our clients say about our legal rigor, prompt turnaround, and quality stationery services.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonialsList.map((test) => (
            <div
              key={test.id}
              className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-400 gap-0.5">
                    {Array.from({ length: test.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] font-semibold uppercase text-slate-400 tracking-wider">
                    {test.serviceType === "legal" ? "Legal Advisory" : "Papeteria & Print"}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic">
                  "{test.content}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200/60 mt-4 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-900">{test.clientName}</h4>
                  <p className="text-[11px] text-slate-500">{test.clientRole}</p>
                </div>
                <span className="text-[10px] text-slate-400">{test.date}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

