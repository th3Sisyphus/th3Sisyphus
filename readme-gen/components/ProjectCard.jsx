import React from "react";
import { theme } from "../config.js";

export function ProjectCard({ project, index }) {
  const badgeColor =
    project.category === "AI & Game Dev" ? theme.crimson : theme.amber;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "414px",
        height: "152px",
        boxSizing: "border-box",
        padding: "15px 18px 15px 20px",
        background: "transparent",
        fontFamily: "Inter",
      }}
    >
      {/* Top row: Index + Category + External link icon */}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <span
            style={{
              fontFamily: "JetBrains Mono",
              fontSize: "10.5px",
              color: theme.textMuted,
            }}
          >
            {`PROJECT 0${index + 1}`}
          </span>
          <div
            style={{
              display: "flex",
              padding: "2px 8px",
              borderRadius: "6px",
              background: "rgba(21, 24, 34, 0.92)",
              border: `1px solid ${badgeColor}`,
              fontFamily: "JetBrains Mono",
              fontSize: "9.5px",
              color: theme.textSecondary,
            }}
          >
            {project.category}
          </div>
        </div>

        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <path
            d="M7 17L17 7M17 7H9M17 7V15"
            stroke="#9ca3af"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Middle: Title + concise subtitle */}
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
            fontSize: "20px",
            fontWeight: 700,
            color: theme.textPrimary,
            letterSpacing: "-0.4px",
          }}
        >
          {project.title}
        </div>
        <div
          style={{
            display: "flex",
            fontFamily: "Inter",
            fontSize: "12px",
            color: theme.textSecondary,
          }}
        >
          {project.subtitle}
        </div>
      </div>

      {/* Bottom: Tech pills */}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: "7px",
        }}
      >
        {project.tech.map((t) => (
          <div
            key={t}
            style={{
              display: "flex",
              padding: "4px 9px",
              borderRadius: "6px",
              background: "rgba(21, 24, 35, 0.92)",
              border: `1px solid ${theme.border}`,
              fontFamily: "JetBrains Mono",
              fontSize: "10px",
              color: theme.textSecondary,
            }}
          >
            {t}
          </div>
        ))}
      </div>
    </div>
  );
}
