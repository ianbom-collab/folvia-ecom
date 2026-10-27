"use client";

import { useState } from "react";
import { MapPin, Mail, Phone, Clock, ChevronDown, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { motion, AnimatePresence } from "motion/react";
import { EASING_EDITORIAL } from "@/lib/animations/variants";

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    topic: "general",
    orderNumber: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const FAQS = [
    {
      q: "How fast is domestic Indonesia shipping delivered?",
      a: "Orders placed before 14:00 WIB are dispatched on the same business day from our Surabaya logistics hub. Major metro destinations (Surabaya, Jakarta, Bandung, Semarang, Bali) arrive in 1–2 business days. Outer regions typically arrive in 3–5 business days via JNE or SiCepat Express.",
    },
    {
      q: "Are FOLVIA bottles safe for carbonated or acidic beverages?",
      a: "Yes. Both our Eastman Tritan™ models and 304 Stainless Steel Series flasks are tested and certified inert to carbonic acid, lemon water, and fruit infusions. They leave zero metallic aftertaste and do not degrade under regular liquid contact.",
    },
    {
      q: "Can I place FOLVIA vessels in the dishwasher?",
      a: "Our Tritan planar bottles (A5, A6, A7) are dishwasher safe on the top rack up to 80°C. For our vacuum-insulated Steel Series flasks, we recommend hand washing with warm soapy water to preserve the internal thermal vacuum seal and exterior powder coat finish.",
    },
    {
      q: "How does the FOLVIA 2-Year Studio Warranty work?",
      a: "All vessels and accessories purchased from FOLVIA carry a comprehensive 2-year warranty covering manufacturing flaws, cap seal degradation, and vacuum insulation failure. Send our care team photographs and your order reference to initiate a prompt replacement.",
    },
    {
      q: "Do you offer corporate gifting and custom laser engraving?",
      a: "Yes. For corporate partners, architectural firms, and executive events, we offer custom laser etching of corporate insignia directly at our Surabaya workshop for orders of 25 units or more.",
    },
  ];

  return (
    <div className="bg-white min-h-screen py-12 sm:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <Reveal direction="up" duration={0.5} threshold={0.1} className="max-w-2xl mx-auto text-center mb-16">
          <span className="text-[11px] uppercase tracking-[0.25em] text-neutral-400 font-semibold block mb-2">
            Client Assistance
          </span>
          <h1 className="text-3xl sm:text-5xl font-light uppercase tracking-tight text-neutral-900 mb-4">
            Get in Touch
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 font-light leading-relaxed">
            Whether you have inquiries regarding planar sizing, corporate customization, or order logistics, our Surabaya team is here to assist.
          </p>
        </Reveal>

        {/* 2-Column: Form + Studio Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 mb-20 pb-16 border-b border-neutral-200">
          {/* Left Column: Form */}
          <Reveal direction="left" duration={0.6} threshold={0.1} className="lg:col-span-7">
            {formSubmitted ? (
              <div className="p-8 sm:p-12 bg-neutral-50 border border-neutral-200 text-center">
                <CheckCircle2 className="w-12 h-12 text-emerald-700 mx-auto mb-4" />
                <h3 className="text-xl font-light uppercase tracking-tight text-neutral-900 mb-2">
                  Message Dispatched
                </h3>
                <p className="text-xs text-neutral-600 font-light leading-relaxed mb-6 max-w-md mx-auto">
                  Thank you for reaching out to Studio FOLVIA. A member of our concierge team will respond within 24 business hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFormSubmitted(false);
                    setFormData({ name: "", email: "", topic: "general", orderNumber: "", message: "" });
                  }}
                  className="px-6 py-2.5 bg-neutral-900 text-white text-xs font-medium uppercase tracking-wider hover:bg-neutral-800 transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-xs uppercase tracking-wider text-neutral-600 font-medium mb-1.5">
                      Your Name *
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Jane Doe"
                      className="w-full px-3.5 py-2.5 border border-neutral-300 text-xs text-neutral-900 focus:outline-none focus:border-neutral-900"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs uppercase tracking-wider text-neutral-600 font-medium mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@domain.id"
                      className="w-full px-3.5 py-2.5 border border-neutral-300 text-xs text-neutral-900 focus:outline-none focus:border-neutral-900"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="topic" className="block text-xs uppercase tracking-wider text-neutral-600 font-medium mb-1.5">
                      Inquiry Category
                    </label>
                    <select
                      id="topic"
                      value={formData.topic}
                      onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                      className="w-full px-3.5 py-2.5 border border-neutral-300 text-xs text-neutral-900 bg-white focus:outline-none focus:border-neutral-900 cursor-pointer"
                    >
                      <option value="general">General Inquiries</option>
                      <option value="orders">Order Tracking &amp; Delivery</option>
                      <option value="corporate">Corporate &amp; Architectural Gifting</option>
                      <option value="warranty">Warranty &amp; Replacement Seals</option>
                      <option value="press">Press &amp; Design Collaborations</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="orderNumber" className="block text-xs uppercase tracking-wider text-neutral-600 font-medium mb-1.5">
                      Order Reference (Optional)
                    </label>
                    <input
                      id="orderNumber"
                      type="text"
                      value={formData.orderNumber}
                      onChange={(e) => setFormData({ ...formData, orderNumber: e.target.value })}
                      placeholder="e.g. FLV-829104"
                      className="w-full px-3.5 py-2.5 border border-neutral-300 text-xs text-neutral-900 focus:outline-none focus:border-neutral-900"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs uppercase tracking-wider text-neutral-600 font-medium mb-1.5">
                    Your Message *
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Provide details about your query..."
                    className="w-full px-3.5 py-2.5 border border-neutral-300 text-xs text-neutral-900 focus:outline-none focus:border-neutral-900"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3 bg-neutral-900 text-white text-xs font-medium uppercase tracking-wider hover:bg-neutral-800 transition-colors"
                >
                  Submit Inquiry
                </button>
              </form>
            )}
          </Reveal>

          {/* Right Column: Studio Info */}
          <Reveal direction="right" duration={0.6} threshold={0.1} className="lg:col-span-5 bg-neutral-50 border border-neutral-200 p-8 space-y-8">
            <div>
              <span className="text-[11px] uppercase tracking-widest text-neutral-400 font-semibold block mb-2">
                Location
              </span>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-900 mb-3">
                FOLVIA Studio Surabaya
              </h3>
              <div className="space-y-3 text-xs text-neutral-600 font-light">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-neutral-900 shrink-0 mt-0.5" />
                  <span>
                    Jl. Dharmahusada Indah Timur No. 42<br />
                    Mulyorejo, Surabaya, Jawa Timur 60115<br />
                    Indonesia
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-neutral-900 shrink-0" />
                  <span>care@folvia.id / studio@folvia.id</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-neutral-900 shrink-0" />
                  <span>+62 31 598 4210</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-neutral-900 shrink-0" />
                  <span>Monday – Friday: 09:00 – 17:00 WIB</span>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-neutral-200">
              <span className="text-[11px] uppercase tracking-widest text-neutral-400 font-semibold block mb-2">
                Corporate Engraving
              </span>
              <p className="text-xs text-neutral-600 font-light leading-relaxed">
                Looking for branded vessels for team onboarding or VIP gift boxes? Contact our corporate team directly at <strong className="text-neutral-900 font-medium">corporate@folvia.id</strong> with quantity and delivery timeframe.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Frequently Asked Questions */}
        <div className="max-w-3xl mx-auto">
          <Reveal direction="up" duration={0.5} threshold={0.1} className="text-center mb-10">
            <span className="text-[11px] uppercase tracking-[0.25em] text-neutral-400 font-semibold block mb-2">
              Common Questions
            </span>
            <h2 className="text-2xl font-light uppercase tracking-tight text-neutral-900">
              Frequently Asked Questions
            </h2>
          </Reveal>

          <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
            {FAQS.map((faq, idx) => (
              <div key={idx} className="py-4">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between text-left text-xs sm:text-sm font-medium text-neutral-900 uppercase tracking-wide gap-4"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-neutral-500 shrink-0 transition-transform duration-200 ${
                      openFaq === idx ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {openFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: EASING_EDITORIAL }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 text-xs text-neutral-600 font-light leading-relaxed">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
