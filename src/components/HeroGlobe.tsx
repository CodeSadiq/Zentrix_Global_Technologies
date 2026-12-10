import React from "react";
import { BrandMark } from "./BrandLogo";

export function HeroGlobe() {
  return (
    <div className="mx-auto w-full max-w-[280px] pt-1 animate-globe-float sm:max-w-[350px] lg:max-w-[395px] xl:max-w-[420px]">
      <svg
        viewBox="0 -35 520 510"
        role="img"
        aria-label="Digital globe with the Zentrix Z logo"
        className="hero-globe-svg w-full overflow-visible"
      >
        <defs>
          {/* Dark Mode Gradients */}
          <radialGradient id="gentrix-sph-dark" cx=".34" cy=".28">
            <stop offset="0%" stopColor="#3b9aff" />
            <stop offset="48%" stopColor="#0c2f7a" />
            <stop offset="100%" stopColor="#050B18" />
          </radialGradient>
          <linearGradient id="gentrix-rg-dark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#00C8FF" />
            <stop offset="50%" stopColor="#176BFF" />
            <stop offset="100%" stopColor="#874BFF" />
          </linearGradient>
          <linearGradient id="gentrix-rg2-dark" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#874BFF" />
            <stop offset="100%" stopColor="#00C8FF" />
          </linearGradient>
          <radialGradient id="gentrix-plat-dark" cx=".5" cy=".5">
            <stop offset="0%" stopColor="#176BFF" stopOpacity=".75" />
            <stop offset="60%" stopColor="#874BFF" stopOpacity=".22" />
            <stop offset="100%" stopColor="#874BFF" stopOpacity="0" />
          </radialGradient>

          {/* Light Mode Rich Emerald-Sage Gradients */}
          <radialGradient id="gentrix-sph-light" cx=".32" cy=".28">
            <stop offset="0%" stopColor="#7BC0A6" />
            <stop offset="46%" stopColor="#397760" />
            <stop offset="100%" stopColor="#1B4234" />
          </radialGradient>
          <radialGradient id="gentrix-glow-light" cx=".5" cy=".5">
            <stop offset="0%" stopColor="#D7F4E9" stopOpacity=".45" />
            <stop offset="100%" stopColor="#397760" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="gentrix-rg-light" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#265443" />
            <stop offset="100%" stopColor="#4F8A73" />
          </linearGradient>
          <radialGradient id="gentrix-plat-light" cx=".5" cy=".5">
            <stop offset="0%" stopColor="#3F7A64" stopOpacity=".32" />
            <stop offset="65%" stopColor="#7BC0A6" stopOpacity=".14" />
            <stop offset="100%" stopColor="#5A8272" stopOpacity="0" />
          </radialGradient>

          <clipPath id="gentrix-clip">
            <circle cx="260" cy="220" r="142" />
          </clipPath>
        </defs>

        {/* Illuminated circular platform */}
        <g className="show-in-dark">
          <ellipse cx="260" cy="408" rx="205" ry="38" fill="url(#gentrix-plat-dark)" />
          <ellipse cx="260" cy="404" rx="156" ry="26" fill="none" stroke="url(#gentrix-rg-dark)" strokeWidth="2.5" />
          <ellipse cx="260" cy="396" rx="112" ry="18" fill="none" stroke="#00C8FF" strokeOpacity=".55" strokeWidth="1.2" />
          <circle cx="260" cy="220" r="168" fill="#176BFF" opacity=".1" />
          <circle cx="260" cy="220" r="152" fill="none" stroke="url(#gentrix-rg-dark)" strokeOpacity=".22" strokeWidth="1" strokeDasharray="4 6" />
          <circle cx="260" cy="220" r="142" fill="url(#gentrix-sph-dark)" />
        </g>

        <g className="show-in-light">
          <ellipse cx="260" cy="408" rx="212" ry="42" fill="url(#gentrix-plat-light)" />
          <ellipse cx="260" cy="404" rx="176" ry="29" fill="#F7F9F6" fillOpacity=".72" stroke="#FFFFFF" strokeWidth="1.5" />
          <ellipse cx="260" cy="401" rx="146" ry="23" fill="#D9EDE4" fillOpacity=".7" stroke="url(#gentrix-rg-light)" strokeWidth="2.4" strokeOpacity=".9" />
          <ellipse cx="260" cy="396" rx="108" ry="16" fill="none" stroke="#2F6652" strokeOpacity=".75" strokeWidth="1.6" />
          <ellipse cx="260" cy="392" rx="72" ry="10" fill="#7BC0A6" fillOpacity=".3" stroke="#FFFFFF" strokeOpacity=".8" strokeWidth="1.2" />
          <circle cx="260" cy="220" r="152" fill="none" stroke="#3F6B5C" strokeOpacity=".42" strokeWidth="1.2" strokeDasharray="4 6" />
          <circle cx="260" cy="220" r="142" fill="url(#gentrix-sph-light)" />
          <circle cx="215" cy="168" r="64" fill="url(#gentrix-glow-light)" />
        </g>

        {/* Digital world meridians, parallels & connected nodes */}
        <g
          clipPath="url(#gentrix-clip)"
          fill="none"
          stroke="var(--globe-inner)"
          strokeOpacity="var(--globe-inner-opacity)"
          strokeWidth="1.15"
        >
          <ellipse className="animate-globe-mer" cx="260" cy="220" rx="142" ry="142" />
          <ellipse
            className="animate-globe-mer"
            style={{ animationDelay: "-3.5s" }}
            cx="260"
            cy="220"
            rx="142"
            ry="142"
          />
          <ellipse
            className="animate-globe-mer"
            style={{ animationDelay: "-7s" }}
            cx="260"
            cy="220"
            rx="142"
            ry="142"
          />
          <ellipse
            className="animate-globe-mer"
            style={{ animationDelay: "-10.5s" }}
            cx="260"
            cy="220"
            rx="142"
            ry="142"
          />
          <path
            d="M118 148h284M118 184h284M118 220h284M118 256h284M118 292h284"
            strokeOpacity=".3"
          />
          <g fill="var(--globe-inner)" stroke="none" opacity=".95">
            <circle className="animate-twinkle" cx="205" cy="158" r="3" />
            <circle
              className="animate-twinkle"
              cx="308"
              cy="176"
              r="2.8"
              style={{ animationDelay: "-1s" }}
            />
            <circle
              className="animate-twinkle"
              cx="342"
              cy="248"
              r="3"
              style={{ animationDelay: "-2s" }}
            />
            <circle className="animate-twinkle" cx="192" cy="264" r="2.5" />
            <circle
              className="animate-twinkle"
              cx="274"
              cy="308"
              r="3"
              style={{ animationDelay: "-1.5s" }}
            />
            <circle
              className="animate-twinkle"
              cx="225"
              cy="210"
              r="2"
              style={{ animationDelay: "-0.7s" }}
            />
          </g>
          <path
            d="M205 158L308 176L342 248L274 308L192 264Z"
            strokeOpacity=".55"
          />
          <path
            d="M205 158L225 210L342 248M225 210L192 264"
            stroke="var(--globe-inner-alt)"
            strokeOpacity=".58"
          />
        </g>

        {/* Sphere rim */}
        <circle
          cx="260"
          cy="220"
          r="142"
          fill="none"
          stroke="var(--globe-rim)"
          strokeOpacity="var(--globe-rim-opacity)"
          strokeWidth="2"
        />

        {/* Center Zentrix Z Logo */}
        <g transform="translate(202 162)">
          <BrandMark size={116} lightVariant="cream" />
        </g>

        {/* Primary Orbital Ring */}
        <g className="animate-globe-ring" fill="none">
          <ellipse
            cx="260"
            cy="220"
            rx="236"
            ry="66"
            stroke="var(--globe-orbit-1)"
            strokeOpacity=".88"
            strokeWidth="2.4"
            transform="rotate(-20 260 220)"
          />
          <circle cx="46" cy="272" r="5" fill="var(--globe-dot-1)" />
          <circle cx="474" cy="168" r="4" fill="var(--globe-dot-2)" />
        </g>

        {/* Secondary Orbital Ring */}
        <g className="animate-globe-ring-rev" fill="none">
          <ellipse
            cx="260"
            cy="220"
            rx="212"
            ry="52"
            stroke="var(--globe-orbit-2)"
            strokeOpacity=".82"
            strokeWidth="1.8"
            transform="rotate(16 260 220)"
          />
          <circle cx="464" cy="204" r="4.5" fill="var(--globe-dot-2)" />
          <circle cx="56" cy="236" r="3.5" fill="var(--globe-dot-1)" />
        </g>

        {/* Subtle ambient particles */}
        <g fill="var(--globe-ambient)">
          <circle className="animate-twinkle" cx="62" cy="82" r="2.2" />
          <circle
            className="animate-twinkle"
            cx="458"
            cy="86"
            r="2.5"
            style={{ animationDelay: "-1s" }}
          />
          <circle
            className="animate-twinkle"
            cx="486"
            cy="332"
            r="2"
            style={{ animationDelay: "-2s" }}
          />
          <circle
            className="animate-twinkle"
            cx="36"
            cy="336"
            r="2.5"
            style={{ animationDelay: "-0.5s" }}
          />
        </g>
      </svg>
    </div>
  );
}
