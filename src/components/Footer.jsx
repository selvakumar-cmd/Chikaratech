import React from "react";
import { Link } from "react-router-dom";
import { Phone, MessageCircle, Megaphone, ArrowUpRight } from "lucide-react";
import { HankoSeal } from "./SakuraAccent";
import { CONTACTS, SCHOOL_INFO } from "../data/schoolData";

export default function Footer() {
  return (
    <footer className="bg-[#040B18] text-[#FAF4E8] border-t-2 border-[#D4AF37]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {/* Top Motto Banner */}
        <div className="rounded-2xl bg-gradient-to-r from-[#0B1D3A] to-[#122A52] border border-[#D4AF37]/30 p-6 sm:p-8 mb-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-xl">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-[#C41E24]/25 border border-[#D4AF37]/35 text-[#FFD100] shrink-0">
              <Megaphone className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#FFD100]">
                {SCHOOL_INFO.subTaglineJp}
              </p>
              <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white mt-1">
                {SCHOOL_INFO.footerMotto}
              </h3>
              <p className="text-sm text-[#F3EBD8]/75 mt-1">
                Join our 4-month JLPT N5 Spoken Course with 1 FREE Demo Class.
              </p>
            </div>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#FFD100] text-[#061024] px-6 py-3 text-sm font-extrabold hover:brightness-105 transition-all shrink-0 shadow-md"
          >
            Book 1 FREE Demo Class <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <HankoSeal className="w-11 h-11 text-2xl ring-1 ring-[#D4AF37]/50" />
              <div>
                <h4 className="text-lg font-extrabold text-white">
                  {SCHOOL_INFO.name}
                </h4>
                <p className="text-xs text-[#D4AF37]">
                  {SCHOOL_INFO.kanjiMark} · {SCHOOL_INFO.kanjiMeaning}
                </p>
              </div>
            </div>
            <p className="text-sm text-[#F3EBD8]/75 leading-relaxed">
              Practical Japanese language training led by{" "}
              <strong className="text-white">Harishankar (Hari)</strong> — a
              Japanese Bilingual IT Professional with 13+ years of Japanese
              client &amp; Japan workplace experience.
            </p>
            <p className="text-xs font-semibold text-[#FFD100]">
              Online &amp; Offline (Medavakkam, Guindy &amp; Pallikaranai, Chennai) · 1 FREE Demo Class
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <Link
                to="/japanese-school-medavakkam"
                className="text-[11px] text-[#F3EBD8]/75 hover:text-[#FFD100] underline underline-offset-2"
              >
                Medavakkam
              </Link>
              <span className="text-[#D4AF37]/50">·</span>
              <Link
                to="/japanese-school-guindy"
                className="text-[11px] text-[#F3EBD8]/75 hover:text-[#FFD100] underline underline-offset-2"
              >
                Guindy
              </Link>
              <span className="text-[#D4AF37]/50">·</span>
              <Link
                to="/japanese-school-pallikaranai"
                className="text-[11px] text-[#F3EBD8]/75 hover:text-[#FFD100] underline underline-offset-2"
              >
                Pallikaranai
              </Link>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
              Explore
            </h5>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-[#F3EBD8]/80 hover:text-[#FFD100] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/course" className="text-[#F3EBD8]/80 hover:text-[#FFD100] transition-colors">
                  JLPT N5 Spoken Course
                </Link>
              </li>
              <li>
                <Link to="/why-japan" className="text-[#F3EBD8]/80 hover:text-[#FFD100] transition-colors">
                  Why Japan &amp; ChikaraTech
                </Link>
              </li>
              <li>
                <Link to="/trainer" className="text-[#F3EBD8]/80 hover:text-[#FFD100] transition-colors">
                  Trainer — Harishankar
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-[#F3EBD8]/80 hover:text-[#FFD100] transition-colors">
                  IT &amp; Bilingual Services
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-[#F3EBD8]/80 hover:text-[#FFD100] transition-colors">
                  Book Free Demo &amp; Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contacts */}
          <div className="md:col-span-5 space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
              Admissions &amp; Demo Class Contacts
            </h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[CONTACTS.malaysia, CONTACTS.india].map((c) => (
                <div
                  key={c.country}
                  className="rounded-xl bg-[#0B1D3A]/80 border border-[#D4AF37]/25 p-4 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#FFD100]">
                      {c.country}
                    </span>
                    <span className="text-[11px] text-[#F3EBD8]/60">{c.timezoneHint}</span>
                  </div>
                  {c.allowCall ? (
                    <a
                      href={`tel:${c.tel}`}
                      className="flex items-center gap-2 text-sm font-bold text-white hover:text-[#FFD100]"
                    >
                      <Phone className="w-4 h-4 text-[#C41E24]" />
                      {c.display}
                    </a>
                  ) : (
                    <p className="flex items-center gap-2 text-sm font-bold text-white">
                      <MessageCircle className="w-4 h-4 text-emerald-400" />
                      {c.display}
                    </p>
                  )}
                  <a
                    href={`https://wa.me/${c.whatsapp}?text=${encodeURIComponent(
                      "Hello Hari Sensei! I would like to book the 1 FREE Demo Class for the JLPT N5 Japanese Course at Chikara Online Japanese School."
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300 hover:text-emerald-200"
                  >
                    <MessageCircle className="w-3.5 h-3.5" /> Chat on WhatsApp
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#D4AF37]/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#F3EBD8]/55">
          <p>
            © {new Date().getFullYear()} ChikaraTech · {SCHOOL_INFO.name}. All rights reserved.
          </p>
          <p>
            Learn Japanese for Life, Work &amp; Success · Built by{" "}
            <a
              href="https://harringtonstudio.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FFD100]/90 hover:text-[#FFD100] font-semibold underline underline-offset-2 transition-colors"
            >
              Harrington Studio
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
