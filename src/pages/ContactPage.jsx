import React, { useState } from "react";
import {
  Phone,
  MessageCircle,
  ChevronDown,
  MapPin,
  Clock,
  Sparkles,
  Copy,
  Check,
} from "lucide-react";
import { CONTACTS, FAQS, SCHOOL_INFO } from "../data/schoolData";
import DemoBookingCard from "../components/DemoBookingCard";
import Reveal from "../components/Reveal";
import SeoHead from "../components/SeoHead";
import { getBreadcrumbJsonLd, getFaqJsonLd } from "../data/seoData";

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState(0);
  const [copiedCountry, setCopiedCountry] = useState(null);

  const handleCopy = (country, number) => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(number);
      setCopiedCountry(country);
      setTimeout(() => setCopiedCountry(null), 1800);
    }
  };

  return (
    <div>
      <SeoHead
        path="/contact"
        jsonLd={[
          getFaqJsonLd(FAQS),
          getBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Book Free Demo & Contact", path: "/contact" },
          ]),
        ]}
      />
      {/* HEADER */}
      <section className="bg-royal-seigaiha bg-royal-glow text-white py-14 lg:py-16 border-b-2 border-[#D4AF37]/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#C41E24] border border-[#D4AF37]/40 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#FFD100]" />{" "}
            {SCHOOL_INFO.demoOffer}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mt-4">
            {SCHOOL_INFO.subTagline}
          </h1>
          <p className="font-serif-jp text-lg text-[#FFD100] font-semibold mt-2">
            {SCHOOL_INFO.subTaglineJp}
          </p>
          <p className="text-sm sm:text-base text-[#F3EBD8]/85 mt-3">
            Reach out to our Malaysia or India desk to reserve your 1 FREE Demo
            Class, check upcoming batch timings, or ask about affordable fees.
          </p>
        </div>
      </section>

      {/* CONTACT DESKS + BOOKING FORM */}
      <section className="py-16 bg-silk-seigaiha text-[#0B1D3A] border-b border-[#D4AF37]/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Left Regional Cards */}
              <div className="lg:col-span-5 space-y-5">
                {[CONTACTS.malaysia, CONTACTS.india].map((c) => (
                  <div
                    key={c.country}
                    className="rounded-2xl bg-[#FAF4E8] border border-[#D4AF37]/45 p-6 shadow-md space-y-4 hover:shadow-lg transition-shadow"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <MapPin className="w-5 h-5 text-[#C41E24]" />
                        <h2 className="text-xl font-extrabold text-[#0B1D3A]">
                          {c.country} Contact
                        </h2>
                      </div>
                      <span className="text-xs font-bold text-[#0B1D3A]/75 bg-[#EFE5D0] px-2.5 py-1 rounded-full border border-[#D4AF37]/40">
                        {c.timezoneHint}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <p className="text-2xl font-extrabold text-[#0B1D3A] tracking-tight">
                        {c.display}
                      </p>
                      <button
                        type="button"
                        onClick={() => handleCopy(c.country, c.display)}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#EFE5D0] hover:bg-[#0B1D3A]/10 border border-[#D4AF37]/40 px-2.5 py-1.5 text-[11px] font-bold text-[#0B1D3A] transition-colors cursor-pointer"
                      >
                        {copiedCountry === c.country ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-700" />{" "}
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" /> Copy
                          </>
                        )}
                      </button>
                    </div>

                    <div className={`grid gap-3 ${c.allowCall ? "grid-cols-2" : "grid-cols-1"}`}>
                      {c.allowCall && (
                        <a
                          href={`tel:${c.tel}`}
                          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B1D3A] hover:bg-[#071327] text-white px-4 py-2.5 text-xs font-bold transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5 text-[#FFD100]" /> Call
                          Now
                        </a>
                      )}
                      <a
                        href={`https://wa.me/${c.whatsapp}?text=${encodeURIComponent(
                          "Hello Hari Sensei! I would like to inquire about the JLPT N5 Japanese Spoken Course & 1 FREE Demo Class."
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 text-xs font-bold transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                      </a>
                    </div>
                  </div>
                ))}

                <div className="rounded-2xl bg-[#0B1D3A] border border-[#D4AF37]/35 text-white p-6 space-y-3 shadow-lg">
                  <div className="flex items-center gap-2 text-[#FFD100] text-xs font-extrabold uppercase tracking-wider">
                    <Clock className="w-4 h-4" /> Batch Summary
                  </div>
                  <ul className="space-y-1.5 text-sm text-[#F3EBD8]/90">
                    <li>• Course: Japanese Spoken Course (JLPT N5 to N3)</li>
                    <li>• Duration: 4 Months (2 Days Per Week)</li>
                    <li>• Mode: Online &amp; Offline (Medavakkam, Guindy &amp; Pallikaranai, Chennai)</li>
                    <li>• Trial: 1 FREE Demo Class before enrollment</li>
                  </ul>
                </div>
              </div>

              {/* Right Interactive Form */}
              <div className="lg:col-span-7">
                <DemoBookingCard />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-16 bg-[#071329]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-10">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#FFD100]">
                Common Questions
              </span>
              <h2 className="text-3xl font-extrabold text-[#FAF4E8] mt-2">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="rounded-2xl border border-[#D4AF37]/30 bg-[#0F254A] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left font-bold text-white hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      <span className="text-sm sm:text-base">{faq.q}</span>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 text-[#FFD100] transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-sm text-[#F3EBD8]/85 leading-relaxed border-t border-[#D4AF37]/20 pt-3 bg-[#08152E]">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
