import React from "react";

export function HankoSeal({ className = "w-10 h-10" }) {
  return (
    <div
      className={`inline-flex items-center justify-center rounded-xl bg-[#C41E24] text-white font-serif-jp font-bold shadow-sm border-2 border-[#9E151A] select-none ${className}`}
      aria-hidden="true"
    >
      <span className="leading-none">力</span>
    </div>
  );
}

export function SakuraBlossom({ className = "w-6 h-6 text-[#F4A7B9]" }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M32 28c-2-10-10-18-10-18s4-4 10-2c6-2 10 2 10 2s-8 8-10 18z" />
      <path
        d="M32 28c-2-10-10-18-10-18s4-4 10-2c6-2 10 2 10 2s-8 8-10 18z"
        transform="rotate(72 32 32)"
      />
      <path
        d="M32 28c-2-10-10-18-10-18s4-4 10-2c6-2 10 2 10 2s-8 8-10 18z"
        transform="rotate(144 32 32)"
      />
      <path
        d="M32 28c-2-10-10-18-10-18s4-4 10-2c6-2 10 2 10 2s-8 8-10 18z"
        transform="rotate(216 32 32)"
      />
      <path
        d="M32 28c-2-10-10-18-10-18s4-4 10-2c6-2 10 2 10 2s-8 8-10 18z"
        transform="rotate(288 32 32)"
      />
      <circle cx="32" cy="32" r="4" fill="#C41E24" />
    </svg>
  );
}

export function ChochinLantern({ className = "w-8 h-12" }) {
  return (
    <svg viewBox="0 0 48 76" fill="none" className={className} aria-hidden="true">
      <line x1="24" y1="0" x2="24" y2="10" stroke="#0B1D3A" strokeWidth="2.5" />
      <rect x="15" y="10" width="18" height="5" rx="2" fill="#0B1D3A" />
      <ellipse cx="24" cy="37" rx="16" ry="23" fill="#FFF7E2" stroke="#0B1D3A" strokeWidth="2" />
      <path d="M9 27C18 30 30 30 39 27" stroke="#E5D5B5" strokeWidth="1.2" />
      <path d="M8 37C18 40 30 40 40 37" stroke="#E5D5B5" strokeWidth="1.2" />
      <path d="M9 47C18 50 30 50 39 47" stroke="#E5D5B5" strokeWidth="1.2" />
      <text
        x="24"
        y="34"
        textAnchor="middle"
        fill="#0B1D3A"
        fontSize="10"
        fontWeight="700"
        fontFamily="Noto Sans JP, sans-serif"
      >
        日
      </text>
      <text
        x="24"
        y="46"
        textAnchor="middle"
        fill="#C41E24"
        fontSize="10"
        fontWeight="700"
        fontFamily="Noto Sans JP, sans-serif"
      >
        本
      </text>
      <rect x="16" y="59" width="16" height="5" rx="2" fill="#0B1D3A" />
      <line x1="24" y1="64" x2="24" y2="74" stroke="#C41E24" strokeWidth="2" />
    </svg>
  );
}
