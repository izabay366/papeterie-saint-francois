"use client";

import React, { useState, useEffect } from "react";
import {
  Calendar as CalendarIcon,
  Clock,
  Video,
  MapPin,
  Phone,
  ShieldCheck,
  CheckCircle,
  AlertTriangle,
  ArrowRight,
  FileText
} from "lucide-react";
import { legalServices } from "@/data/legalServices";

interface BookingFormProps {
  initialService?: string;
}

export default function BookingForm({ initialService = "" }: BookingFormProps) {
  const [service, setService] = useState<string>(initialService || legalServices[0].title);
  const [meetingMode, setMeetingMode] = useState<"in-person" | "video" | "phone">("in-person");
  const [date, setDate] = useState<string>("");
  const [timeSlot, setTimeSlot] = useState<string>("10:00 AM - 11:00 AM");
  const [fullName, setFullName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [urgency, setUrgency] = useState<"normal" | "urgent">("normal");
  
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [bookingRef, setBookingRef] = useState<string>("");

  useEffect(() => {
    if (initialService) {
      setService(initialService);
    }
    // Set default date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const yyyy = tomorrow.getFullYear();
    const mm = String(tomorrow.getMonth() + 1).padStart(2, "0");
    const dd = String(tomorrow.getDate()).padStart(2, "0");
    setDate(`${yyyy}-${mm}-${dd}`);
  }, [initialService]);

  const timeSlots = [
    "09:00 AM - 10:00 AM",
    "10:00 AM - 11:00 AM",
    "11:30 AM - 12:30 PM",
    "02:00 PM - 03:00 PM",
    "03:30 PM - 04:30 PM",
    "05:00 PM - 06:00 PM",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = "PSF-" + Math.floor(100000 + Math.random() * 900000);
    setBookingRef(ref);
    setIsSubmitted(true);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-3xl shadow-xl overflow-hidden">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 p-6 sm:p-8 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-semibold mb-2">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
            <span>Strict Professional Secrecy & Privilege</span>
          </div>
          <h3 className="font-serif text-2xl font-bold">Reserve a Legal Consultation</h3>
          <p className="text-slate-300 text-xs sm:text-sm mt-1">
            Choose your preferred time slot for an in-person meeting at our St François desk or secure video conference.
          </p>
        </div>
        <div className="text-right hidden sm:block">
          <span className="text-xs text-slate-400 block font-medium">Standard Fee</span>
          <span className="font-serif text-2xl font-bold text-amber-400">$50.00</span>
          <span className="text-[11px] text-slate-400 block">45 min session</span>
        </div>
      </div>

      <div className="p-6 sm:p-8">
        {isSubmitted ? (
          <div className="py-12 text-center max-w-md mx-auto space-y-4 animate-fadeIn">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle className="w-8 h-8" />
            </div>

            <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
              Appointment Confirmed
            </span>

            <h3 className="font-serif text-2xl font-bold text-slate-900">
              We Look Forward to Advising You
            </h3>

            <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl text-left text-xs space-y-2">
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="text-slate-500">Booking Reference:</span>
                <span className="font-mono font-bold text-slate-900">{bookingRef}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Client:</span>
                <span className="font-semibold text-slate-800">{fullName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Practice Area:</span>
                <span className="font-semibold text-slate-800">{service}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Format:</span>
                <span className="font-semibold text-slate-800 uppercase">{meetingMode}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Date & Slot:</span>
                <span className="font-semibold text-slate-800">{date} at {timeSlot}</span>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              A calendar invite and preparation checklist have been registered for <strong className="text-slate-900">{phone}</strong>. Our legal counsel will review any notes beforehand.
            </p>

            <button
              onClick={() => setIsSubmitted(false)}
              className="mt-4 bg-slate-900 hover:bg-slate-800 text-amber-400 font-bold px-6 py-2.5 rounded-xl text-xs transition-colors"
            >
              Book Another Session
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* 1. Legal Service Selection */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-2">
                1. Select Legal Practice Area
              </label>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm text-slate-900 font-medium"
              >
                {legalServices.map((s) => (
                  <option key={s.id} value={s.title}>
                    {s.title} ({s.priceEstimate})
                  </option>
                ))}
                <option value="Other Specific Legal Matter">Other Custom Legal Consultation</option>
              </select>
            </div>

            {/* 2. Meeting Mode */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-2">
                2. Consultation Format
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setMeetingMode("in-person")}
                  className={`p-3.5 rounded-xl border text-left text-xs transition-all flex items-center gap-3 ${
                    meetingMode === "in-person"
                      ? "bg-blue-50 border-blue-900 text-blue-950 font-bold shadow-sm"
                      : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  <MapPin className="w-5 h-5 text-amber-600 shrink-0" />
                  <div>
                    <span className="block text-slate-900 font-bold">In-Person Desk</span>
                    <span className="text-[11px] text-slate-500">St François Office</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setMeetingMode("video")}
                  className={`p-3.5 rounded-xl border text-left text-xs transition-all flex items-center gap-3 ${
                    meetingMode === "video"
                      ? "bg-blue-50 border-blue-900 text-blue-950 font-bold shadow-sm"
                      : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  <Video className="w-5 h-5 text-amber-600 shrink-0" />
                  <div>
                    <span className="block text-slate-900 font-bold">Secure Video</span>
                    <span className="text-[11px] text-slate-500">Google Meet / Zoom</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setMeetingMode("phone")}
                  className={`p-3.5 rounded-xl border text-left text-xs transition-all flex items-center gap-3 ${
                    meetingMode === "phone"
                      ? "bg-blue-50 border-blue-900 text-blue-950 font-bold shadow-sm"
                      : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  <Phone className="w-5 h-5 text-amber-600 shrink-0" />
                  <div>
                    <span className="block text-slate-900 font-bold">Phone Call</span>
                    <span className="text-[11px] text-slate-500">Direct Hotline</span>
                  </div>
                </button>
              </div>
            </div>

            {/* 3. Date & Time Selection */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-2">
                  3. Preferred Date
                </label>
                <div className="relative">
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm text-slate-900 font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-2">
                  Time Slot
                </label>
                <select
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm text-slate-900 font-medium"
                >
                  {timeSlots.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* 4. Client Contact Coordinates */}
            <div className="space-y-4 pt-2 border-t border-slate-100">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
                4. Your Contact Coordinates & Brief Description
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Full Name / Representative"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs sm:text-sm text-slate-900"
                />

                <input
                  type="tel"
                  required
                  placeholder="Phone / WhatsApp (+...)"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs sm:text-sm text-slate-900"
                />

                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs sm:text-sm text-slate-900"
                />
              </div>

              <textarea
                rows={3}
                placeholder="Brief summary of your inquiry (e.g. drafting commercial lease, review of supplier dispute, creating an SARL)..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs sm:text-sm text-slate-900 placeholder-slate-400"
              />

              {/* Urgency flag */}
              <div className="flex items-center gap-6 text-xs text-slate-700">
                <span className="font-semibold">Urgency level:</span>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="radio"
                    name="urgency"
                    value="normal"
                    checked={urgency === "normal"}
                    onChange={() => setUrgency("normal")}
                    className="accent-slate-900"
                  />
                  <span>Normal (Within 24-48h)</span>
                </label>
                <label className="flex items-center gap-1.5 cursor-pointer text-amber-700 font-semibold">
                  <input
                    type="radio"
                    name="urgency"
                    value="urgent"
                    checked={urgency === "urgent"}
                    onChange={() => setUrgency("urgent")}
                    className="accent-amber-600"
                  />
                  <span>Urgent (Same Day / Formal Notice Deadline)</span>
                </label>
              </div>
            </div>

            {/* Submit CTA */}
            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Your information is strictly protected by client confidentiality.</span>
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-blue-950 text-amber-400 font-bold px-8 py-3.5 rounded-xl shadow-lg transition-all text-sm"
              >
                <CalendarIcon className="w-4 h-4" />
                <span>Confirm Consultation Reservation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </form>
        )}
      </div>

    </div>
  );
}

