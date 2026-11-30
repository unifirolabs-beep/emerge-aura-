"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import {
  Send,
  CheckCircle2,
  Phone,
  Mail,
  User,
  MessageSquare,
  Car,
  Hotel,
  Clock,
  MapPin,
  HelpCircle,
  Calendar,
  ChevronDown,
  ExternalLink,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export default function HelpPageContent() {
  const shouldReduceMotion = useReducedMotion();

  // Contact form state
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    email: "",
    category: "General Inquiry",
    query: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // FAQ Accordion state
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate clean submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 700);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      contact: "",
      email: "",
      category: "General Inquiry",
      query: "",
    });
    setIsSubmitted(false);
  };

  const faqs = [
    {
      question: "How do I book airport or railway station transit to Bharat Nivas?",
      answer:
        "Direct transit coordination, including pickups from Chennai International Airport (MAA, ~2.5 hrs) and Puducherry Airport / Railway Station, is managed by our designated travel partner, Chale Holidays (+91 73388 24449). Contact them directly via call or WhatsApp to schedule your vehicle.",
    },
    {
      question: "How can I book partner hotels or guest houses in Auroville & Puducherry?",
      answer:
        "Special conclave delegate rates have been negotiated across partner hotels, boutique eco-resorts, and serene Auroville guest houses. For hotel and local travel booking, please reach our designated travel partner Chale Holidays (+91 73388 24449) for reservations.",
    },
    {
      question: "What are the conclave venue timings on December 5 and 6?",
      answer:
        "On Day 1 (Saturday, 5 Dec), registration opens at 08:00 AM, with keynote sessions, parallel tracks, the evening concert, and dinner concluding at 09:00 PM. On Day 2 (Sunday, 6 Dec), proceedings begin at 08:30 AM and wrap up with the Valedictory Ceremony and High Tea at 05:30 PM.",
    },
    {
      question: "Is dedicated parking available at the venue for attendees?",
      answer:
        "Yes, complimentary secure parking is available on campus at Bharat Nivas for all delegates, speakers, investors, and exhibitors. Conclave marshals will guide you at the entrance gate.",
    },
    {
      question: "Where and when do I collect my delegate badge and kit?",
      answer:
        "Official delegate credentials, conclave kits, and access passes can be collected at the main Registration Desk at Bharat Nivas starting at 08:00 AM on 5 December upon displaying your registration QR code.",
    },
  ];

  return (
    <div className="relative w-full pt-32 sm:pt-40 pb-24 sm:pb-32 overflow-hidden bg-[#F7F2E8] text-[#17352B]">
      {/* Ambient background glows */}
      <div
        className="absolute top-20 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(200,155,60,0.12)_0%,transparent_70%)] pointer-events-none z-0"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/3 -right-20 w-[500px] h-[500px] bg-[#073B2A]/5 rounded-full blur-[140px] pointer-events-none z-0"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-14 sm:mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="text-[11px] sm:text-[12px] font-sans font-semibold tracking-[0.26em] text-[#C89B3C] uppercase">
              SUPPORT & HOSPITALITY DESK
            </span>
          </div>

          <h1 className="font-editorial text-[48px] sm:text-[66px] lg:text-[76px] font-semibold text-[#073B2A] tracking-tight leading-none mb-4">
            Help & Assistance
          </h1>

          <p className="font-sans text-[16px] sm:text-[18px] text-[#17352B]/75 leading-relaxed max-w-[640px] mx-auto">
            Need travel coordination, accommodation details, or have questions about EMERGE AURO? Our designated partners and support team are here to assist you.
          </p>
        </motion.div>

        {/* ─────────────────────────────────────────────────────────────
            1. TRAVEL DESK & HOTELS / STAY CARDS (Chale Holidays)
           ───────────────────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 mb-14 sm:mb-16">
          {/* Travel Desk Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative bg-white rounded-[26px] p-7 sm:p-9 border border-[#E7DEC8] shadow-[0_8px_30px_rgba(7,59,42,0.04)] hover:shadow-[0_16px_40px_rgba(7,59,42,0.08)] hover:border-[#C89B3C]/60 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <div className="w-12 h-12 rounded-2xl bg-[#073B2A]/5 border border-[#073B2A]/10 flex items-center justify-center text-[#073B2A]">
                  <Car className="w-6 h-6 stroke-[1.8]" />
                </div>
                <span className="text-[10px] sm:text-[10.5px] font-sans font-bold tracking-[0.2em] text-[#C89B3C] uppercase bg-[#C89B3C]/10 px-3 py-1 rounded-full border border-[#C89B3C]/20">
                  Concierge & Transit
                </span>
              </div>

              <h2 className="font-editorial text-[28px] sm:text-[32px] font-semibold text-[#073B2A] mb-2">
                Travel Desk
              </h2>
              <p className="font-sans text-[14.5px] sm:text-[15.5px] text-[#17352B]/75 leading-relaxed mb-6">
                For hotel and local travel booking, please reach our designated travel partner:
              </p>

              {/* Chale Holidays Travel Partner Details Box */}
              <div className="bg-[#F7F2E8]/80 rounded-2xl p-5 sm:p-6 border border-[#E7DEC8] space-y-4">
                <div className="flex items-center gap-4">
                  {/* Chale Holidays Logo */}
                  <div className="relative w-16 h-16 sm:w-18 sm:h-18 rounded-xl overflow-hidden bg-white border border-[#E7DEC8] p-1.5 flex items-center justify-center shadow-xs shrink-0">
                    <Image
                      src="/sponsers/chale holidays.png"
                      alt="Chale Holidays - Designated Travel Partner"
                      width={72}
                      height={72}
                      className="object-contain"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#C89B3C] block mb-0.5">
                      Designated Travel Partner
                    </span>
                    <h3 className="text-[18px] sm:text-[20px] font-editorial font-bold text-[#073B2A] leading-tight">
                      Chale Holidays
                    </h3>
                    <p className="text-[12px] font-sans text-[#17352B]/60 mt-0.5">
                      Airport & Railway Transfers · Local Cabs · Commute
                    </p>
                  </div>
                </div>

                <div className="h-[1px] w-full bg-[#E7DEC8]" />

                {/* Contact Number & Direct Action Buttons */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <div>
                    <span className="text-[10.5px] font-sans font-bold uppercase tracking-wider text-[#17352B]/50 block">
                      Contact Helpline
                    </span>
                    <a
                      href="tel:+917338824449"
                      className="text-[18px] sm:text-[20px] font-mono font-bold text-[#073B2A] hover:text-[#C89B3C] transition-colors inline-flex items-center gap-2"
                    >
                      <Phone className="w-4 h-4 text-[#C89B3C]" />
                      <span>733 882 4449</span>
                    </a>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href="tel:+917338824449"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#073B2A] text-white text-[12px] font-semibold hover:bg-[#062B1F] transition-colors shadow-xs"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Call Now</span>
                    </a>
                    <a
                      href="https://wa.me/917338824449?text=Hello%20Chale%20Holidays%2C%20I%20am%20attending%20EMERGE%20AURO%202026%20and%20need%20local%20travel%20assistance."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#25D366]/15 text-[#128C7E] border border-[#25D366]/30 text-[12px] font-semibold hover:bg-[#25D366]/25 transition-colors"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-5 text-[12px] font-sans text-[#17352B]/55">
              * Dedicated assistance for conclave delegates, speakers, investors, and exhibitors.
            </p>
          </motion.div>

          {/* Hotels & Stay Card (Previous Design) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative bg-white rounded-[26px] p-7 sm:p-9 border border-[#E7DEC8] shadow-[0_8px_30px_rgba(7,59,42,0.04)] hover:shadow-[0_16px_40px_rgba(7,59,42,0.08)] hover:border-[#C89B3C]/60 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <div className="w-12 h-12 rounded-2xl bg-[#073B2A]/5 border border-[#073B2A]/10 flex items-center justify-center text-[#073B2A]">
                  <Hotel className="w-6 h-6 stroke-[1.8]" />
                </div>
                <span className="text-[10px] sm:text-[10.5px] font-sans font-bold tracking-[0.2em] text-[#C89B3C] uppercase bg-[#C89B3C]/10 px-3 py-1 rounded-full border border-[#C89B3C]/20">
                  Stay & Accommodation
                </span>
              </div>

              <h2 className="font-editorial text-[28px] sm:text-[32px] font-semibold text-[#073B2A] mb-2">
                Hotels & Stay
              </h2>
              <p className="font-sans text-[14.5px] sm:text-[15.5px] text-[#17352B]/70 leading-relaxed mb-6">
                Curated list of partner guest houses, boutique eco-resorts, and hotels in Auroville and Puducherry:
              </p>

              {/* Previous Placeholder Box */}
              <div className="bg-[#F7F2E8]/70 rounded-2xl p-7 sm:p-8 border border-dashed border-[#C89B3C]/50 text-center flex flex-col items-center justify-center min-h-[175px]">
                <MapPin className="w-8 h-8 text-[#C89B3C] mb-3 animate-pulse" />
                <p className="font-editorial text-[20px] font-medium text-[#073B2A] mb-1.5">
                  Hotel Partners & Recommended Stays
                </p>
                <p className="font-sans text-[13.5px] text-[#17352B]/60 max-w-sm">
                  Recommended accommodations and special conclave partner rates will be published here soon.
                </p>
              </div>
            </div>

            <p className="mt-5 text-[12px] font-sans text-[#17352B]/50">
              * Need early bookings? Contact the help desk below for recommendations.
            </p>
          </motion.div>
        </div>

        {/* ─────────────────────────────────────────────────────────────
            2. EXECUTIVE CONTACT FORM SECTION (Cohesive 2-Column Design)
           ───────────────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-6xl mx-auto mb-20 sm:mb-28"
        >
          <div className="bg-white rounded-[28px] sm:rounded-[36px] shadow-[0_20px_60px_rgba(7,59,42,0.08)] border border-[#E7DEC8] overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Column: Conclave Secretariat & Direct Desk Details */}
              <div className="lg:col-span-5 bg-gradient-to-b from-[#062B1F] to-[#073B2A] text-white p-8 sm:p-10 lg:p-12 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-mono text-[#F5CB62] mb-6">
                    <Sparkles className="w-3.5 h-3.5 text-[#F5CB62]" />
                    <span>EMERGE AURO 2026 Secretariat</span>
                  </div>

                  <h3 className="font-editorial text-[32px] sm:text-[38px] font-normal tracking-tight text-white mb-4">
                    Conclave Helpdesk & Inquiries
                  </h3>

                  <p className="text-[14px] sm:text-[15px] text-white/75 leading-relaxed font-sans mb-8">
                    Have questions regarding delegate passes, investor pitch sessions, speaker slots, or venue logistics? Our team is dedicated to supporting you.
                  </p>

                  {/* Secretariat Contact Points */}
                  <div className="space-y-4">
                    <div className="flex items-start gap-3.5 bg-white/5 p-3.5 rounded-xl border border-white/10">
                      <MapPin className="w-5 h-5 text-[#F5CB62] shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[11px] font-mono uppercase tracking-wider text-white/50 block">
                          Venue
                        </span>
                        <span className="text-[13.5px] font-medium text-white/90">
                          Bharat Nivas, Auroville, Puducherry 605101
                        </span>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 bg-white/5 p-3.5 rounded-xl border border-white/10">
                      <Calendar className="w-5 h-5 text-[#F5CB62] shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[11px] font-mono uppercase tracking-wider text-white/50 block">
                          Dates
                        </span>
                        <span className="text-[13.5px] font-medium text-white/90">
                          December 5–6, 2026 (Saturday & Sunday)
                        </span>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 bg-white/5 p-3.5 rounded-xl border border-white/10">
                      <Phone className="w-5 h-5 text-[#F5CB62] shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[11px] font-mono uppercase tracking-wider text-white/50 block">
                          Travel & Stays Partner (Chale Holidays)
                        </span>
                        <a
                          href="tel:+917338824449"
                          className="text-[14px] font-mono font-bold text-white hover:text-[#F5CB62] transition-colors"
                        >
                          +91 73388 24449
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Trust & Response Commitment Badge */}
                <div className="pt-8 mt-8 border-t border-white/10 flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#F5CB62] shrink-0" />
                  <span className="text-[12px] font-sans text-white/70">
                    Official conclave inquiry desk. We respond to all inquiries within 24 business hours.
                  </span>
                </div>
              </div>

              {/* Right Column: Clean, Polished Contact Form */}
              <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 bg-white">
                <div className="mb-8">
                  <span className="text-[11px] font-sans font-bold tracking-[0.24em] text-[#C89B3C] uppercase block mb-1.5">
                    SEND AN INQUIRY
                  </span>
                  <h2 className="font-editorial text-[30px] sm:text-[36px] font-semibold text-[#073B2A] tracking-tight">
                    Direct Assistance Form
                  </h2>
                  <p className="font-sans text-[14px] sm:text-[15px] text-[#17352B]/70 mt-1">
                    Fill out the fields below and our team will get in touch with you promptly.
                  </p>
                </div>

                {isSubmitted ? (
                  <div className="text-center py-12 px-4 bg-[#F7F2E8]/60 rounded-2xl border border-[#E7DEC8]">
                    <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto mb-4 shadow-xs border border-emerald-100">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="font-editorial text-2xl font-semibold text-[#073B2A] mb-2">
                      Inquiry Received Successfully!
                    </h3>
                    <p className="text-[14px] font-sans text-[#17352B]/75 max-w-md mx-auto leading-relaxed mb-6">
                      Thank you for contacting the EMERGE AURO helpdesk. A conclave coordinator will review your inquiry and follow up shortly.
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-6 py-2.5 rounded-xl bg-[#073B2A] text-[#F7F2E8] font-sans text-[13px] font-medium hover:bg-[#062B1F] transition-colors shadow-xs"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-[12px] font-sans font-semibold text-[#073B2A] uppercase tracking-wider mb-1.5"
                      >
                        Full Name <span className="text-[#C89B3C]">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Dr. Ramesh Kumar"
                        className="w-full px-4 py-3 rounded-xl bg-[#F7F2E8]/60 border border-[#E7DEC8] focus:border-[#C89B3C] focus:bg-white text-[#17352B] placeholder:text-[#17352B]/40 focus:outline-none transition-all duration-200 text-[14.5px]"
                      />
                    </div>

                    {/* Contact Number & Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact"
                          className="block text-[12px] font-sans font-semibold text-[#073B2A] uppercase tracking-wider mb-1.5"
                        >
                          Phone / WhatsApp <span className="text-[#C89B3C]">*</span>
                        </label>
                        <input
                          type="tel"
                          id="contact"
                          name="contact"
                          required
                          value={formData.contact}
                          onChange={handleChange}
                          placeholder="+91 98765 43210"
                          className="w-full px-4 py-3 rounded-xl bg-[#F7F2E8]/60 border border-[#E7DEC8] focus:border-[#C89B3C] focus:bg-white text-[#17352B] placeholder:text-[#17352B]/40 focus:outline-none transition-all duration-200 text-[14.5px]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block text-[12px] font-sans font-semibold text-[#073B2A] uppercase tracking-wider mb-1.5"
                        >
                          Email Address <span className="text-[#C89B3C]">*</span>
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="ramesh@example.com"
                          className="w-full px-4 py-3 rounded-xl bg-[#F7F2E8]/60 border border-[#E7DEC8] focus:border-[#C89B3C] focus:bg-white text-[#17352B] placeholder:text-[#17352B]/40 focus:outline-none transition-all duration-200 text-[14.5px]"
                        />
                      </div>
                    </div>

                    {/* Category Selection */}
                    <div>
                      <label
                        htmlFor="category"
                        className="block text-[12px] font-sans font-semibold text-[#073B2A] uppercase tracking-wider mb-1.5"
                      >
                        Inquiry Category
                      </label>
                      <select
                        id="category"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-[#F7F2E8]/60 border border-[#E7DEC8] focus:border-[#C89B3C] focus:bg-white text-[#17352B] focus:outline-none transition-all duration-200 text-[14px]"
                      >
                        <option value="General Inquiry">General Conclave Inquiry</option>
                        <option value="Delegate Registration">Delegate Passes & Booking</option>
                        <option value="Travel & Stay">Travel, Pickups & Hotel Stays</option>
                        <option value="Startup Showcase">Startup Showcase & Stall Booking</option>
                        <option value="Speaker & Session">Speaker & Session Information</option>
                        <option value="Sponsorship">Sponsorship & Institutional Partnerships</option>
                      </select>
                    </div>

                    {/* Query Message */}
                    <div>
                      <label
                        htmlFor="query"
                        className="block text-[12px] font-sans font-semibold text-[#073B2A] uppercase tracking-wider mb-1.5"
                      >
                        Your Query / Details <span className="text-[#C89B3C]">*</span>
                      </label>
                      <textarea
                        id="query"
                        name="query"
                        rows={4}
                        required
                        value={formData.query}
                        onChange={handleChange}
                        placeholder="Please share your questions, accommodation dates, or specific requirements..."
                        className="w-full px-4 py-3 rounded-xl bg-[#F7F2E8]/60 border border-[#E7DEC8] focus:border-[#C89B3C] focus:bg-white text-[#17352B] placeholder:text-[#17352B]/40 focus:outline-none transition-all duration-200 text-[14.5px] resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-3.5 px-6 rounded-xl bg-[#073B2A] text-[#F7F2E8] font-sans font-semibold text-[14.5px] hover:bg-[#062B1F] active:scale-[0.99] transition-all duration-200 flex items-center justify-center gap-2.5 shadow-sm disabled:opacity-70 disabled:cursor-not-allowed group cursor-pointer"
                      >
                        {isSubmitting ? (
                          <span>Submitting inquiry...</span>
                        ) : (
                          <>
                            <span>Submit Inquiry</span>
                            <Send className="w-4 h-4 text-[#C89B3C] group-hover:translate-x-1 transition-transform" />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {/* ─────────────────────────────────────────────────────────────
            3. BELOW CONTACT FORM: PROFESSIONAL FAQ SECTION
           ───────────────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl mx-auto mb-16 sm:mb-24"
        >
          <div className="text-center mb-10">
            <span className="text-[11px] font-sans font-bold tracking-[0.24em] text-[#C89B3C] uppercase block mb-2">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h2 className="font-editorial text-[34px] sm:text-[44px] font-semibold text-[#073B2A] tracking-tight">
              Essential Travel & Conclave FAQs
            </h2>
            <p className="font-sans text-[14px] sm:text-[15.5px] text-[#17352B]/70 max-w-xl mx-auto mt-2">
              Quick answers to common questions about reaching Auroville, travel assistance, and event logistics.
            </p>
          </div>

          <div className="space-y-3.5">
            {faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className="rounded-2xl bg-white border border-[#E7DEC8] overflow-hidden transition-colors shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer select-none"
                    aria-expanded={isOpen}
                  >
                    <span className="font-serif text-[16px] sm:text-[18px] font-medium text-[#073B2A] leading-snug">
                      {faq.question}
                    </span>
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                        isOpen
                          ? "bg-[#073B2A] text-white rotate-180"
                          : "bg-[#F7F2E8] text-[#073B2A]"
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-[14px] sm:text-[14.5px] text-[#17352B]/75 leading-relaxed font-sans border-t border-[#E7DEC8]/60 mt-1">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* ─────────────────────────────────────────────────────────────
            4. VENUE LOCATION & FAST COMMUTE STRIP
           ───────────────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl mx-auto p-6 sm:p-8 rounded-[24px] bg-[#073B2A] text-white shadow-md border border-[#073B2A]/20"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full text-xs font-mono text-[#F5CB62]">
                <MapPin className="w-3.5 h-3.5 text-[#F5CB62]" />
                <span>Bharat Nivas, Auroville</span>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl text-white font-normal">
                How to Reach Bharat Nivas
              </h3>
              <p className="text-xs sm:text-sm text-white/70 max-w-xl">
                Located ~12 km from Puducherry town and ~145 km from Chennai Airport via the scenic East Coast Road (ECR). Designated travel partner Chale Holidays (+91 73388 24449) is available for hassle-free direct cabs.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="https://maps.google.com/?q=Bharat+Nivas+Auroville"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C89B3C] hover:bg-[#d8a845] text-[#062B1F] text-xs sm:text-sm font-bold shadow-sm transition-colors"
              >
                <span>View on Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href="tel:+917338824449"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/20 text-xs sm:text-sm font-semibold transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#F5CB62]" />
                <span>Call Chale Holidays</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
