import React from "react";

/**
 * Monogram: a designed "profile card" that serves as a profile picture.
 * Kushpreet can swap this for a real photo by replacing the JSX with
 * <img src={...} alt="Kushpreet Singh" />.
 */
export default function Monogram() {
  return (
    <svg
      className="monogram"
      viewBox="0 0 360 460"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Kushpreet Singh — portrait mark"
    >
      {/* Card background */}
      <rect
        x="0"
        y="0"
        width="360"
        height="460"
        rx="4"
        fill="#C44D2E"
      />

      {/* Inner frame */}
      <rect
        x="14"
        y="14"
        width="332"
        height="432"
        rx="2"
        fill="none"
        stroke="#F5EFE3"
        strokeOpacity="0.35"
        strokeWidth="1"
      />

      {/* Top label */}
      <g fill="#F5EFE3" fillOpacity="0.85">
        <text
          x="34"
          y="46"
          fontFamily="'JetBrains Mono', ui-monospace, monospace"
          fontSize="10"
          letterSpacing="1.8"
        >
          PORTRAIT · N° 01
        </text>
        <line
          x1="34"
          y1="58"
          x2="326"
          y2="58"
          stroke="#F5EFE3"
          strokeOpacity="0.3"
          strokeWidth="0.75"
        />
      </g>

      {/* Monogram — large serif italic "Ks" */}
      <g>
        <text
          x="180"
          y="286"
          fontFamily="Fraunces, Georgia, serif"
          fontSize="260"
          fontStyle="italic"
          fontWeight="500"
          fill="#F5EFE3"
          textAnchor="middle"
          letterSpacing="-10"
        >
          Ks
        </text>
      </g>

      {/* Decorative asterisk / star mark */}
      <g transform="translate(296, 116)" fill="#F5EFE3" fillOpacity="0.55">
        <path d="M0 -10 L1.8 -3 L9 -3 L3.2 1.4 L5.2 8.5 L0 4.2 L-5.2 8.5 L-3.2 1.4 L-9 -3 L-1.8 -3 Z" />
      </g>

      {/* Bottom caption */}
      <g fill="#F5EFE3" fillOpacity="0.9">
        <line
          x1="34"
          y1="390"
          x2="326"
          y2="390"
          stroke="#F5EFE3"
          strokeOpacity="0.3"
          strokeWidth="0.75"
        />
        <text
          x="34"
          y="414"
          fontFamily="Fraunces, Georgia, serif"
          fontStyle="italic"
          fontSize="18"
          fontWeight="500"
        >
          Kushpreet Singh
        </text>
        <text
          x="326"
          y="414"
          fontFamily="'JetBrains Mono', ui-monospace, monospace"
          fontSize="10"
          letterSpacing="1.4"
          textAnchor="end"
        >
          EST. 2005
        </text>
        <text
          x="34"
          y="432"
          fontFamily="'JetBrains Mono', ui-monospace, monospace"
          fontSize="9"
          letterSpacing="1.4"
          fillOpacity="0.7"
        >
          HYDERABAD · IN
        </text>
        <text
          x="326"
          y="432"
          fontFamily="'JetBrains Mono', ui-monospace, monospace"
          fontSize="9"
          letterSpacing="1.4"
          fillOpacity="0.7"
          textAnchor="end"
        >
          C/O MU
        </text>
      </g>
    </svg>
  );
}
