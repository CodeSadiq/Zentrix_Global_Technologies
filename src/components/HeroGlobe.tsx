import React from "react";
import { BrandMark } from "./BrandLogo";

export function HeroGlobe() {
  return (
    <div className="mx-auto w-full max-w-[300px] pt-1 animate-globe-float sm:max-w-[400px] lg:max-w-[540px]">
      <svg
        viewBox="0 -35 520 510"
        role="img"
        aria-label="Digital globe with the Zentrix Z logo"
        className="w-full overflow-visible"
      >
        <defs>
          <radialGradient id="gentrix-sph" cx=".34" cy=".28">
            <stop offset="0%" stopColor="#3b9aff" />
            <stop offset="48%" stopColor="#0c2f7a" />
            <stop offset="100%" stopColor="#050B18" />
          </radialGradient>
          <linearGradient id="gentrix-rg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#00C8FF" />
            <stop offset="50%" stopColor="#176BFF" />
            <stop offset="100%" stopColor="#874BFF" />
          </linearGradient>
          <linearGradient id="gentrix-rg2" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#874BFF" />
            <stop offset="100%" stopColor="#00C8FF" />
          </linearGradient>
          <radialGradient id="gentrix-plat" cx=".5" cy=".5">
            <stop offset="0%" stopColor="#176BFF" stopOpacity=".75" />
            <stop offset="60%" stopColor="#874BFF" stopOpacity=".22" />
            <stop offset="100%" stopColor="#874BFF" stopOpacity="0" />
          </radialGradient>
          <clipPath id="gentrix-clip">
            <circle cx="260" cy="220" r="142" />
          </clipPath>
        </defs>

        {/* Illuminated circular platform */}
        <ellipse cx="260" cy="408" rx="205" ry="38" fill="url(#gentrix-plat)" />
        <ellipse
          cx="260"
          cy="404"
          rx="156"
          ry="26"
          fill="none"
          stroke="url(#gentrix-rg)"
          strokeWidth="2.5"
        />
        <ellipse
          cx="260"
          cy="396"
          rx="112"
          ry="18"
          fill="none"
          stroke="#00C8FF"
          strokeOpacity=".55"
          strokeWidth="1.2"
        />

        {/* Ambient glow + outer halo + sphere */}
        <circle cx="260" cy="220" r="168" fill="#176BFF" opacity=".1" />
        <circle
          cx="260"
          cy="220"
          r="152"
          fill="none"
          stroke="url(#gentrix-rg)"
          strokeOpacity=".22"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <circle cx="260" cy="220" r="142" fill="url(#gentrix-sph)" />

        {/* Digital world meridians, parallels & connected nodes */}
        <g
          clipPath="url(#gentrix-clip)"
          fill="none"
          stroke="#00C8FF"
          strokeOpacity=".45"
          strokeWidth="1"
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
            strokeOpacity=".24"
          />
          <g fill="#00C8FF" stroke="none" opacity=".9">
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
            strokeOpacity=".45"
          />
          <path
            d="M205 158L225 210L342 248M225 210L192 264"
            stroke="#874BFF"
            strokeOpacity=".45"
          />
        </g>

        {/* Sphere rim */}
        <circle
          cx="260"
          cy="220"
          r="142"
          fill="none"
          stroke="url(#gentrix-rg)"
          strokeOpacity=".65"
          strokeWidth="1.6"
        />

        {/* Center Zentrix Z Logo */}
        <g transform="translate(202 162)">
          <BrandMark size={116} />
        </g>

        {/* Primary Blue-Violet Orbital Ring */}
        <g className="animate-globe-ring" fill="none">
          <ellipse
            cx="260"
            cy="220"
            rx="236"
            ry="66"
            stroke="url(#gentrix-rg)"
            strokeWidth="2.4"
            transform="rotate(-20 260 220)"
          />
          <circle cx="46" cy="272" r="5" fill="#00C8FF" />
          <circle cx="474" cy="168" r="4" fill="#874BFF" />
        </g>

        {/* Secondary Violet-Cyan Orbital Ring */}
        <g className="animate-globe-ring-rev" fill="none">
          <ellipse
            cx="260"
            cy="220"
            rx="212"
            ry="52"
            stroke="url(#gentrix-rg2)"
            strokeOpacity=".78"
            strokeWidth="1.6"
            transform="rotate(16 260 220)"
          />
          <circle cx="464" cy="204" r="4.5" fill="#874BFF" />
          <circle cx="56" cy="236" r="3.5" fill="#00C8FF" />
        </g>

        {/* Subtle ambient particles */}
        <g fill="#00C8FF">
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
