import React from "react";
import WhyJapanSection from "../components/WhyJapanSection";
import SeoHead from "../components/SeoHead";
import { GATEWAY_INDIA_JAPAN } from "../data/schoolData";
import { getBreadcrumbJsonLd } from "../data/seoData";

export default function WhyJapanPage() {
  return (
    <div>
      <SeoHead
        path="/why-japan"
        jsonLd={[
          getBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Why Japan", path: "/why-japan" },
          ]),
        ]}
      />
      <section className="bg-royal-seigaiha bg-royal-glow text-white py-12 lg:py-16 border-b-2 border-[#D4AF37]/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl space-y-3">
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#FFD100]">
            {GATEWAY_INDIA_JAPAN.pillarsLine}
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            {GATEWAY_INDIA_JAPAN.headline}
          </h1>
          <p className="text-sm sm:text-base text-[#F3EBD8]/85">
            {GATEWAY_INDIA_JAPAN.motto}
          </p>
        </div>
      </section>
      <WhyJapanSection />
    </div>
  );
}
