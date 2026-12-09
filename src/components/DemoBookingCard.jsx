import React, { useState } from "react";
import { MessageCircle, CheckCircle2, Sparkles, Clock } from "lucide-react";
import { CONTACTS } from "../data/schoolData";

export default function DemoBookingCard({ compact = false }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    region: "india",
    mode: "Online",
    schedule: "Weekend Batch (2 Days/Wk)",
    goal: "JLPT N5 & Spoken Japanese",
  });
  const [submitted, setSubmitted] = useState(false);

  const selectedContact =
    form.region === "malaysia" ? CONTACTS.malaysia : CONTACTS.india;

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = [
      `Hello Hari Sensei!`,
      `I would like to book my 1 FREE Demo Class at Chikara Online Japanese School.`,
      `• Name: ${form.name || "Learner"}`,
      `• Phone: ${form.phone || "Not specified"}`,
      `• Preferred Mode: ${form.mode}`,
      `• Batch Preference: ${form.schedule}`,
      `• Learning Goal: ${form.goal}`,
    ].join("\n");

    const url = `https://wa.me/${selectedContact.whatsapp}?text=${encodeURIComponent(
      message
    )}`;
    setSubmitted(true);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="rounded-3xl bg-[#0F254A] border border-[#D4AF37]/35 shadow-2xl overflow-hidden text-[#FAF4E8]">
      <div className="bg-gradient-to-r from-[#071329] to-[#132E5B] px-6 py-5 text-white flex items-center justify-between gap-3 border-b border-[#D4AF37]/30">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#FFD100]">
            <Sparkles className="w-3.5 h-3.5" /> Complimentary Trial Session
          </span>
          <h3 className="text-lg sm:text-xl font-extrabold mt-0.5">
            Reserve Your 1 FREE Demo Class
          </h3>
        </div>
        <div className="w-11 h-11 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center font-serif-jp text-xl font-bold text-[#FFD100]">
          体験
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-6 sm:p-7 space-y-4">
        <div className={compact ? "space-y-4" : "grid grid-cols-1 sm:grid-cols-2 gap-4"}>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wide text-[#F3EBD8]/80 mb-1.5">
              Your Full Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Karthik / Aiman"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#071329]/80 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#FFD100] focus:outline-none focus:ring-2 focus:ring-[#FFD100]/20 transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wide text-[#F3EBD8]/80 mb-1.5">
              WhatsApp / Phone Number *
            </label>
            <input
              type="tel"
              required
              placeholder="+91 ... or +60 ..."
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#071329]/80 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#FFD100] focus:outline-none focus:ring-2 focus:ring-[#FFD100]/20 transition-all"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wide text-[#F3EBD8]/80 mb-1.5">
              Connect With Desk
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: "india", label: "India Desk" },
                { id: "malaysia", label: "Malaysia Desk" },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setForm({ ...form, region: opt.id })}
                  className={`rounded-xl px-3 py-2.5 text-xs font-bold border transition-all cursor-pointer ${
                    form.region === opt.id
                      ? "bg-[#D4AF37] text-[#061024] border-[#D4AF37] shadow-xs"
                      : "bg-[#071329]/70 text-[#F3EBD8]/80 border-[#D4AF37]/20 hover:border-[#D4AF37]/50"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wide text-[#F3EBD8]/80 mb-1.5">
              Preferred Class Mode
            </label>
            <div className="grid grid-cols-2 gap-2">
              {["Online", "Offline"].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setForm({ ...form, mode: m })}
                  className={`rounded-xl px-3 py-2.5 text-xs font-bold border transition-all cursor-pointer ${
                    form.mode === m
                      ? "bg-[#C41E24] text-white border-[#C41E24] shadow-xs"
                      : "bg-[#071329]/70 text-[#F3EBD8]/80 border-[#D4AF37]/20 hover:border-[#C41E24]/60"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wide text-[#F3EBD8]/80 mb-1.5">
              Preferred Schedule
            </label>
            <select
              value={form.schedule}
              onChange={(e) => setForm({ ...form, schedule: e.target.value })}
              className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#071329] px-3.5 py-2.5 text-sm text-white focus:border-[#FFD100] focus:outline-none"
            >
              <option>Weekend Batch (2 Days/Wk)</option>
              <option>Weekday Evening (2 Days/Wk)</option>
              <option>Flexible — Discuss on Call</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wide text-[#F3EBD8]/80 mb-1.5">
              Primary Goal
            </label>
            <select
              value={form.goal}
              onChange={(e) => setForm({ ...form, goal: e.target.value })}
              className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#071329] px-3.5 py-2.5 text-sm text-white focus:border-[#FFD100] focus:outline-none"
            >
              <option>JLPT N5 &amp; Spoken Japanese</option>
              <option>IT / Japan Job Interview Preparation</option>
              <option>Workplace &amp; Client Japanese Communication</option>
              <option>Beginner — Starting from Zero (Hiragana/Katakana)</option>
              <option>Corporate / Team Japanese Training</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#FFD100] hover:brightness-105 text-[#061024] px-5 py-3.5 text-sm font-extrabold shadow-lg transition-all cursor-pointer"
        >
          <MessageCircle className="w-4 h-4" />
          Request 1 FREE Demo via WhatsApp ({selectedContact.country})
        </button>

        <div className="flex items-center justify-center gap-2 text-[11px] font-medium text-[#F3EBD8]/70 pt-1">
          <Clock className="w-3.5 h-3.5 text-[#FFD100]" />
          <span>No commitment required · Affordable fees shared after demo</span>
        </div>

        {submitted && (
          <div className="flex items-start gap-2 rounded-xl bg-emerald-950/70 border border-emerald-500/40 p-3 text-xs text-emerald-200">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <p>
              WhatsApp chat opened for{" "}
              <strong>
                {selectedContact.country} ({selectedContact.display})
              </strong>
              . If it didn’t open automatically, you can call or message directly!
            </p>
          </div>
        )}
      </form>
    </div>
  );
}
