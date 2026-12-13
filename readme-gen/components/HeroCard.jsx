import React from "react";
import { theme } from "../config.js";

export function HeroCard({ hero }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: "840px",
        height: "228px",
        boxSizing: "border-box",
        padding: "24px 32px",
        background: "transparent",
        fontFamily: "Inter",
        position: "relative",
      }}
    >
      {/* Top corner badge */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          position: "absolute",
          top: "18px",
          right: "22px",
          padding: "4px 10px",
          borderRadius: "999px",
          background: "rgba(21, 24, 34, 0.85)",
          border: `1px solid ${theme.border}`,
        }}
      >
        <div
          style={{
            width: "6px",
            height: "6px",
            borderRadius: "999px",
            background: theme.amber,
          }}
        />
        <span
          style={{
            fontFamily: "JetBrains Mono",
            fontSize: "10px",
            letterSpacing: "1.4px",
            color: theme.textSecondary,
          }}
        >
          {hero.location}
        </span>
      </div>

      {/* Main Name */}
      <div
        style={{
          display: "flex",
          fontFamily: "Space Grotesk",
          fontSize: "38px",
          fontWeight: 700,
          letterSpacing: "-0.8px",
          color: theme.textPrimary,
          textAlign: "center",
          lineHeight: 1.15,
        }}
      >
        {hero.name}
      </div>

      {/* Tracked Subtitle */}
      <div
        style={{
          display: "flex",
          marginTop: "12px",
          fontFamily: "JetBrains Mono",
          fontSize: "12px",
          fontWeight: 500,
          letterSpacing: "3px",
          color: theme.textSecondary,
        }}
      >
        {hero.subtitle}
      </div>

      {/* Pill Tags */}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: "10px",
          marginTop: "22px",
        }}
      >
        {hero.tags.map((tag, idx) => (
          <div
            key={tag}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              padding: "6px 14px",
              borderRadius: "8px",
              background: "rgba(20, 23, 32, 0.88)",
              border: `1px solid ${idx === 0 ? "rgba(230, 36, 41, 0.35)" : theme.border}`,
              fontFamily: "JetBrains Mono",
              fontSize: "11px",
              color: idx === 0 ? theme.textPrimary : theme.textSecondary,
            }}
          >
            {tag}
          </div>
        ))}
      </div>
    </div>
  );
}
