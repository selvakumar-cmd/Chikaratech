import React from "react";
import { Link } from "react-router-dom";
import {
  Briefcase,
  Globe,
  MessageSquare,
  CheckCircle2,
  Building2,
  ArrowRight,
  Award,
  Layers,
  Sparkles,
} from "lucide-react";
import { TRAINER_PROFILE, TRAINER_TIMELINE } from "../data/schoolData";
import Reveal from "../components/Reveal";
import SeoHead from "../components/SeoHead";
import { getBreadcrumbJsonLd } from "../data/seoData";

export default function TrainerPage() {
  return (
    <div>
      <SeoHead
        path="/trainer"
        jsonLd={[
          getBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Trainer — Harishankar", path: "/trainer" },
          ]),
        ]}
      />
      {/* ROYAL TRAINER HERO */}
      <section className="bg-royal-seigaiha bg-royal-glow border-b border-[#D4AF37]/30 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/45 text-[#FFD100] px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider shadow-xs">
                <Award className="w-3.5 h-3.5" /> Lead Trainer &amp; Bilingual IT
                Mentor
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-[#FAF4E8] tracking-tight leading-tight">
                {TRAINER_PROFILE.name}{" "}
                <span className="bg-gradient-to-r from-[#FFD100] to-[#D4AF37] bg-clip-text text-transparent">
                  ({TRAINER_PROFILE.shortName})
                </span>
              </h1>
              <p className="text-lg font-bold text-[#F3EBD8]/90">
                {TRAINER_PROFILE.role}
              </p>

              <div className="flex flex-wrap gap-2.5">
                <span className="rounded-xl bg-[#0F254A] border border-[#D4AF37]/35 px-4 py-2 text-xs font-extrabold text-[#FFD100] shadow-xs">
                  13+ Years Japanese Client Experience
                </span>
                <span className="rounded-xl bg-[#C41E24] border border-[#D4AF37]/35 px-4 py-2 text-xs font-extrabold text-white shadow-xs">
                  Worked in Japan
                </span>
                <span className="rounded-xl bg-[#0F254A] border border-[#D4AF37]/35 px-4 py-2 text-xs font-extrabold text-[#FAF4E8] shadow-xs">
                  Speak · Read · Write Japanese
                </span>
              </div>

              <blockquote className="rounded-2xl bg-[#0F254A]/90 border-l-4 border-[#D4AF37] p-5 shadow-lg text-sm sm:text-base text-[#F3EBD8]/90 leading-relaxed">
                “{TRAINER_PROFILE.greeting}”
              </blockquote>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#FFD100] hover:brightness-105 text-[#061024] px-6 py-3.5 text-sm font-extrabold shadow-lg transition-all"
                >
                  Book a Free Demo Class with Hari{" "}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/course"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0F254A] hover:bg-[#163468] text-[#FAF4E8] border border-[#D4AF37]/35 px-5 py-3.5 text-sm font-bold transition-colors"
                >
                  View JLPT N5 Syllabus
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 flex items-stretch gap-3">
              <div className="relative flex-1 rounded-3xl overflow-hidden border-2 border-[#D4AF37]/50 shadow-2xl bg-[#0F254A]">
                <img
                  src={`${import.meta.env.BASE_URL}images/trainer-japan-bridge.jpg`}
                  alt="Tokyo skyline and Mount Fuji career bridge — Harishankar Japanese Trainer Chennai"
                  width="1000"
                  height="800"
                  decoding="async"
                  className="w-full h-80 sm:h-[430px] object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-[#061024]/92 backdrop-blur-md text-white p-4 border border-[#D4AF37]/40 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-[#FFD100]">
                      Learn Japanese for
                    </p>
                    <p className="text-sm sm:text-base font-extrabold">
                      Life, Work &amp; Success!
                    </p>
                  </div>
                  <span className="rounded-lg bg-[#C41E24] border border-[#D4AF37]/40 px-3 py-1.5 text-xs font-extrabold shrink-0">
                    13+ Yrs IT
                  </span>
                </div>
              </div>

              <div
                className="hidden xl:flex flex-col items-center justify-between rounded-2xl bg-[#0F254A]/90 border border-[#D4AF37]/40 py-5 px-2.5 shadow-lg select-none"
                aria-hidden="true"
              >
                <span className="w-2 h-2 rounded-full bg-[#FFD100]" />
                <span className="writing-vertical font-serif-jp text-sm font-bold tracking-[0.28em] text-[#FAF4E8]/90">
                  実務経験十三年・日本勤務
                </span>
                <span className="font-serif-jp text-xs font-bold text-[#FFD100]">
                  師
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CAREER & EXPERIENCE TIMELINE (ROYAL SILK PARCHMENT) */}
      <section className="py-16 lg:py-20 bg-silk-seigaiha text-[#0B1D3A] border-b border-[#D4AF37]/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#C41E24]">
                Industry &amp; Japan Journey
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1D3A] mt-2">
                Real Japanese Business &amp; IT Experience — Not Just Textbooks
              </h2>
              <p className="text-[#0B1D3A]/80 mt-2">
                Learning from a bilingual IT professional who has worked
                directly in Japan and coordinated with Japanese teams gives you
                practical speaking confidence.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {TRAINER_TIMELINE.map((step, idx) => (
                <div
                  key={step.phase}
                  className="rounded-2xl bg-[#FAF4E8] border border-[#D4AF37]/45 p-6 flex flex-col justify-between hover:border-[#C41E24]/50 hover:shadow-xl transition-all shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="rounded-lg bg-[#0B1D3A] text-[#FFD100] px-3 py-1 text-xs font-extrabold">
                        {step.phase}
                      </span>
                      <span className="text-xs font-extrabold text-[#0B1D3A]/40">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="text-base font-extrabold text-[#0B1D3A]">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#0B1D3A]/80 mt-2 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                  <p className="font-serif-jp text-xs font-bold text-[#C41E24] pt-4 mt-4 border-t border-[#D4AF37]/30">
                    {step.jp}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Detailed Credential Cards */}
          <Reveal className="mt-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {TRAINER_PROFILE.highlights.map((item, idx) => {
                const icons = [Briefcase, Globe, MessageSquare, Layers];
                const Icon = icons[idx % icons.length];
                return (
                  <div
                    key={item}
                    className="rounded-2xl bg-[#FAF4E8] border border-[#D4AF37]/45 p-6 flex items-start gap-4 shadow-sm"
                  >
                    <div className="p-3 rounded-xl bg-[#0B1D3A] text-[#FFD100] shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <p className="text-sm sm:text-base font-semibold text-[#0B1D3A] leading-relaxed">
                      {item}
                    </p>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* WHY LEARN WITH HARI */}
      <section className="py-16 bg-[#0B1D3A] border-b border-[#D4AF37]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-3xl bg-[#071329] border border-[#D4AF37]/35 p-7 sm:p-10 shadow-2xl">
              <div className="text-center max-w-2xl mx-auto mb-8">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[#FFD100]">
                  <Sparkles className="w-4 h-4" /> The Chikara Advantage
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
                  How Hari Sensei Trains You Differently
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    title: "Spoken & Client Context",
                    desc: "Learn how Japanese is actually spoken in workplace meetings, technical support calls, and daily life — not stiff textbook-only phrases.",
                  },
                  {
                    title: "Hands-On Accountability",
                    desc: "Regular assignments, guided homeworks, and monthly progress tests keep every student steadily improving week after week.",
                  },
                  {
                    title: "Affordable & Transparent",
                    desc: "Start with 1 FREE Demo Class first so you experience the teaching quality directly before paying affordable course fees.",
                  },
                ].map((adv) => (
                  <div
                    key={adv.title}
                    className="rounded-2xl bg-[#0F254A] border border-[#D4AF37]/25 p-6 space-y-2"
                  >
                    <CheckCircle2 className="w-6 h-6 text-[#FFD100]" />
                    <h3 className="text-lg font-extrabold text-white">
                      {adv.title}
                    </h3>
                    <p className="text-sm text-[#F3EBD8]/75 leading-relaxed">
                      {adv.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* TRAINING & COLLABORATION INITIATIVES */}
      <section className="py-16 lg:py-20 bg-royal-seigaiha">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-3xl bg-gradient-to-br from-[#0F254A] to-[#08152E] border border-[#D4AF37]/45 text-white p-8 sm:p-12 shadow-2xl">
              <div className="max-w-3xl mb-10">
                <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#FFD100]">
                  <Building2 className="w-4 h-4" /> Training &amp; Enterprise
                  Collaboration
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold mt-2">
                  Beyond JLPT N5: Talent, Coordination &amp; Business
                  Initiatives
                </h2>
                <p className="text-[#F3EBD8]/80 mt-3 leading-relaxed">
                  Alongside teaching individual learners at Chikara Online
                  Japanese School, Hari actively contributes to organizational
                  and career-building initiatives across Japan-facing teams.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {TRAINER_PROFILE.initiatives.map((init) => (
                  <div
                    key={init.title}
                    className="rounded-2xl bg-[#071329]/80 border border-[#D4AF37]/25 p-6 space-y-2 hover:border-[#FFD100]/55 transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-[#FFD100] shrink-0" />
                      <h3 className="text-lg font-extrabold text-white">
                        {init.title}
                      </h3>
                    </div>
                    <p className="text-sm text-[#F3EBD8]/75 leading-relaxed pl-7">
                      {init.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-[#D4AF37]/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <p className="text-sm text-[#F3EBD8]/85">
                  Looking for IT Infrastructure, Data Center operations, or
                  corporate Japanese training?
                </p>
                <div className="flex flex-wrap gap-3 shrink-0">
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#071329] border border-[#D4AF37]/45 text-[#FFD100] px-4 py-3 text-sm font-bold hover:bg-[#0B1D3A] transition-colors"
                  >
                    Explore IT &amp; Bilingual Services
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#FFD100] text-[#061024] px-5 py-3 text-sm font-extrabold hover:brightness-105 transition-all shadow-md"
                  >
                    Connect with Hari <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
