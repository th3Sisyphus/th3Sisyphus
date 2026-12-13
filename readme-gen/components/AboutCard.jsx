import React from "react";
import { theme } from "../config.js";

export function AboutCard({ about }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "540px",
        height: "244px",
        boxSizing: "border-box",
        padding: "26px 30px",
        background: "transparent",
        fontFamily: "Inter",
      }}
    >
      {/* Eyebrow */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <div
          style={{
            width: "8px",
            height: "8px",
            borderRadius: "2px",
            background: theme.crimson,
          }}
        />
        <span
          style={{
            fontFamily: "JetBrains Mono",
            fontSize: "11px",
            fontWeight: 500,
            letterSpacing: "2px",
            color: theme.textSecondary,
          }}
        >
          {about.eyebrow}
        </span>
      </div>

      {/* Main Statement */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "4px",
        }}
      >
        <div
          style={{
            display: "flex",
            fontFamily: "Space Grotesk",
            fontSize: "30px",
            fontWeight: 700,
            letterSpacing: "-0.7px",
            lineHeight: 1.18,
            color: theme.textPrimary,
          }}
        >
          {about.headlineLine1}
        </div>
        <div
          style={{
            display: "flex",
            fontFamily: "Space Grotesk",
            fontSize: "30px",
            fontWeight: 700,
            letterSpacing: "-0.7px",
            lineHeight: 1.18,
            color: "#e2dfd7",
          }}
        >
          {about.headlineLine2}
        </div>
      </div>

      {/* Subtext */}
      <div
        style={{
          display: "flex",
          fontFamily: "JetBrains Mono",
          fontSize: "11.5px",
          color: theme.textSecondary,
          letterSpacing: "0.2px",
        }}
      >
        {about.subtext}
      </div>
    </div>
  );
}
