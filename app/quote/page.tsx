"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { CONFIG } from "@/lib/config";

const COUNTRIES = ["Nigeria", "Ghana", "Kenya", "Tanzania", "Other"];
const VEHICLE_TYPES = ["SUV", "Sedan", "Truck", "Van", "Other"];
const BUDGET_RANGES = ["Under $10k", "$10k-$20k", "$20k-$30k", "$30k+"];

const WHY_REQUEST = [
  {
    icon: "🎯",
    title: "Tailored to You",
    desc: "Tell us exactly what you need and we source it from the factory at the best price.",
  },
  {
    icon: "⚡",
    title: "Fast Response",
    desc: "We reply within 24 hours with a complete, itemized quote — no back-and-forth.",
  },
  {
    icon: "💵",
    title: "No Hidden Fees",
    desc: "Every cost is itemized: car price, shipping, docs, and fees. What you see is what you pay.",
  },
];

const QUOTE_INCLUDES = [
  "Vehicle price (factory-direct)",
  "Container shipping to your port",
  "All export documentation",
  "Inspection & loading fees",
  "Tracking number for real-time updates",
];

export default function QuotePage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    country: "",
    vehicleType: "",
    budget: "",
    requirements: "",
    port: "",
  });

  const buildWhatsAppMessage = () => {
    const lines = [
      "*New Quote Request — MustDone Auto*",
      "",
      `*Name:* ${form.name || "—"}`,
      `*WhatsApp/Phone:* ${form.phone || "—"}`,
      `*Email:* ${form.email || "—"}`,
      `*Country:* ${form.country || "—"}`,
      `*Vehicle Type:* ${form.vehicleType || "—"}`,
      `*Budget Range:* ${form.budget || "—"}`,
      `*Preferred Delivery Port:* ${form.port || "—"}`,
      `*Specific Requirements:* ${form.requirements || "—"}`,
    ];
    return encodeURIComponent(lines.join("\n"));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const message = buildWhatsAppMessage();
    const url = `https://wa.me/${CONFIG.whatsappRaw}?text=${message}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const inputClass =
    "w-full bg-bg border border-border rounded-lg px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-accent transition-colors";

  return (
    <>
      {/* ============================================ */}
      {/* HERO */}
      {/* ============================================ */}
      <section className="hero-gradient">
        <div className="container-max px-4 py-16 md:py-20 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/15 text-accent-light text-sm font-semibold mb-6">
            📝 Free Quote
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">
            Get a <span className="text-gradient">Free Quote</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Tell us what you&apos;re looking for and we&apos;ll send you a
            complete, itemized quote within 24 hours. No commitment, no hidden
            fees.
          </p>
        </div>
      </section>

      {/* ============================================ */}
      {/* FORM + SIDEBAR */}
      {/* ============================================ */}
      <section className="section-pad bg-bg">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* FORM */}
            <div className="lg:col-span-2">
              <div className="bg-card rounded-2xl border border-border p-6 md:p-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">
                  Quote Request Form
                </h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Name */}
                    <div>
                      <label className="block text-sm font-semibold text-slate-600 mb-2">
                        Name <span className="text-accent">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        placeholder="Your full name"
                        className={inputClass}
                      />
                    </div>

                    {/* WhatsApp / Phone */}
                    <div>
                      <label className="block text-sm font-semibold text-slate-600 mb-2">
                        WhatsApp / Phone <span className="text-accent">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        placeholder="+234 801 234 5678"
                        className={inputClass}
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-semibold text-slate-600 mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        placeholder="you@example.com"
                        className={inputClass}
                      />
                    </div>

                    {/* Country */}
                    <div>
                      <label className="block text-sm font-semibold text-slate-600 mb-2">
                        Country <span className="text-accent">*</span>
                      </label>
                      <select
                        required
                        value={form.country}
                        onChange={(e) =>
                          setForm({ ...form, country: e.target.value })
                        }
                        className={inputClass}
                      >
                        <option value="">Select your country</option>
                        {COUNTRIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Vehicle Type */}
                    <div>
                      <label className="block text-sm font-semibold text-slate-600 mb-2">
                        Vehicle Type <span className="text-accent">*</span>
                      </label>
                      <select
                        required
                        value={form.vehicleType}
                        onChange={(e) =>
                          setForm({ ...form, vehicleType: e.target.value })
                        }
                        className={inputClass}
                      >
                        <option value="">Select vehicle type</option>
                        {VEHICLE_TYPES.map((v) => (
                          <option key={v} value={v}>
                            {v}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Budget Range */}
                    <div>
                      <label className="block text-sm font-semibold text-slate-600 mb-2">
                        Budget Range <span className="text-accent">*</span>
                      </label>
                      <select
                        required
                        value={form.budget}
                        onChange={(e) =>
                          setForm({ ...form, budget: e.target.value })
                        }
                        className={inputClass}
                      >
                        <option value="">Select budget range</option>
                        {BUDGET_RANGES.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Preferred delivery port */}
                    <div className="md:col-span-2">
                      <label className="block text-sm font-semibold text-slate-600 mb-2">
                        Preferred Delivery Port
                      </label>
                      <input
                        type="text"
                        value={form.port}
                        onChange={(e) =>
                          setForm({ ...form, port: e.target.value })
                        }
                        placeholder="e.g. Lagos, Tema, Mombasa, Dar es Salaam"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {/* Specific requirements */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-600 mb-2">
                      Specific Requirements
                    </label>
                    <textarea
                      rows={5}
                      value={form.requirements}
                      onChange={(e) =>
                        setForm({ ...form, requirements: e.target.value })
                      }
                      placeholder="Tell us the make, model, year, color, or any specific features you want. The more detail, the better the quote."
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  {/* Submit */}
                  <div>
                    <button
                      type="submit"
                      className="w-full text-white btn-accent px-6 py-4 rounded-xl text-white font-bold text-lg flex items-center justify-center gap-2"
                    >
                      💬 Send Quote Request
                    </button>
                    <p className="text-xs text-slate-400 text-center mt-3">
                      Opens WhatsApp with your details pre-filled — just hit
                      send.
                    </p>
                  </div>
                </form>

                {/* Alternative note */}
                <div className="mt-6 pt-6 border-t border-border text-center">
                  <p className="text-sm text-slate-500 mb-3">
                    You can also message us directly on WhatsApp
                  </p>
                  <a
                    href={`https://wa.me/${CONFIG.whatsappRaw}?text=Hi%20MustDone%20Auto,%20I'd%20like%20a%20quote`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-green-400 hover:text-green-300 font-semibold"
                  >
                    💬 {CONFIG.whatsapp}
                  </a>
                </div>
              </div>
            </div>

            {/* SIDEBAR */}
            <div className="lg:col-span-1 space-y-6">
              {/* Why request a quote */}
              <div className="bg-card rounded-2xl border border-border p-6">
                <h3 className="text-lg font-bold text-slate-900 mb-4">
                  Why Request a Quote?
                </h3>
                <div className="space-y-4">
                  {WHY_REQUEST.map((item) => (
                    <div key={item.title} className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-xl flex-shrink-0">
                        {item.icon}
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-900 text-sm">
                          {item.title}
                        </h4>
                        <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Response time */}
              <div className="bg-gradient-to-br from-accent-dark/20 to-card rounded-2xl border border-accent/30 p-6 text-center">
                <div className="text-4xl mb-2">⚡</div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">
                  Response Time
                </h3>
                <p className="text-3xl font-black text-accent-light">24 hrs</p>
                <p className="text-sm text-slate-500 mt-2">
                  We reply to every quote request within 24 hours, often much
                  faster.
                </p>
              </div>

              {/* What's included */}
              <div className="bg-card rounded-2xl border border-border p-6">
                <h3 className="text-lg font-bold text-slate-900 mb-4">
                  What&apos;s Included in the Quote?
                </h3>
                <ul className="space-y-3">
                  {QUOTE_INCLUDES.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm text-slate-600"
                    >
                      <span className="text-accent-light mt-0.5 flex-shrink-0">
                        ✓
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Other contact */}
              <div className="bg-card rounded-2xl border border-border p-6">
                <h3 className="text-lg font-bold text-slate-900 mb-4">
                  Other Ways to Reach Us
                </h3>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start gap-2 text-slate-500">
                    <span className="text-green-600 flex-shrink-0">
                      WeChat:
                    </span>
                    <span className="text-slate-900">{CONFIG.wechat}</span>
                  </li>
                  <li className="flex items-start gap-2 text-slate-500">
                    <span className="text-accent flex-shrink-0">Email:</span>
                    <span className="text-slate-900">{CONFIG.email}</span>
                  </li>
                  <li className="flex items-start gap-2 text-slate-500">
                    <span className="text-gold flex-shrink-0">Ghana:</span>
                    <span className="text-slate-900">
                      {CONFIG.ghanaOffice.phone}
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom nav link */}
          <div className="text-center mt-10">
            <Link
              href="/process"
              className="text-accent-light hover:text-accent font-semibold text-sm"
            >
              ← See how the order process works
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
