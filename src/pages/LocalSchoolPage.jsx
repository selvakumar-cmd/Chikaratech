import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  CheckCircle2,
  Calendar,
  Clock,
  Monitor,
  Sparkles,
  ArrowRight,
  ChevronDown,
  GraduationCap,
} from "lucide-react";
import {
  LOCAL_CENTERS,
  getBreadcrumbJsonLd,
  getCourseJsonLd,
  getFaqJsonLd,
} from "../data/seoData";
import { FOUR_MONTH_ROADMAP, SCHOOL_INFO, TRAINER_PROFILE } from "../data/schoolData";
import DemoBookingCard from "../components/DemoBookingCard";
import Reveal from "../components/Reveal";
import SeoHead from "../components/SeoHead";

export default function LocalSchoolPage({ areaSlug }) {
  const center =
    LOCAL_CENTERS.find((item) => item.slug === areaSlug) || LOCAL_CENTERS[0];
  const otherCenters = LOCAL_CENTERS.filter((item) => item.slug !== center.slug);
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div>
      <SeoHead
        path={center.route}
        jsonLd={[
          getCourseJsonLd(),
          getFaqJsonLd(center.localFaqs),
          getBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: center.headline, path: center.route },
          ]),
        ]}
      />

      {/* HERO */}
      <section className="bg-royal-seigaiha bg-royal-glow text-white py-14 lg:py-20 border-b-2 border-[#D4AF37]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C41E24] border border-[#D4AF37]/40 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider">
                <MapPin className="w-3.5 h-3.5 text-[#FFD100]" />{" "}
                {center.fullArea} · {center.badge}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/45 px-3.5 py-1 text-xs font-extrabold text-[#FFD100]">
                <Sparkles className="w-3.5 h-3.5" /> 1 FREE Demo Class · JLPT N5–N3
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1]">
              {center.headline}
            </h1>

            <p className="text-base sm:text-lg text-[#F3EBD8]/85 leading-relaxed">
              {center.subheadline}
            </p>

            <p className="text-sm text-[#FFD100]/95 font-medium">
              {center.corridorNote}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#book-demo-local"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#FFD100] text-[#061024] px-6 py-3.5 text-sm font-extrabold shadow-xl hover:brightness-105 transition-all"
              >
                Book 1 FREE Demo in {center.area}{" "}
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                to="/course"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F254A] border border-[#D4AF37]/40 text-[#FAF4E8] px-6 py-3.5 text-sm font-bold hover:bg-[#17366B] transition-all"
              >
                View Full N5 Syllabus
              </Link>
            </div>
          </div>

          {/* Quick Spec Bar */}
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { icon: Calendar, label: "Duration", val: SCHOOL_INFO.duration },
              { icon: Clock, label: "Frequency", val: SCHOOL_INFO.schedule },
              {
                icon: Monitor,
                label: "Mode",
                val: `${center.area} Offline & Online`,
              },
              {
                icon: GraduationCap,
                label: "Trainer",
                val: `${TRAINER_PROFILE.shortName} (${TRAINER_PROFILE.experienceYears})`,
              },
            ].map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.label}
                  className="rounded-2xl bg-[#0F254A]/90 border border-[#D4AF37]/30 p-4 flex items-center gap-3 shadow-md"
                >
                  <Icon className="w-5 h-5 text-[#FFD100] shrink-0" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#F3EBD8]/65 font-bold">
                      {s.label}
                    </p>
                    <p className="text-sm font-extrabold text-white">{s.val}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY LEARN IN THIS AREA + ROADMAP */}
      <section className="py-16 bg-silk-seigaiha text-[#0B1D3A] border-b border-[#D4AF37]/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-6 space-y-5">
                <span className="inline-block rounded-full bg-[#0B1D3A] text-[#FFD100] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider">
                  {center.area} · Chennai Japanese Coaching
                </span>
                <h2 className="text-3xl font-extrabold text-[#0B1D3A]">
                  Why Join Chikara Japanese Classes in {center.area}?
                </h2>
                <ul className="space-y-3 text-sm sm:text-base text-[#0B1D3A]/90">
                  {center.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl bg-[#FAF4E8] border border-[#D4AF37]/40 p-4 shadow-xs"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#C41E24] shrink-0 mt-0.5" />
                      <span className="font-semibold">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="rounded-2xl bg-[#0B1D3A] text-white p-5 space-y-2 border border-[#D4AF37]/35">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#FFD100]">
                    Nearby Chennai Locations Covered
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {center.nearbyAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-lg bg-[#0F254A] border border-[#D4AF37]/30 px-3 py-1 text-xs font-semibold text-[#FAF4E8]"
                      >
                        Japanese Classes near {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1D3A]">
                  4-Month JLPT N5 Spoken Japanese Roadmap
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {FOUR_MONTH_ROADMAP.map((m) => (
                    <div
                      key={m.month}
                      className="rounded-2xl bg-[#FAF4E8] border border-[#D4AF37]/45 p-5 shadow-md space-y-2"
                    >
                      <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-[#C41E24]">
                        {m.month} · {m.jp}
                      </span>
                      <h3 className="text-base font-extrabold text-[#0B1D3A]">
                        {m.title}
                      </h3>
                      <ul className="space-y-1 text-xs text-[#0B1D3A]/80 leading-relaxed">
                        {m.focus.slice(0, 2).map((point) => (
                          <li key={point}>• {point}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl bg-[#FAF4E8] border border-[#D4AF37]/45 p-5 space-y-2">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#C41E24]">
                    Other Chennai Locations
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {otherCenters.map((other) => (
                      <Link
                        key={other.slug}
                        to={other.route}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B1D3A] text-[#FFD100] px-4 py-2 text-xs font-bold hover:bg-[#122A52] transition-colors"
                      >
                        Japanese School in {other.area}{" "}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* LOCAL BOOKING + FAQ */}
      <section
        id="book-demo-local"
        className="py-16 bg-[#071329] text-[#FAF4E8]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-6 space-y-4">
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#FFD100]">
                  {center.area} Batch FAQs
                </span>
                <h2 className="text-3xl font-extrabold text-white">
                  Frequently Asked Questions — {center.area}
                </h2>
                <div className="space-y-3 pt-2">
                  {center.localFaqs.map((faq, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div
                        key={faq.q}
                        className="rounded-2xl border border-[#D4AF37]/30 bg-[#0F254A] overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                          className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-bold text-white hover:bg-white/5 transition-colors cursor-pointer"
                        >
                          <span className="text-sm sm:text-base">{faq.q}</span>
                          <ChevronDown
                            className={`w-5 h-5 shrink-0 text-[#FFD100] transition-transform ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-5 pb-4 text-sm text-[#F3EBD8]/85 leading-relaxed border-t border-[#D4AF37]/20 pt-3 bg-[#08152E]">
                            {faq.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-6">
                <DemoBookingCard />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
