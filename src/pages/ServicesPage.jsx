import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Server,
  HardDrive,
  Globe2,
  GraduationCap,
  Handshake,
  CheckCircle2,
  ArrowRight,
  Target,
  Compass,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import {
  BUSINESS_SERVICES_OVERVIEW,
  SERVICE_PILLARS,
  CONTACTS,
} from "../data/schoolData";
import Reveal from "../components/Reveal";
import SeoHead from "../components/SeoHead";
import { getBreadcrumbJsonLd } from "../data/seoData";

const PILLAR_ICONS = [Server, HardDrive, Globe2, GraduationCap, Handshake];

export default function ServicesPage() {
  const [activeFilter, setActiveFilter] = useState("all");

  const visiblePillars =
    activeFilter === "all"
      ? SERVICE_PILLARS
      : SERVICE_PILLARS.filter((p) => p.id === activeFilter);

  return (
    <div>
      <SeoHead
        path="/services"
        jsonLd={[
          getBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "IT & Bilingual Services", path: "/services" },
          ]),
        ]}
      />
      {/* ROYAL HERO & ABOUT OUR BUSINESS */}
      <section className="bg-royal-seigaiha bg-royal-glow text-white py-14 lg:py-20 border-b-2 border-[#D4AF37]/40 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/45 px-4 py-1.5 text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-[#FFD100]">
                <Sparkles className="w-3.5 h-3.5" /> ChikaraTech · Enterprise &amp;
                Training Division
              </span>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1]">
                IT Infrastructure, Data Center &amp;{" "}
                <span className="bg-gradient-to-r from-[#FFD100] via-[#F3D27A] to-[#D4AF37] bg-clip-text text-transparent">
                  Japanese Bilingual Services
                </span>
              </h1>

              <p className="text-xs sm:text-sm font-bold tracking-wide text-[#FFD100]/95 bg-[#0F254A]/90 border border-[#D4AF37]/30 rounded-xl px-4 py-2.5 inline-block">
                {BUSINESS_SERVICES_OVERVIEW.tagline}
              </p>

              <div className="space-y-3 text-sm sm:text-base text-[#F3EBD8]/85 leading-relaxed">
                {BUSINESS_SERVICES_OVERVIEW.aboutParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#FFD100] hover:brightness-105 text-[#061024] px-6 py-3.5 text-sm font-extrabold shadow-lg transition-all"
                >
                  Request Consultation / Partnership{" "}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={`https://wa.me/${CONTACTS.india.whatsapp}?text=${encodeURIComponent(
                    "Hello Hari! I would like to discuss IT Infrastructure / Data Center / Japanese Bilingual Services or Corporate Training."
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0F254A] hover:bg-[#17366B] text-[#FAF4E8] border border-[#D4AF37]/40 px-5 py-3.5 text-sm font-bold transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />{" "}
                  WhatsApp Inquiry
                </a>
              </div>
            </div>

            {/* Right Experience Metrics Grid */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-3xl bg-[#071329]/95 border border-[#D4AF37]/40 p-6 sm:p-7 shadow-2xl space-y-5">
                <div className="flex items-center justify-between border-b border-[#D4AF37]/25 pb-4">
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-widest text-[#FFD100]">
                      About Our Business
                    </p>
                    <h2 className="text-xl font-extrabold text-white mt-0.5">
                      India – Japan Tech &amp; Talent Bridge
                    </h2>
                  </div>
                  <span className="font-serif-jp text-lg font-bold text-[#FFD100] bg-[#0F254A] border border-[#D4AF37]/35 px-3 py-1.5 rounded-xl">
                    日印架橋
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3.5">
                  {BUSINESS_SERVICES_OVERVIEW.stats.map((st) => (
                    <div
                      key={st.label}
                      className="rounded-2xl bg-[#0F254A] border border-[#D4AF37]/30 p-4"
                    >
                      <p className="text-xl sm:text-2xl font-extrabold text-[#FFD100]">
                        {st.value}
                      </p>
                      <p className="text-xs font-semibold text-[#F3EBD8]/80 mt-1">
                        {st.label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl bg-[#0B1D3A] border border-[#D4AF37]/25 p-4 text-xs text-[#F3EBD8]/85 leading-relaxed">
                  Serving enterprise IT teams, data center operations, Japanese
                  corporates, colleges, and aspiring bilingual professionals
                  across <strong>India, Malaysia &amp; Japan</strong>.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5 SERVICE PILLARS (SILK PARCHMENT BAND) */}
      <section className="py-16 lg:py-20 bg-silk-seigaiha text-[#0B1D3A] border-b border-[#D4AF37]/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div>
                <span className="inline-block rounded-lg bg-[#C41E24] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white">
                  Integrated Capabilities
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1D3A] mt-3">
                  5 Core Service &amp; Training Pillars
                </h2>
                <p className="text-[#0B1D3A]/80 mt-2 max-w-2xl">
                  Filter by practice area or browse all five divisions supporting
                  enterprise technology, Japanese client operations, and career
                  development.
                </p>
              </div>
            </div>

            {/* Interactive Filter Pills */}
            <div className="flex flex-wrap gap-2 mb-10">
              <button
                type="button"
                onClick={() => setActiveFilter("all")}
                className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-extrabold border transition-all cursor-pointer ${
                  activeFilter === "all"
                    ? "bg-[#0B1D3A] text-[#FFD100] border-[#0B1D3A] shadow-md"
                    : "bg-[#FAF4E8] text-[#0B1D3A] border-[#D4AF37]/45 hover:border-[#0B1D3A]"
                }`}
              >
                All 5 Services
              </button>
              {SERVICE_PILLARS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActiveFilter(p.id)}
                  className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                    activeFilter === p.id
                      ? "bg-[#0B1D3A] text-[#FFD100] border-[#0B1D3A] shadow-md"
                      : "bg-[#FAF4E8] text-[#0B1D3A]/85 border-[#D4AF37]/45 hover:border-[#C41E24]/60"
                  }`}
                >
                  <span className="text-[#C41E24] mr-1.5 font-extrabold">
                    {p.num}
                  </span>
                  {p.title.split(" & ")[0]}
                </button>
              ))}
            </div>
          </Reveal>

          {/* Service Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {visiblePillars.map((pillar, idx) => {
              const pillarIdx = SERVICE_PILLARS.findIndex(
                (p) => p.id === pillar.id
              );
              const Icon = PILLAR_ICONS[pillarIdx % PILLAR_ICONS.length];
              const isFullSpan =
                activeFilter === "all" &&
                visiblePillars.length % 2 === 1 &&
                idx === visiblePillars.length - 1;

              return (
                <Reveal
                  key={pillar.id}
                  delay={idx * 50}
                  className={isFullSpan ? "lg:col-span-2" : ""}
                >
                  <div className="h-full rounded-3xl bg-[#FAF4E8] border-2 border-[#D4AF37]/45 p-6 sm:p-8 shadow-md hover:shadow-xl transition-all flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#D4AF37]/30">
                        <div className="flex items-start gap-4">
                          <div className="p-3 rounded-2xl bg-[#0B1D3A] text-[#FFD100] shrink-0 shadow-sm">
                            <Icon className="w-6 h-6" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-extrabold uppercase tracking-widest text-[#C41E24]">
                                Pillar {pillar.num}
                              </span>
                              <span className="font-serif-jp text-xs font-bold text-[#0B1D3A]/65">
                                · {pillar.jp}
                              </span>
                            </div>
                            <h3 className="text-xl sm:text-2xl font-extrabold text-[#0B1D3A] mt-1">
                              {pillar.title}
                            </h3>
                          </div>
                        </div>
                      </div>

                      <p className="text-sm sm:text-base text-[#0B1D3A]/85 mt-4 leading-relaxed">
                        {pillar.description}
                      </p>

                      <div className="mt-5">
                        <p className="text-xs font-extrabold uppercase tracking-widest text-[#C41E24] mb-3">
                          {pillar.listLabel}
                        </p>
                        <ul
                          className={`grid grid-cols-1 ${
                            isFullSpan
                              ? "md:grid-cols-2 lg:grid-cols-4"
                              : "sm:grid-cols-2"
                          } gap-2.5`}
                        >
                          {pillar.items.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 rounded-xl bg-[#EFE5D0]/75 border border-[#D4AF37]/30 px-3 py-2.5 text-xs sm:text-sm font-semibold text-[#0B1D3A]"
                            >
                              <CheckCircle2 className="w-4 h-4 text-[#C41E24] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* OUR MISSION & OUR VISION (ROYAL INDIGO) */}
      <section className="py-16 lg:py-20 bg-[#071329] border-b border-[#D4AF37]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#FFD100]">
                Purpose &amp; Direction
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#FAF4E8] mt-2">
                Our Mission &amp; Vision
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-3xl bg-gradient-to-br from-[#0F254A] to-[#0B1D3A] border-2 border-[#D4AF37]/40 p-7 sm:p-9 shadow-2xl space-y-4">
                <div className="inline-flex items-center gap-2.5 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 px-3.5 py-2 text-[#FFD100]">
                  <Target className="w-5 h-5" />
                  <span className="text-xs font-extrabold uppercase tracking-widest">
                    Our Mission
                  </span>
                </div>
                <p className="text-lg sm:text-xl font-bold text-white leading-relaxed">
                  {BUSINESS_SERVICES_OVERVIEW.mission}
                </p>
              </div>

              <div className="rounded-3xl bg-gradient-to-br from-[#0F254A] to-[#0B1D3A] border-2 border-[#D4AF37]/40 p-7 sm:p-9 shadow-2xl space-y-4">
                <div className="inline-flex items-center gap-2.5 rounded-xl bg-[#C41E24]/25 border border-[#D4AF37]/40 px-3.5 py-2 text-[#FFD100]">
                  <Compass className="w-5 h-5" />
                  <span className="text-xs font-extrabold uppercase tracking-widest">
                    Our Vision
                  </span>
                </div>
                <p className="text-lg sm:text-xl font-bold text-white leading-relaxed">
                  {BUSINESS_SERVICES_OVERVIEW.vision}
                </p>
              </div>
            </div>
          </Reveal>

          {/* B2B / INSTITUTIONAL CTA */}
          <Reveal>
            <div className="rounded-3xl bg-gradient-to-r from-[#0F254A] to-[#163468] border border-[#D4AF37]/45 p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-2xl">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-extrabold uppercase tracking-widest text-[#FFD100]">
                  Enterprise · Colleges · Training Institutes
                </p>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Partner with Us for IT, Bilingual Support or Workshops
                </h3>
                <p className="text-sm text-[#F3EBD8]/85">
                  Connect directly with Harishankar for IT Enable Services,
                  Cloud Services, Data Center operations, or corporate &amp;
                  college training programs.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#FFD100] hover:brightness-105 text-[#061024] px-6 py-3.5 text-sm font-extrabold shadow-lg transition-all"
                >
                  Contact Our Team <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
