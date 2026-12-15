import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle2,
  Calendar,
  Monitor,
  Users,
  BookOpen,
  Award,
  Sparkles,
  ArrowRight,
  Briefcase,
  Globe,
  FileCheck2,
  ClipboardCheck,
  Volume2,
  UserCheck,
} from "lucide-react";
import {
  SCHOOL_INFO,
  WHAT_YOU_WILL_LEARN,
  COURSE_CONTENTS,
  TRAINER_PROFILE,
  SCRIPT_SHOWCASE,
  COURSE_AUDIENCES,
  GATEWAY_INDIA_JAPAN,
} from "../data/schoolData";
import { ChochinLantern, SakuraBlossom } from "../components/SakuraAccent";
import DemoBookingCard from "../components/DemoBookingCard";
import Reveal from "../components/Reveal";
import WhyJapanSection from "../components/WhyJapanSection";
import LocalCentersSection from "../components/LocalCentersSection";
import SeoHead from "../components/SeoHead";
import { FAQS } from "../data/schoolData";
import { getCourseJsonLd, getFaqJsonLd } from "../data/seoData";
import { speakJapanese } from "../utils/japaneseSpeech";

export default function HomePage() {
  const [activeScript, setActiveScript] = useState(0);
  const [speakingId, setSpeakingId] = useState(null);
  const currentTab = SCRIPT_SHOWCASE[activeScript];

  const handleSpeak = (text, id) => {
    setSpeakingId(id);
    speakJapanese(text);
    setTimeout(() => setSpeakingId(null), 1400);
  };

  return (
    <div>
      <SeoHead path="/" jsonLd={[getCourseJsonLd(), getFaqJsonLd(FAQS)]} />
      {/* ROYAL HERO SECTION */}
      <section className="relative overflow-hidden bg-royal-seigaiha bg-royal-glow border-b border-[#D4AF37]/25">
        {/* Subtle Drifting Sakura Petals */}
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          aria-hidden="true"
        >
          <SakuraBlossom className="w-5 h-5 text-[#F4A7B9]/45 absolute left-[12%] -top-6 animate-sakura-1" />
          <SakuraBlossom className="w-4 h-4 text-[#FFD100]/35 absolute left-[48%] -top-6 animate-sakura-2" />
          <SakuraBlossom className="w-6 h-6 text-[#F4A7B9]/40 absolute left-[78%] -top-6 animate-sakura-3" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-lg bg-[#C41E24] px-3.5 py-1.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-white shadow-md ring-1 ring-[#D4AF37]/30">
                  Learn Japanese from
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/50 px-3.5 py-1 text-xs font-extrabold text-[#FFD100]">
                  <Sparkles className="w-3.5 h-3.5 text-[#FFD100]" />
                  1 FREE Demo Class · N5 to N3 Pathway
                </span>
              </div>

              <div className="space-y-2.5">
                <p className="text-sm sm:text-base font-extrabold uppercase tracking-[0.2em] text-[#D4AF37]">
                  Basics to Conversation!
                </p>
                <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight text-[#FAF4E8] leading-[1.06]">
                  JAPANESE{" "}
                  <span className="bg-gradient-to-r from-[#FFD100] via-[#F3D27A] to-[#D4AF37] bg-clip-text text-transparent block sm:inline">
                    SPOKEN COURSE
                  </span>
                </h1>
                <div className="inline-flex flex-wrap items-center gap-3 rounded-xl bg-[#0F254A] border border-[#D4AF37]/40 px-4 py-2 text-white shadow-lg mt-1">
                  <span className="text-sm sm:text-base font-extrabold tracking-wide">
                    (JLPT <span className="text-[#FFD100]">N5</span> LEVEL)
                  </span>
                  <span className="h-4 w-px bg-[#D4AF37]/40" />
                  <span className="text-xs font-semibold text-[#F3EBD8]/90">
                    100 Kanji · 800+ Words · 4 Months
                  </span>
                </div>
              </div>

              <div className="rounded-2xl bg-[#0F254A]/85 backdrop-blur-sm border border-[#D4AF37]/30 px-4 py-3.5 inline-flex items-center gap-3 shadow-md">
                <SakuraBlossom className="w-6 h-6 text-[#FFD100] shrink-0" />
                <div>
                  <p className="font-serif-jp text-base sm:text-lg font-bold text-[#FAF4E8]">
                    {SCHOOL_INFO.japaneseTagline}
                  </p>
                  <p className="text-xs text-[#F3EBD8]/75">
                    {SCHOOL_INFO.japaneseTaglineEn}
                  </p>
                </div>
              </div>

                <p className="text-base sm:text-lg text-[#F3EBD8]/85 max-w-xl leading-relaxed">
                Start completely from zero with{" "}
                <strong className="text-white">Harishankar (Hari)</strong> — a
                Japanese Bilingual IT Professional with{" "}
                <strong className="text-[#FFD100]">13+ years</strong> of
                Japanese client experience. Offline classes in{" "}
                <strong className="text-white">
                  Medavakkam, Guindy &amp; Pallikaranai (Chennai)
                </strong>{" "}
                and Live Online — built for{" "}
                <strong className="text-[#FFD100]">
                  affordable fees with quality learning
                </strong>
                .
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#FFD100] hover:brightness-105 text-[#061024] px-6 py-3.5 text-sm sm:text-base font-extrabold shadow-xl transition-all hover:-translate-y-0.5"
                >
                  Book 1 FREE Demo Class <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/course"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0F254A] hover:bg-[#17366B] text-[#FAF4E8] border border-[#D4AF37]/40 px-6 py-3.5 text-sm sm:text-base font-bold transition-all shadow-md"
                >
                  Explore N5 Syllabus
                </Link>
              </div>
            </div>

            {/* Right Visual Showcase with Royal Gold Frame & Vertical Japanese Stamp */}
            <div className="lg:col-span-6 relative flex items-stretch gap-3">
              <div className="relative flex-1 rounded-3xl overflow-hidden border-2 border-[#D4AF37]/50 shadow-[0_20px_60px_rgba(0,0,0,0.55)] bg-[#F3EBD8]">
                <img
                  src={`${import.meta.env.BASE_URL}images/hero-japan.jpg`}
                  alt="Chikara Online Japanese School in Medavakkam, Guindy & Pallikaranai, Chennai — Mount Fuji and Pagoda"
                  width="1200"
                  height="900"
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-[330px] sm:h-[420px] lg:h-[460px] object-cover object-[78%_center]"
                />
                {/* Floating Chochin Lantern badge */}
                <div className="hidden sm:flex absolute top-4 left-4 items-center gap-2.5 rounded-2xl bg-[#061024]/92 backdrop-blur-md px-3.5 py-2 shadow-lg border border-[#D4AF37]/45 animate-float-slow">
                  <ChochinLantern className="w-6 h-9" />
                  <div>
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#FFD100]">
                      Chikara 力
                    </p>
                    <p className="text-xs font-bold text-[#FAF4E8]">
                      Online &amp; Offline
                    </p>
                  </div>
                </div>

                {/* Bottom Overlay Card */}
                <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-[#061024]/92 backdrop-blur-md text-white p-4 border border-[#D4AF37]/40 shadow-xl">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-widest text-[#FFD100]">
                        {SCHOOL_INFO.subTagline}
                      </p>
                      <p className="font-serif-jp text-sm sm:text-base font-semibold mt-0.5 text-[#FAF4E8]">
                        {SCHOOL_INFO.subTaglineJp}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-xl bg-[#C41E24] border border-[#D4AF37]/40 px-3.5 py-1.5 text-xs font-extrabold">
                      2 Days / Wk
                    </span>
                  </div>
                </div>
              </div>

              {/* Vertical Japanese Typography Accent (Desktop) */}
              <div
                className="hidden xl:flex flex-col items-center justify-between rounded-2xl bg-[#0F254A]/90 border border-[#D4AF37]/40 py-5 px-2.5 shadow-lg select-none"
                aria-hidden="true"
              >
                <span className="w-2 h-2 rounded-full bg-[#FFD100]" />
                <span className="writing-vertical font-serif-jp text-sm font-bold tracking-[0.28em] text-[#FAF4E8]/90">
                  日本語の力・ゼロから会話へ
                </span>
                <span className="font-serif-jp text-xs font-bold text-[#FFD100]">
                  力
                </span>
              </div>
            </div>
          </div>

          {/* 5-STAT ROYAL METRIC STRIP */}
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { icon: Calendar, label: "Course Duration", value: "4 Months" },
              { icon: Monitor, label: "Learning Mode", value: "Online / Offline" },
              { icon: Users, label: "Live Classes", value: "2 Days / Week" },
              { icon: BookOpen, label: "N5 Mastery", value: "100 Kanji · 800 Words" },
              { icon: Sparkles, label: "Trial Offer", value: "1 FREE Demo Class" },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-[#0F254A]/90 border border-[#D4AF37]/30 p-4 shadow-md hover:border-[#FFD100]/70 hover:-translate-y-0.5 transition-all flex items-start gap-3"
                >
                  <div className="p-2.5 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[#FFD100] shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#F3EBD8]/65">
                      {stat.label}
                    </p>
                    <p className="text-sm sm:text-base font-extrabold text-white mt-0.5">
                      {stat.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* YOUR GATEWAY FROM INDIA TO JAPAN */}
          <div className="mt-8 rounded-3xl bg-gradient-to-r from-[#0B1D3A] via-[#10264C] to-[#0B1D3A] border-2 border-[#D4AF37]/45 p-6 sm:p-8 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 space-y-3">
                <p className="text-[11px] sm:text-xs font-extrabold uppercase tracking-widest text-[#FFD100]">
                  {GATEWAY_INDIA_JAPAN.pillarsLine}
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#FAF4E8]">
                  {GATEWAY_INDIA_JAPAN.headline}
                </h2>
                <p className="text-sm sm:text-base text-[#F3EBD8]/85 leading-relaxed">
                  {GATEWAY_INDIA_JAPAN.description}
                </p>
                <p className="inline-flex items-center gap-2 rounded-xl bg-[#C41E24]/25 border border-[#D4AF37]/35 px-4 py-2 text-xs sm:text-sm font-extrabold text-[#FFD100]">
                  <Globe className="w-4 h-4 shrink-0" />
                  {GATEWAY_INDIA_JAPAN.motto}
                </p>
              </div>
              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5">
                {GATEWAY_INDIA_JAPAN.levels.map((lvl) => (
                  <div
                    key={lvl.level}
                    className="rounded-xl bg-[#061024]/80 border border-[#D4AF37]/30 px-4 py-3 flex items-center justify-between gap-3"
                  >
                    <span className="text-sm font-extrabold text-[#FFD100]">
                      {lvl.level}
                    </span>
                    <span className="text-xs font-semibold text-[#F3EBD8]/80 text-right">
                      {lvl.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE JAPANESE SCRIPT & AUDIO PREVIEW */}
      <section className="py-16 bg-[#0B1D3A] border-b border-[#D4AF37]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-3xl bg-[#071329] border border-[#D4AF37]/35 p-6 sm:p-10 shadow-2xl">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[#FFD100]">
                    <Volume2 className="w-4 h-4" /> Interactive N5 Taste
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-extrabold text-[#FAF4E8] mt-1.5">
                    Try Reading &amp; Hearing Japanese Right Now
                  </h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {SCRIPT_SHOWCASE.map((tab, idx) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveScript(idx)}
                      className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                        activeScript === idx
                          ? "bg-gradient-to-r from-[#D4AF37] to-[#FFD100] text-[#061024] border-[#FFD100] shadow-md"
                          : "bg-[#0F254A] text-[#F3EBD8]/85 border-[#D4AF37]/25 hover:border-[#FFD100]/60"
                      }`}
                    >
                      <span>{tab.label}</span>
                      <span
                        className={`ml-1.5 font-serif-jp text-xs ${
                          activeScript === idx
                            ? "text-[#9E151A]"
                            : "text-[#FFD100]"
                        }`}
                      >
                        {tab.jpLabel}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {currentTab.items.map((item) => (
                    <button
                      key={item.char}
                      type="button"
                      onClick={() => handleSpeak(item.char, item.char)}
                      className="group rounded-2xl bg-[#0F254A] border border-[#D4AF37]/25 p-4 text-left hover:border-[#FFD100] hover:bg-[#153161] hover:shadow-lg transition-all cursor-pointer"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-serif-jp text-3xl font-bold text-[#FAF4E8] group-hover:text-[#FFD100] transition-colors">
                          {item.char}
                        </span>
                        <Volume2
                          className={`w-4 h-4 transition-colors ${
                            speakingId === item.char
                              ? "text-[#FFD100]"
                              : "text-[#F3EBD8]/40 group-hover:text-[#FFD100]"
                          }`}
                        />
                      </div>
                      <p className="text-xs font-extrabold text-[#FFD100] mt-2">
                        {item.reading}
                      </p>
                      <p className="text-[11px] text-[#F3EBD8]/70 mt-0.5">
                        {item.hint}
                      </p>
                    </button>
                  ))}
                </div>

                <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-[#10264C] to-[#0A1935] border border-[#D4AF37]/40 text-white p-6 space-y-4 shadow-xl">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#FFD100]">
                      {currentTab.title}
                    </span>
                  </div>
                  <p className="text-sm text-[#F3EBD8]/80 leading-relaxed">
                    {currentTab.subtitle}
                  </p>
                  <div className="rounded-xl bg-[#061024]/80 border border-[#D4AF37]/25 p-4 space-y-2">
                    <p className="font-serif-jp text-lg sm:text-xl font-bold text-white">
                      {currentTab.sampleJp}
                    </p>
                    <p className="text-xs font-semibold text-[#FFD100]">
                      {currentTab.sampleRomaji}
                    </p>
                    <p className="text-xs text-[#F3EBD8]/80">
                      “{currentTab.sampleEn}”
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleSpeak(currentTab.sampleJp, currentTab.id)
                    }
                    className="inline-flex items-center gap-2 rounded-xl bg-[#C41E24] hover:bg-[#9E151A] border border-[#D4AF37]/30 text-white px-4 py-2.5 text-xs font-extrabold transition-colors cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4 text-[#FFD100]" />
                    {speakingId === currentTab.id
                      ? "Playing Japanese Audio..."
                      : "Listen to Pronunciation"}
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* WHAT YOU WILL LEARN (ROYAL SILK PARCHMENT BAND) */}
      <section className="py-16 lg:py-20 bg-silk-seigaiha text-[#0B1D3A] border-b border-[#D4AF37]/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <span className="inline-block rounded-lg bg-[#C41E24] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white shadow-xs">
                  What You Will Learn
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1D3A] mt-3">
                  From Zero Script to Real Conversations
                </h2>
                <p className="text-[#0B1D3A]/80 mt-2 max-w-2xl">
                  JLPT N5 is the first foundational level of the Japanese
                  Language Proficiency Test — giving you practical speaking,
                  reading, listening, and writing confidence.
                </p>
              </div>
              <Link
                to="/course"
                className="inline-flex items-center gap-2 text-sm font-extrabold text-[#C41E24] hover:text-[#9E151A] shrink-0"
              >
                See 4-Month Month-by-Month Plan{" "}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHAT_YOU_WILL_LEARN.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 60}>
                <div className="h-full rounded-2xl bg-[#FAF4E8] border border-[#D4AF37]/45 p-6 hover:shadow-xl hover:-translate-y-0.5 hover:border-[#C41E24]/50 transition-all shadow-sm">
                  <div className="flex items-start justify-between gap-3">
                    <div className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#0B1D3A] text-[#FFD100]">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <span className="font-serif-jp text-xs font-bold text-[#0B1D3A]/80 bg-[#EFE5D0] px-2.5 py-1 rounded-full border border-[#D4AF37]/40">
                      {item.jp}
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold text-[#0B1D3A] mt-4">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#0B1D3A]/80 mt-2 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* COURSE METHODOLOGY + WHO SHOULD JOIN (ROYAL INDIGO) */}
      <section className="py-16 lg:py-20 bg-[#071329] border-b border-[#D4AF37]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5">
                <div className="rounded-3xl overflow-hidden border-2 border-[#D4AF37]/45 shadow-2xl bg-[#0F254A]">
                  <img
                    src={`${import.meta.env.BASE_URL}images/course-study.jpg`}
                    alt="Spoken Japanese classes in Medavakkam, Guindy & Pallikaranai — laptop, calligraphy notebook, and matcha"
                    width="1000"
                    height="750"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-72 sm:h-88 object-cover"
                  />
                  <div className="p-6 bg-gradient-to-r from-[#0B1D3A] to-[#122A52] text-white border-t border-[#D4AF37]/30">
                    <p className="text-xs font-bold uppercase tracking-widest text-[#FFD100]">
                      Our Royal Promise
                    </p>
                    <h3 className="text-xl font-extrabold mt-1">
                      Affordable Fees + Quality Learning
                    </h3>
                    <p className="text-sm text-[#F3EBD8]/80 mt-2 leading-relaxed">
                      Experience our teaching quality firsthand with{" "}
                      <strong className="text-white">1 FREE Demo Class</strong>{" "}
                      before committing. Clear, supportive instruction built for
                      lasting fluency.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#FFD100]">
                    Structured Course Contents
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-[#FAF4E8] mt-2">
                    Built for Steady Mastery &amp; Exam Success
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {COURSE_CONTENTS.map((c, idx) => {
                    const icons = [
                      BookOpen,
                      ClipboardCheck,
                      Award,
                      FileCheck2,
                    ];
                    const Icon = icons[idx % icons.length];
                    return (
                      <div
                        key={c.title}
                        className="rounded-2xl bg-[#0F254A] border border-[#D4AF37]/30 p-5 shadow-md hover:border-[#FFD100]/60 transition-all"
                      >
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <div className="p-2 rounded-lg bg-[#061024] border border-[#D4AF37]/30 text-[#FFD100]">
                            <Icon className="w-4 h-4" />
                          </div>
                          <span className="text-[11px] font-bold uppercase tracking-wide text-[#FFD100] bg-[#D4AF37]/15 border border-[#D4AF37]/30 px-2.5 py-0.5 rounded-full">
                            {c.badge}
                          </span>
                        </div>
                        <h3 className="text-base font-extrabold text-white">
                          {c.title}
                        </h3>
                        <p className="text-sm text-[#F3EBD8]/75 mt-1.5 leading-relaxed">
                          {c.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>

          {/* WHO IS THIS FOR */}
          <Reveal>
            <div className="rounded-3xl bg-[#0B1D3A] border border-[#D4AF37]/35 p-6 sm:p-10 shadow-2xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[#FFD100]">
                    <UserCheck className="w-4 h-4" /> Who Should Join
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#FAF4E8] mt-1">
                    Designed for Beginners, Students &amp; IT Professionals
                  </h2>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {COURSE_AUDIENCES.map((aud) => (
                  <div
                    key={aud.title}
                    className="rounded-2xl bg-[#0F254A] border border-[#D4AF37]/25 p-5 space-y-2 hover:border-[#FFD100]/55 transition-colors"
                  >
                    <span className="font-serif-jp text-xs font-bold text-[#FFD100]">
                      {aud.jp}
                    </span>
                    <h3 className="text-base font-extrabold text-white">
                      {aud.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#F3EBD8]/75 leading-relaxed">
                      {aud.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* WHY JAPAN & WHY CHIKARATECH */}
      <WhyJapanSection />

      {/* TRAINER SPOTLIGHT */}
      <section className="py-16 lg:py-20 bg-gradient-to-b from-[#061024] to-[#0B1D3A] text-white border-b border-[#D4AF37]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 px-3.5 py-1.5 text-xs font-bold text-[#FFD100]">
                  <Briefcase className="w-3.5 h-3.5" /> Meet Your Trainer
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                  {TRAINER_PROFILE.name}{" "}
                  <span className="text-[#FFD100]">
                    ({TRAINER_PROFILE.shortName})
                  </span>
                </h2>
                <p className="text-base font-semibold text-[#F3EBD8]/90">
                  {TRAINER_PROFILE.role} ·{" "}
                  <span className="text-[#FFD100]">13+ Years Experience</span> ·{" "}
                  <span className="text-emerald-300">Worked in Japan</span>
                </p>
                <blockquote className="rounded-2xl bg-[#0F254A]/80 border-l-4 border-[#D4AF37] p-5 text-sm sm:text-base text-[#F3EBD8]/90 italic leading-relaxed shadow-md">
                  “{TRAINER_PROFILE.greeting}”
                </blockquote>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="rounded-xl bg-[#0F254A]/70 border border-[#D4AF37]/25 p-4 flex items-start gap-3">
                    <Globe className="w-5 h-5 text-[#FFD100] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-bold">
                        Direct Japan Client Mastery
                      </p>
                      <p className="text-xs text-[#F3EBD8]/70 mt-0.5">
                        IT infrastructure, network operations &amp; technical
                        support with Japanese teams.
                      </p>
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#0F254A]/70 border border-[#D4AF37]/25 p-4 flex items-start gap-3">
                    <Award className="w-5 h-5 text-[#FFD100] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-bold">
                        Practical Workplace Focus
                      </p>
                      <p className="text-xs text-[#F3EBD8]/70 mt-0.5">
                        Spoken Japanese, business communication, workplace
                        conversations &amp; interviews.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="pt-2">
                  <Link
                    to="/trainer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#FFD100] text-[#061024] px-5 py-3 text-sm font-extrabold hover:brightness-105 transition-all shadow-lg"
                  >
                    Read Hari’s Full Profile &amp; Experience{" "}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-3xl overflow-hidden border-2 border-[#D4AF37]/45 shadow-2xl">
                  <img
                    src={`${import.meta.env.BASE_URL}images/trainer-japan-bridge.jpg`}
                    alt="Tokyo skyline, Mount Fuji, and Japan IT career bridge illustration"
                    width="1000"
                    height="800"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-72 sm:h-96 object-cover"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CHENNAI LOCAL CENTERS (MEDAVAKKAM, GUINDY & PALLIKARANAI) */}
      <LocalCentersSection />

      {/* BOTTOM BOOKING SECTION (SILK PARCHMENT + ROYAL BOOKING CARD) */}
      <section className="py-16 lg:py-20 bg-silk-seigaiha text-[#0B1D3A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-5">
                <span className="inline-block rounded-full bg-[#0B1D3A] text-[#FFD100] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider">
                  Chennai (Medavakkam · Guindy · Pallikaranai) &amp; Online Batches
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1D3A]">
                  Learn Japanese for Life, Work &amp; Success!
                </h2>
                <p className="text-[#0B1D3A]/85 leading-relaxed">
                  Reserve your <strong>1 FREE Demo Class</strong> today and see
                  how easy and enjoyable Japanese becomes with the right
                  guidance. Available in both <strong>Live Online</strong> and{" "}
                  <strong>
                    Offline Chennai classes (Medavakkam, Guindy &amp; Pallikaranai)
                  </strong>
                  , 2 days per week.
                </p>
                <ul className="space-y-2.5 text-sm font-semibold text-[#0B1D3A]">
                  {[
                    "Beginner-friendly — start from zero (Hiragana & Katakana)",
                    "100 N5 Kanji + 800 Vocabulary words covered systematically",
                    "Regular homework, monthly tests & JLPT N5 past paper drills",
                    "Affordable fees with personal guidance from Hari Sensei",
                  ].map((pt) => (
                    <li key={pt} className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#C41E24] shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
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
