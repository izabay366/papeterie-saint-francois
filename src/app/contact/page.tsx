"use client";

import React, { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, MessageSquare } from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("General Legal / Stationery Inquiry");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-semibold">
            <MapPin className="w-3.5 h-3.5" />
            <span>Desk Location & Coordinates</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">
            Contact Papeteria St François & Legal Advisor
          </h1>
          <p className="text-slate-600 text-sm sm:text-base">
            Visit our desk in person, call our consultation hotline, or send us an inquiry. We respond to all correspondence promptly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Coordinates & Hours Card */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
              <h3 className="font-serif font-bold text-lg text-slate-900 border-b border-slate-100 pb-3">
                Our Physical Desk & Office
              </h3>

              <div className="space-y-4 text-xs sm:text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-amber-50 text-amber-700 shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-slate-900 block font-semibold">Physical Address:</strong>
                    <span>124 Avenue St François, Commercial District, Floor 1</span>
                    <span className="block text-slate-500 text-xs mt-0.5">Easily accessible with customer parking available</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-blue-50 text-blue-700 shrink-0 mt-0.5">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-slate-900 block font-semibold">Telephone & WhatsApp:</strong>
                    <a href="tel:" className="text-blue-900 font-bold hover:underline block">
                      +1 (800) 555-0199 (Front Desk)
                    </a>
                    <a href="https://wa.me/18005550199" className="text-emerald-700 font-semibold text-xs hover:underline block mt-0.5">
                      Chat on WhatsApp: 
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-orange-50 text-orange-700 shrink-0 mt-0.5">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-slate-900 block font-semibold">Direct Email:</strong>
                    <a href="mailto:contact@papeteria-stfrancois.com" className="text-slate-700 hover:text-slate-950 block">
                      contact@papeteria-stfrancois.com
                    </a>
                    <a href="mailto:print@papeteria-stfrancois.com" className="text-slate-500 text-xs hover:underline block">
                      print@papeteria-stfrancois.com (For print documents)
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-emerald-50 text-emerald-700 shrink-0 mt-0.5">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-slate-900 block font-semibold">Operating Hours:</strong>
                    <div className="text-xs text-slate-600 space-y-0.5 mt-1">
                      <p><strong>Monday - Friday:</strong> 8:00 AM – 6:00 PM</p>
                      <p><strong>Saturday:</strong> 8:30 AM – 1:00 PM</p>
                      <p className="text-amber-700 font-medium">Sunday: Closed (Emergency appointments only)</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Interactive Map Visual Representation */}
            <div className="bg-slate-900 text-white p-6 rounded-3xl border border-slate-800 shadow-sm relative overflow-hidden">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs uppercase tracking-wider text-amber-400 font-bold">
                  St François District Location
                </span>
                <span className="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full font-bold">
                  Open Today
                </span>
              </div>
              <div className="h-32 bg-slate-800 rounded-xl border border-slate-700 flex flex-col items-center justify-center p-4 text-center">
                <MapPin className="w-8 h-8 text-amber-400 mb-1 animate-bounce" />
                <span className="text-xs font-bold text-white">124 Avenue St François</span>
                <span className="text-[11px] text-slate-400">Next to the Commercial Court & Post Office</span>
              </div>
            </div>

          </div>

          {/* Contact Message Form */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
            <h3 className="font-serif font-bold text-xl text-slate-900 mb-2">
              Send an Inquiry Message
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm mb-6">
              Have a question about a contract, company registration fees, or a large stationery bulk order? Send us a message and our team will get back to you promptly.
            </p>

            {sent ? (
              <div className="p-8 text-center bg-emerald-50 border border-emerald-200 rounded-2xl space-y-3 animate-fadeIn">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="font-serif font-bold text-lg text-slate-900">Message Transmitted!</h4>
                <p className="text-xs text-slate-600 max-w-sm mx-auto">
                  Thank you, <strong className="text-slate-900">{name}</strong>. Your message has been sent to the Papeteria St François desk. We will respond via email or phone shortly.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-2 text-xs font-bold text-blue-900 hover:underline"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Jean-Luc Dupont"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full text-xs sm:text-sm p-3 bg-slate-50 border border-slate-200 rounded-xl"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. jldupont@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full text-xs sm:text-sm p-3 bg-slate-50 border border-slate-200 rounded-xl"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Phone / WhatsApp *</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +1 (800) 555-0199"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full text-xs sm:text-sm p-3 bg-slate-50 border border-slate-200 rounded-xl"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Subject</label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full text-xs sm:text-sm p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800"
                    >
                      <option value="General Legal / Stationery Inquiry">General Legal / Stationery Inquiry</option>
                      <option value="Company Formation & Bylaws">Company Formation & Bylaws</option>
                      <option value="Contract Drafting / Review">Contract Drafting / Review</option>
                      <option value="Custom Stamp Manufacturing">Custom Stamp Manufacturing</option>
                      <option value="Bulk Paper & Print Quote">Bulk Paper & Print Quote</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Your Message or Question *</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe your legal matter, document requirements, or stationery volume..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full text-xs sm:text-sm p-3 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-slate-900 hover:bg-blue-950 text-amber-400 font-bold py-3.5 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>Transmit Inquiry to St François Desk</span>
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}

