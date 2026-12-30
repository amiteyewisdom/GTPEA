"use client";

import React from "react";
import SantaHat from "./SantaHat";

const SNOWFLAKES = [
  { left: "4%", size: 14, duration: 7, delay: 0 },
  { left: "12%", size: 10, duration: 9, delay: 1.2 },
  { left: "22%", size: 16, duration: 8, delay: 0.4 },
  { left: "33%", size: 11, duration: 10, delay: 2 },
  { left: "45%", size: 15, duration: 7.5, delay: 0.8 },
  { left: "56%", size: 10, duration: 9.5, delay: 1.6 },
  { left: "67%", size: 14, duration: 8.5, delay: 0.2 },
  { left: "78%", size: 12, duration: 10.5, delay: 2.4 },
  { left: "88%", size: 15, duration: 7, delay: 1 },
  { left: "95%", size: 11, duration: 9, delay: 0.6 },
];

// Festive site-wide greeting shown above dashboard content during the holidays.
// Colours follow the GTPEA brand palette (green + gold).
export default function ChristmasBanner() {
  return (
    <div
      className="xmas-banner relative mb-4 overflow-hidden rounded-2xl px-6 pb-5 pt-12 text-center"
      role="banner"
      aria-label="Merry Christmas message"
    >
      <style>{`
        .xmas-banner {
          background: linear-gradient(135deg, #14532d 0%, #2D7A4D 55%, #1e5a36 100%);
          border: 1px solid rgba(212, 175, 55, 0.6);
          box-shadow: 0 8px 24px rgba(20, 83, 45, 0.3);
        }
        .xmas-snow {
          position: absolute;
          top: -20px;
          color: rgba(255, 255, 255, 0.9);
          animation-name: xmas-fall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          pointer-events: none;
          user-select: none;
        }
        @keyframes xmas-fall {
          0% { transform: translateY(0) rotate(0deg); opacity: 0; }
          10% { opacity: 0.9; }
          90% { opacity: 0.7; }
          100% { transform: translateY(140px) rotate(360deg); opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .xmas-snow { animation: none; }
        }
      `}</style>

      {SNOWFLAKES.map((f, i) => (
        <span
          key={i}
          className="xmas-snow"
          style={{
            left: f.left,
            fontSize: f.size,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
          }}
          aria-hidden="true"
        >
          ❄
        </span>
      ))}

      <div className="relative">
        {/* Santa hat perched on the greeting */}
        <SantaHat
          style={{
            position: "absolute",
            top: -44,
            left: "50%",
            transform: "translateX(-50%)",
          }}
        />

        <h2
          className="text-2xl md:text-3xl font-extrabold tracking-wide"
          style={{
            color: "#FDE68A",
            textShadow: "0 2px 6px rgba(0,0,0,0.35)",
            fontFamily: "Georgia, 'Times New Roman', serif",
          }}
        >
          🎅 Merry Christmas 🎄
        </h2>
        <p className="mt-1 text-sm md:text-base font-medium" style={{ color: "#D9F99D" }}>
          Season&apos;s greetings from the GTPEA team — may your holidays be merry and bright! ✨
        </p>
      </div>
    </div>
  );
}
