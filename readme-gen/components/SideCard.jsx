import React from "react";
import { theme } from "../config.js";

function SideIcon({ kind }) {
  if (kind === "quest") {
    return (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="5" r="2.5" stroke="#e62429" strokeWidth="1.8" />
        <circle cx="6" cy="18" r="2.5" stroke="#f59e0b" strokeWidth="1.8" />
        <circle cx="18" cy="18" r="2.5" stroke="#f4f1ea" strokeWidth="1.8" />
        <path
          d="M12 7.5V12M12 12L6 15.5M12 12L18 15.5"
          stroke="#9ca3af"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
      <path
        d="M5 10H16V15C16 17.7614 13.7614 20 11 20H10C7.23858 20 5 17.7614 5 15V10Z"
        stroke="#f59e0b"
        strokeWidth="1.8"
      />
      <path
        d="M16 11H18C19.3807 11 20.5 12.1193 20.5 13.5C20.5 14.8807 19.3807 16 18 16H16"
        stroke="#f4f1ea"
        strokeWidth="1.8"
      />
      <path
        d="M8 6.5C8 5.2 9 4.8 9 3.5M12 6.5C12 5.2 13 4.8 13 3.5"
        stroke="#e62429"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SideCard({ data, kind }) {
  const accent = kind === "quest" ? theme.crimson : theme.amber;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "288px",
        height: "116px",
        boxSizing: "border-box",
        padding: "14px 18px",
        background: "transparent",
        fontFamily: "Inter",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "36px",
            height: "36px",
            borderRadius: "10px",
            background: "rgba(22, 25, 34, 0.9)",
            border: `1px solid ${theme.border}`,
          }}
        >
          <SideIcon kind={kind} />
        </div>

        <span
          style={{
            fontFamily: "JetBrains Mono",
            fontSize: "10px",
            fontWeight: 500,
            letterSpacing: "1.8px",
            color: accent,
          }}
        >
          {data.label}
        </span>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "2px",
        }}
      >
        <div
          style={{
            display: "flex",
            fontFamily: "Space Grotesk",
            fontSize: "17px",
            fontWeight: 700,
            color: theme.textPrimary,
            letterSpacing: "-0.3px",
          }}
        >
          {data.title}
        </div>
        <div
          style={{
            display: "flex",
            fontFamily: "JetBrains Mono",
            fontSize: "11px",
            color: theme.textSecondary,
          }}
        >
          {data.sub}
        </div>
      </div>
    </div>
  );
}
