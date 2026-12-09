import React from "react";
import { Link } from "react-router-dom";
import {
  Briefcase,
  Cpu,
  Users,
  GraduationCap,
  Award,
  TrainFront,
  Globe2,
  Languages,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { WHY_JAPAN, WHY_CHIKARATECH } from "../data/schoolData";
import Reveal from "./Reveal";

const REASON_ICONS = [
  Briefcase,
  Cpu,
  Users,
  GraduationCap,
  Award,
  TrainFront,
  Globe2,
  Languages,
];

export default function WhyJapanSection() {
  return (
    <section className="py-16 lg:py-20 bg-silk-seigaiha text-[#0B1D3A] border-b border-[#D4AF37]/35">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <Reveal>
          <div className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#C41E24] px-3.5 py-1 text-xs font-extrabold uppercase tracking-widest text-white shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#FFD100]" />{" "}
              {WHY_JAPAN.eyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1D3A] leading-tight">
              {WHY_JAPAN.headline}
            </h2>
            <p className="text-sm sm:text-base text-[#0B1D3A]/85 leading-relaxed">
              {WHY_JAPAN.intro}
            </p>
          </div>
        </Reveal>

        {/* 8 WHY JAPAN CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WHY_JAPAN.reasons.map((item, idx) => {
            const Icon = REASON_ICONS[idx % REASON_ICONS.length];
            return (
              <Reveal key={item.num} delay={idx * 40}>
                <div className="h-full rounded-2xl bg-[#FAF4E8] border border-[#D4AF37]/45 p-5 sm:p-6 shadow-sm hover:shadow-xl hover:-translate-y-0.5 hover:border-[#C41E24]/50 transition-all flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="p-2.5 rounded-xl bg-[#0B1D3A] text-[#FFD100]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-extrabold text-[#C41E24] bg-[#EFE5D0] border border-[#D4AF37]/40 px-2.5 py-1 rounded-full">
                        {item.num}
                      </span>
                    </div>
                    <h3 className="text-base font-extrabold text-[#0B1D3A]">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#0B1D3A]/80 mt-2 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* WHY LEARN JAPANESE WITH CHIKARATECH */}
        <Reveal>
          <div className="rounded-3xl bg-gradient-to-br from-[#071329] via-[#0B1D3A] to-[#11274D] border-2 border-[#D4AF37]/45 text-white p-7 sm:p-10 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <span className="inline-block rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#FFD100]">
                  ChikaraTech Advantage
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  {WHY_CHIKARATECH.title}
                </h3>
                <p className="text-sm sm:text-base text-[#F3EBD8]/85">
                  {WHY_CHIKARATECH.intro}
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {WHY_CHIKARATECH.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 rounded-xl bg-[#0F254A]/90 border border-[#D4AF37]/25 px-3.5 py-3 text-xs sm:text-sm font-semibold text-[#FAF4E8]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#FFD100] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-[#061024]/90 border border-[#D4AF37]/35 p-6 sm:p-7 space-y-4">
                <p className="font-serif-jp text-xs font-bold tracking-widest text-[#FFD100] uppercase">
                  将来のチャンス・日本へ
                </p>
                <h4 className="text-2xl font-extrabold text-[#FFD100] leading-snug">
                  {WHY_CHIKARATECH.closingHeadline}
                </h4>
                <p className="text-sm font-bold text-white">
                  {WHY_CHIKARATECH.closingSub}
                </p>
                <p className="text-xs sm:text-sm text-[#F3EBD8]/80 leading-relaxed">
                  {WHY_CHIKARATECH.closingMotto}
                </p>
                <div className="pt-2">
                  <Link
                    to="/contact"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#FFD100] hover:brightness-105 text-[#061024] px-5 py-3.5 text-sm font-extrabold shadow-lg transition-all"
                  >
                    Book 1 FREE Demo Class <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
