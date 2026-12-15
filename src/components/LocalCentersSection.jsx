import React from "react";
import { Link } from "react-router-dom";
import { MapPin, ArrowRight, CheckCircle2, Globe } from "lucide-react";
import { LOCAL_CENTERS } from "../data/seoData";
import Reveal from "./Reveal";

export default function LocalCentersSection() {
  return (
    <section
      id="chennai-centers"
      className="py-16 lg:py-20 bg-[#061024] text-[#FAF4E8] border-b border-[#D4AF37]/25"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#C41E24]/25 border border-[#D4AF37]/40 px-3.5 py-1 text-xs font-extrabold uppercase tracking-widest text-[#FFD100]">
              <MapPin className="w-3.5 h-3.5" /> Offline &amp; Online Batches in Chennai
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#FAF4E8]">
              Japanese Language School in{" "}
              <span className="text-[#FFD100]">
                Medavakkam, Guindy &amp; Pallikaranai
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#F3EBD8]/80 leading-relaxed">
              Join classroom sessions serving South &amp; Central Chennai —{" "}
              <strong className="text-white">Medavakkam</strong>,{" "}
              <strong className="text-white">Guindy</strong>, and{" "}
              <strong className="text-white">Pallikaranai</strong> (plus nearby
              Velachery, OMR &amp; Tambaram) — or attend live interactive online
              classes from anywhere in India and Malaysia.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {LOCAL_CENTERS.map((center) => (
              <div
                key={center.slug}
                className="rounded-3xl bg-[#0F254A]/90 border border-[#D4AF37]/35 p-6 sm:p-7 flex flex-col justify-between shadow-xl hover:border-[#FFD100]/65 transition-all"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C41E24] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white">
                      <MapPin className="w-3 h-3 text-[#FFD100]" />
                      {center.area}
                    </span>
                    <span className="font-serif-jp text-xs font-bold text-[#FFD100]/90">
                      {center.kanjiTag}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-extrabold text-white">
                      Japanese Classes in {center.area}
                    </h3>
                    <p className="text-xs text-[#F3EBD8]/75 mt-2 leading-relaxed">
                      {center.corridorNote}
                    </p>
                  </div>

                  <ul className="space-y-2 text-xs text-[#F3EBD8]/90">
                    {center.highlights.slice(0, 3).map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#FFD100] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-1">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF37] mb-1.5">
                      Nearby Areas Served
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {center.nearbyAreas.slice(0, 5).map((area) => (
                        <span
                          key={area}
                          className="rounded-md bg-[#061024]/80 border border-[#D4AF37]/25 px-2 py-0.5 text-[11px] text-[#F3EBD8]/80"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-[#D4AF37]/20 flex items-center justify-between gap-3">
                  <Link
                    to={center.route}
                    className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#FFD100] hover:text-white transition-colors"
                  >
                    Explore {center.area} Batch <ArrowRight className="w-4 h-4" />
                  </Link>
                  <span className="inline-flex items-center gap-1 text-[11px] text-emerald-300 font-semibold">
                    <Globe className="w-3.5 h-3.5" /> 1 Free Demo
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
