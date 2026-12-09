import React, { useState } from "react";
import { MessageCircle, X, Phone, Sparkles } from "lucide-react";
import { CONTACTS } from "../data/schoolData";

export default function WhatsAppConcierge() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-76 sm:w-80 rounded-2xl bg-[#0B1D3A] border border-[#D4AF37]/40 shadow-2xl overflow-hidden text-[#FAF4E8]">
          <div className="bg-[#061024] text-white px-4 py-3.5 flex items-center justify-between border-b border-[#D4AF37]/25">
            <div>
              <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#FFD100]">
                <Sparkles className="w-3 h-3" /> Instant Admissions Help
              </p>
              <h4 className="text-sm font-extrabold mt-0.5">
                Book 1 FREE Demo Class
              </h4>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-1 rounded-lg text-white/70 hover:text-white hover:bg-white/10 cursor-pointer"
              aria-label="Close quick chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 space-y-2.5 bg-[#091833]">
            <p className="text-xs text-[#F3EBD8]/80 leading-relaxed">
              Choose your preferred region to chat directly with Hari Sensei on
              WhatsApp:
            </p>
            {[CONTACTS.india, CONTACTS.malaysia].map((c) => (
              <div
                key={c.country}
                className="rounded-xl bg-[#0F254A] border border-[#D4AF37]/25 p-3 flex items-center justify-between gap-2"
              >
                <div>
                  <p className="text-xs font-extrabold text-white">
                    {c.country} Desk
                  </p>
                  <p className="text-[11px] font-semibold text-[#FFD100]/90">
                    {c.display}
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  {c.allowCall && (
                    <a
                      href={`tel:${c.tel}`}
                      className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
                      title={`Call ${c.country}`}
                    >
                      <Phone className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <a
                    href={`https://wa.me/${c.whatsapp}?text=${encodeURIComponent(
                      "Hello Hari Sensei! I would like to book the 1 FREE Demo Class at Chikara Online Japanese School."
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white px-2.5 py-1.5 text-[11px] font-bold transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" /> Chat
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="group inline-flex items-center justify-center sm:justify-start gap-2.5 rounded-full bg-gradient-to-r from-[#0B1D3A] to-[#132C56] hover:from-[#102952] hover:to-[#18386C] text-white w-13 h-13 sm:w-auto sm:h-auto sm:pl-4 sm:pr-5 sm:py-3 shadow-2xl border border-[#D4AF37]/50 transition-all hover:-translate-y-0.5 cursor-pointer"
        aria-label="Quick WhatsApp Demo Booking"
      >
        <span className="relative flex h-2.5 w-2.5 sm:h-3 sm:w-3 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 sm:h-3 sm:w-3 bg-emerald-500" />
        </span>
        <span className="hidden sm:inline text-xs sm:text-sm font-extrabold tracking-tight text-[#FAF4E8]">
          Free Demo · WhatsApp
        </span>
        <MessageCircle className="w-5 h-5 sm:w-4 sm:h-4 text-[#FFD100]" />
      </button>
    </div>
  );
}
