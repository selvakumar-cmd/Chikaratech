import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle2,
  BookOpen,
  Calendar,
  Clock,
  Monitor,
  Sparkles,
  ArrowRight,
  GraduationCap,
  Volume2,
} from "lucide-react";
import {
  SCHOOL_INFO,
  FOUR_MONTH_ROADMAP,
  COURSE_CONTENTS,
  N5_SAMPLER,
  GREETING_PRACTICE,
  GATEWAY_INDIA_JAPAN,
} from "../data/schoolData";
import Reveal from "../components/Reveal";
import SeoHead from "../components/SeoHead";
import { getBreadcrumbJsonLd, getCourseJsonLd } from "../data/seoData";
import { speakJapanese } from "../utils/japaneseSpeech";

export default function CoursePage() {
  const [activeMonth, setActiveMonth] = useState(0);
  const [selectedWord, setSelectedWord] = useState(N5_SAMPLER[0]);
  const [playingKey, setPlayingKey] = useState(null);

  const handlePlay = (text, key) => {
    setPlayingKey(key);
    speakJapanese(text);
    setTimeout(() => setPlayingKey(null), 1400);
  };

  return (
    <div>
      <SeoHead
        path="/course"
        jsonLd={[
          getCourseJsonLd(),
          getBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "JLPT N5 Spoken Course", path: "/course" },
          ]),
        ]}
      />
      {/* PAGE HEADER */}
      <section className="bg-royal-seigaiha bg-royal-glow text-white py-14 lg:py-20 border-b-2 border-[#D4AF37]/40 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#C41E24] border border-[#D4AF37]/40 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider">
              <GraduationCap className="w-3.5 h-3.5 text-[#FFD100]" />{" "}
              {SCHOOL_INFO.level}
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Japanese Spoken Course{" "}
              <span className="text-[#FFD100]">(JLPT N5)</span>
            </h1>
            <p className="text-base sm:text-lg text-[#F3EBD8]/85 leading-relaxed">
              JLPT N5 is the first basic level of the Japanese Language
              Proficiency Test (JLPT). In this 4-month course, you will learn the
              basics of writing and pronunciation, comprehend Hiragana &amp;
              Katakana, master{" "}
              <strong className="text-[#FFD100]">100 Kanji</strong> and{" "}
              <strong className="text-[#FFD100]">800 vocabulary words</strong>,
              and carry out short, confident day-to-day conversations. Available
              in{" "}
              <strong className="text-white">
                Medavakkam, Guindy &amp; Pallikaranai (Chennai)
              </strong>{" "}
              and Live Online.
            </p>
          </div>

          {/* Quick Spec Pills */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { icon: Calendar, label: "Duration", val: "4 Months" },
              { icon: Clock, label: "Frequency", val: "2 Days / Week" },
              { icon: Monitor, label: "Mode", val: "Online / Offline" },
              { icon: Sparkles, label: "Trial", val: "1 FREE Demo Class" },
            ].map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.label}
                  className="rounded-2xl bg-[#0F254A]/90 border border-[#D4AF37]/30 p-4 flex items-center gap-3 backdrop-blur-sm shadow-md"
                >
                  <Icon className="w-5 h-5 text-[#FFD100] shrink-0" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#F3EBD8]/65 font-bold">
                      {s.label}
                    </p>
                    <p className="text-sm sm:text-base font-extrabold text-white">
                      {s.val}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4-MONTH INTERACTIVE CURRICULUM ROADMAP */}
      <section className="py-16 lg:py-20 bg-silk-seigaiha text-[#0B1D3A] border-b border-[#D4AF37]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#C41E24]">
                Step-by-Step Progression
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1D3A] mt-2">
                4-Month Learning Roadmap
              </h2>
              <p className="text-[#0B1D3A]/80 mt-2">
                Click each month to explore how we guide you from zero Japanese
                to JLPT N5 exam &amp; conversation readiness.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
              {FOUR_MONTH_ROADMAP.map((m, idx) => (
                <button
                  key={m.month}
                  type="button"
                  onClick={() => setActiveMonth(idx)}
                  className={`rounded-2xl p-4 text-left border transition-all cursor-pointer ${
                    activeMonth === idx
                      ? "bg-[#0B1D3A] text-white border-[#D4AF37] shadow-xl -translate-y-0.5"
                      : "bg-[#FAF4E8] text-[#0B1D3A] border-[#D4AF37]/40 hover:border-[#C41E24]/60"
                  }`}
                >
                  <p
                    className={`text-xs font-extrabold uppercase tracking-wider ${
                      activeMonth === idx ? "text-[#FFD100]" : "text-[#C41E24]"
                    }`}
                  >
                    {m.month}
                  </p>
                  <p className="text-sm font-bold mt-1 line-clamp-2">
                    {m.title}
                  </p>
                </button>
              ))}
            </div>

            <div className="rounded-3xl bg-[#FAF4E8] border-2 border-[#D4AF37]/45 shadow-lg p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-[#0B1D3A]/10">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#C41E24]">
                    {FOUR_MONTH_ROADMAP[activeMonth].month}
                  </span>
                  <h3 className="text-2xl font-extrabold text-[#0B1D3A] mt-0.5">
                    {FOUR_MONTH_ROADMAP[activeMonth].title}
                  </h3>
                </div>
                <span className="font-serif-jp text-sm font-bold bg-[#0B1D3A] text-[#FFD100] px-4 py-1.5 rounded-full">
                  {FOUR_MONTH_ROADMAP[activeMonth].jp}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6">
                {FOUR_MONTH_ROADMAP[activeMonth].focus.map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-3 rounded-2xl bg-[#EFE5D0]/80 p-4 border border-[#D4AF37]/30"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#C41E24] shrink-0 mt-0.5" />
                    <p className="text-sm font-semibold text-[#0B1D3A] leading-relaxed">
                      {point}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* INTERACTIVE N5 KANJI & VOCABULARY SAMPLER */}
      <section className="py-16 lg:py-20 bg-[#0B1D3A] border-b border-[#D4AF37]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 space-y-4">
                <span className="inline-block rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#FFD100] px-3 py-1 text-xs font-extrabold uppercase tracking-wider">
                  Interactive N5 Preview
                </span>
                <h2 className="text-3xl font-extrabold text-[#FAF4E8]">
                  Sample What You Will Read &amp; Speak
                </h2>
                <p className="text-sm sm:text-base text-[#F3EBD8]/80 leading-relaxed">
                  Across the course you will master{" "}
                  <strong className="text-[#FFD100]">100 N5 Kanji</strong> and{" "}
                  <strong className="text-[#FFD100]">
                    800+ vocabulary words
                  </strong>
                  . Tap any card to preview its Kanji, Hiragana reading, and
                  listen to spoken pronunciation.
                </p>

                <div className="grid grid-cols-3 gap-3 pt-2">
                  {N5_SAMPLER.map((word) => (
                    <button
                      key={word.kanji}
                      type="button"
                      onClick={() => setSelectedWord(word)}
                      className={`rounded-2xl p-3 text-center border transition-all cursor-pointer ${
                        selectedWord.kanji === word.kanji
                          ? "bg-gradient-to-br from-[#D4AF37] to-[#FFD100] text-[#061024] border-[#FFD100] shadow-lg -translate-y-0.5"
                          : "bg-[#0F254A] text-[#FAF4E8] border-[#D4AF37]/25 hover:border-[#FFD100]/60"
                      }`}
                    >
                      <p className="font-serif-jp text-2xl font-bold">
                        {word.kanji}
                      </p>
                      <p
                        className={`text-[11px] font-bold mt-1 ${
                          selectedWord.kanji === word.kanji
                            ? "text-[#061024]/85"
                            : "text-[#FFD100]/80"
                        }`}
                      >
                        {word.romaji}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-3xl bg-[#071329] border border-[#D4AF37]/40 text-white p-7 sm:p-10 shadow-2xl relative overflow-hidden">
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#D4AF37]/25">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-[#FFD100]">
                        JLPT N5 Vocabulary Card
                      </p>
                      <div className="flex items-baseline gap-4 mt-2">
                        <span className="font-serif-jp text-5xl sm:text-6xl font-bold text-white">
                          {selectedWord.kanji}
                        </span>
                        <div>
                          <p className="text-xl font-bold text-[#FFD100]">
                            {selectedWord.kana}
                          </p>
                          <p className="text-sm text-[#F3EBD8]/75">
                            Pronunciation: {selectedWord.romaji}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <div className="rounded-xl bg-[#0F254A] border border-[#D4AF37]/30 px-4 py-2.5">
                        <p className="text-[11px] uppercase tracking-wider text-[#F3EBD8]/65">
                          Meaning
                        </p>
                        <p className="text-base font-extrabold text-white">
                          {selectedWord.meaning}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          handlePlay(selectedWord.kana, "word-main")
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#FFD100] text-[#061024] px-3 py-1.5 text-xs font-extrabold hover:brightness-105 transition-all cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        {playingKey === "word-main" ? "Playing..." : "Listen Word"}
                      </button>
                    </div>
                  </div>

                  <div className="pt-6 space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#F3EBD8]/60">
                        Example Spoken Sentence
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          handlePlay(selectedWord.exampleJp, "word-sentence")
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FFD100] hover:underline cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        {playingKey === "word-sentence"
                          ? "Speaking..."
                          : "Hear Sentence"}
                      </button>
                    </div>
                    <p className="font-serif-jp text-xl sm:text-2xl font-semibold text-white">
                      {selectedWord.exampleJp}
                    </p>
                    <p className="text-sm text-emerald-300 font-medium">
                      “{selectedWord.exampleEn}”
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* GREETING PRACTICE PAD */}
          <Reveal>
            <div className="rounded-3xl bg-[#071329] border border-[#D4AF37]/35 p-6 sm:p-8 shadow-xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#FFD100]">
                    Day 1 Spoken Practice
                  </span>
                  <h3 className="text-2xl font-extrabold text-white mt-1">
                    Essential Greetings You Will Master Immediately
                  </h3>
                </div>
                <span className="text-xs font-semibold text-[#F3EBD8]/70">
                  Tap any greeting card to hear Japanese pronunciation
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {GREETING_PRACTICE.map((g, i) => (
                  <button
                    key={g.jp}
                    type="button"
                    onClick={() => handlePlay(g.jp, `greet-${i}`)}
                    className="group rounded-2xl bg-[#0F254A] border border-[#D4AF37]/25 p-5 text-left hover:border-[#FFD100] hover:bg-[#143060] transition-all flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="space-y-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#FFD100]">
                        {g.context}
                      </span>
                      <p className="font-serif-jp text-lg font-bold text-white group-hover:text-[#FFD100] transition-colors">
                        {g.jp}
                      </p>
                      <p className="text-xs font-semibold text-[#F3EBD8]/75">
                        {g.romaji} — <span className="italic">{g.en}</span>
                      </p>
                    </div>
                    <div
                      className={`p-3 rounded-xl shrink-0 transition-colors ${
                        playingKey === `greet-${i}`
                          ? "bg-[#FFD100] text-[#061024]"
                          : "bg-[#061024] text-[#FFD100] border border-[#D4AF37]/30 group-hover:bg-[#FFD100] group-hover:text-[#061024]"
                      }`}
                    >
                      <Volume2 className="w-5 h-5" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* COURSE CONTENTS & OUTCOMES */}
      <section className="py-16 lg:py-20 bg-royal-seigaiha">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {COURSE_CONTENTS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl bg-[#0F254A] border border-[#D4AF37]/30 p-6 shadow-md hover:border-[#FFD100]/60 transition-colors"
                >
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#FFD100] bg-[#D4AF37]/15 border border-[#D4AF37]/35 px-3 py-1 rounded-full">
                    {item.badge}
                  </span>
                  <h3 className="text-xl font-extrabold text-white mt-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#F3EBD8]/80 mt-2 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal>
            <div className="rounded-3xl bg-[#0F254A] border border-[#D4AF37]/40 p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-xl">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-extrabold uppercase tracking-widest text-[#FFD100]">
                  {GATEWAY_INDIA_JAPAN.pillarsLine}
                </p>
                <h3 className="text-2xl font-extrabold text-white">
                  {GATEWAY_INDIA_JAPAN.headline} (JLPT N5 to N3)
                </h3>
                <p className="text-sm text-[#F3EBD8]/85 leading-relaxed">
                  {GATEWAY_INDIA_JAPAN.description}{" "}
                  <strong className="text-[#FFD100]">
                    {GATEWAY_INDIA_JAPAN.motto}
                  </strong>
                </p>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                {GATEWAY_INDIA_JAPAN.levels.map((l) => (
                  <span
                    key={l.level}
                    className="rounded-xl bg-[#061024] border border-[#D4AF37]/40 px-3.5 py-2 text-xs font-extrabold text-[#FFD100]"
                  >
                    {l.level}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="rounded-3xl bg-gradient-to-r from-[#0F254A] to-[#163468] border border-[#D4AF37]/45 text-white p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-2xl">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-extrabold uppercase tracking-widest text-[#FFD100]">
                  Affordable Fees · 1 FREE Demo Class
                </p>
                <h3 className="text-2xl sm:text-3xl font-extrabold">
                  Ready to Experience Hari Sensei’s Teaching?
                </h3>
                <p className="text-sm text-[#F3EBD8]/85">
                  Book your complimentary demo session first — evaluate the
                  teaching clarity, study materials, and batch schedule before
                  enrolling.
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#FFD100] hover:brightness-105 text-[#061024] px-6 py-4 text-sm font-extrabold shadow-lg transition-all shrink-0"
              >
                <BookOpen className="w-4 h-4" /> Book Your 1 FREE Demo{" "}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
