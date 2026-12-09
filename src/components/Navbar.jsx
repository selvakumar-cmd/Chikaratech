import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, Sparkles, Phone, MessageCircle } from "lucide-react";
import { HankoSeal } from "./SakuraAccent";
import { CONTACTS } from "../data/schoolData";

const NAV_ITEMS = [
  { to: "/", label: "Home" },
  { to: "/course", label: "N5 Course" },
  { to: "/why-japan", label: "Why Japan" },
  { to: "/trainer", label: "Trainer" },
  { to: "/services", label: "IT & Services" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#D4AF37]/25 bg-[#061024]/95 backdrop-blur-md shadow-lg">
      {/* Top royal announcement bar */}
      <div className="bg-[#040B18] border-b border-[#D4AF37]/15 text-white text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <p className="flex items-center gap-2 font-medium">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#C41E24] px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-white shadow-xs">
              <Sparkles className="w-3 h-3 text-[#FFD100]" /> 1 FREE DEMO CLASS
            </span>
            <span className="hidden sm:inline text-[#F3EBD8]/85">
              JLPT N5 Spoken Japanese · 4 Months · Online &amp; Offline
            </span>
          </p>
          <div className="flex items-center gap-4 text-[11px] sm:text-xs">
            <a
              href={`https://wa.me/${CONTACTS.malaysia.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-emerald-300 hover:underline font-semibold"
            >
              <MessageCircle className="w-3 h-3" /> MY: {CONTACTS.malaysia.display}
            </a>
            <a
              href={`tel:${CONTACTS.india.tel}`}
              className="inline-flex items-center gap-1 text-[#FFD100] hover:underline font-semibold"
            >
              <Phone className="w-3 h-3" /> IN: {CONTACTS.india.display}
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 group"
          >
            <HankoSeal className="w-10 h-10 text-xl ring-1 ring-[#D4AF37]/60 transition-transform group-hover:scale-105" />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg sm:text-xl font-extrabold tracking-tight text-[#FAF4E8]">
                  Chikara
                </span>
                <span className="hidden sm:inline-block text-[11px] font-bold uppercase tracking-widest text-[#FFD100] bg-[#D4AF37]/15 border border-[#D4AF37]/35 px-2 py-0.5 rounded-full">
                  JLPT N5
                </span>
              </div>
              <p className="text-[11px] text-[#F3EBD8]/70 font-medium -mt-0.5 whitespace-nowrap">
                ChikaraTech · Japanese School
              </p>
            </div>
          </Link>

          {/* Desktop links */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-all ${
                    isActive
                      ? "bg-[#D4AF37]/18 text-[#FFD100] border border-[#D4AF37]/45 shadow-xs"
                      : "text-[#FAF4E8]/80 hover:text-[#FFD100] hover:bg-white/5 border border-transparent"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#E5B842] hover:from-[#FFD100] hover:to-[#E5B842] px-4 py-2.5 text-sm font-extrabold text-[#061024] whitespace-nowrap shadow-md transition-all hover:-translate-y-0.5"
            >
              Book Free Demo
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center rounded-lg p-2 text-[#FAF4E8] hover:bg-white/10"
            aria-label="Toggle navigation menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {open && (
        <div className="lg:hidden border-t border-[#D4AF37]/20 bg-[#071329] px-4 py-4 space-y-2">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-2.5 rounded-lg text-sm font-semibold ${
                  isActive
                    ? "bg-[#D4AF37]/20 text-[#FFD100] border border-[#D4AF37]/40"
                    : "text-[#FAF4E8]/90 hover:bg-white/5"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="block text-center rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#E5B842] px-4 py-3 text-sm font-extrabold text-[#061024] shadow-sm mt-2"
          >
            Book Your 1 FREE Demo Class
          </Link>
        </div>
      )}
    </header>
  );
}
