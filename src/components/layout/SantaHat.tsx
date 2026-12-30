"use client";

import React from "react";

type SantaHatProps = {
  style?: React.CSSProperties;
};

// Little CSS-drawn Santa hat with a gentle wiggle. Self-contained styles so it
// can be dropped anywhere (login card, banners, etc.).
export default function SantaHat({ style }: SantaHatProps) {
  return (
    <div aria-hidden="true" style={{ width: 56, height: 40, ...style }}>
      <style>{`
        .santa-hat-wiggle {
          animation: santa-hat-wiggle 2.4s ease-in-out infinite;
          transform-origin: bottom center;
        }
        @keyframes santa-hat-wiggle {
          0%, 100% { transform: rotate(-6deg); }
          50% { transform: rotate(6deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          .santa-hat-wiggle { animation: none; }
        }
      `}</style>
      <div className="santa-hat-wiggle" style={{ position: "relative", width: "100%", height: "100%" }}>
        <div
          style={{
            position: "absolute",
            bottom: 6,
            left: "50%",
            transform: "translateX(-50%) rotate(-8deg)",
            width: 0,
            height: 0,
            borderLeft: "22px solid transparent",
            borderRight: "22px solid transparent",
            borderBottom: "30px solid #dc2626",
            filter: "drop-shadow(0 2px 2px rgba(0,0,0,0.25))",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: "50%",
            transform: "translateX(-50%) rotate(-8deg)",
            width: 48,
            height: 10,
            borderRadius: 999,
            background: "#f8fafc",
            boxShadow: "0 1px 2px rgba(0,0,0,0.2)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: -2,
            left: "50%",
            transform: "translateX(-50%) rotate(-8deg)",
            width: 14,
            height: 14,
            borderRadius: "50%",
            background: "#f8fafc",
            boxShadow: "0 1px 2px rgba(0,0,0,0.2)",
          }}
        />
      </div>
    </div>
  );
}
