import React from "react";
import { theme } from "../config.js";

function ContactIcon({ id, accent }) {
  if (id === "portfolio") {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke={accent} strokeWidth="1.8" />
        <path
          d="M3.5 12H20.5M12 3C14.5 5.5 15.8 8.7 15.8 12C15.8 15.3 14.5 18.5 12 21C9.5 18.5 8.2 15.3 8.2 12C8.2 8.7 9.5 5.5 12 3Z"
          stroke={accent}
          strokeWidth="1.6"
        />
      </svg>
    );
  }
  if (id === "linkedin") {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="4" stroke={accent} strokeWidth="1.8" />
        <path d="M8 11V16M8 8V8.1M12 16V11M12 13C12 11.5 16 11.3 16 13.5V16" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === "instagram") {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="5" stroke={accent} strokeWidth="1.8" />
        <circle cx="12" cy="12" r="4" stroke={accent} strokeWidth="1.8" />
        <circle cx="17.5" cy="6.5" r="1" fill={accent} />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="5" width="18" height="14" rx="3" stroke={accent} strokeWidth="1.8" />
      <path d="M4 7L12 13L20 7" stroke={accent} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ContactPill({ contact }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: "9px",
        width: "156px",
        height: "42px",
        boxSizing: "border-box",
        padding: "0 14px",
        background: "transparent",
        fontFamily: "Inter",
      }}
    >
      <ContactIcon id={contact.id} accent={contact.accent} />
      <span
        style={{
          fontFamily: "Inter",
          fontSize: "13px",
          fontWeight: 500,
          color: theme.textPrimary,
        }}
      >
        {contact.label}
      </span>
    </div>
  );
}
