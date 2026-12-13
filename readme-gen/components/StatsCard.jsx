import React from "react";
import { theme } from "../config.js";

function StatItem({ label, value, accent }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        flex: 1,
        height: "54px",
        boxSizing: "border-box",
        padding: "8px 10px",
        borderRadius: "9px",
        background: "rgba(21, 24, 34, 0.88)",
        border: `1px solid ${theme.border}`,
        gap: "2px",
      }}
    >
      <div
        style={{
          display: "flex",
          fontFamily: "JetBrains Mono",
          fontSize: "8.5px",
          letterSpacing: "1px",
          color: theme.textMuted,
        }}
      >
        {label}
      </div>
      <div
        style={{
          display: "flex",
          fontFamily: "Space Grotesk",
          fontSize: "18px",
          fontWeight: 700,
          color: accent || theme.textPrimary,
          letterSpacing: "-0.4px",
        }}
      >
        {String(value)}
      </div>
    </div>
  );
}

export function StatsCard({ stats }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "414px",
        height: "152px",
        boxSizing: "border-box",
        padding: "15px 18px",
        background: "transparent",
        fontFamily: "Inter",
      }}
    >
      {/* Header */}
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
            alignItems: "center",
            gap: "7px",
          }}
        >
          <div
            style={{
              width: "7px",
              height: "7px",
              borderRadius: "999px",
              background: theme.amber,
            }}
          />
          <span
            style={{
              fontFamily: "JetBrains Mono",
              fontSize: "10.5px",
              fontWeight: 500,
              letterSpacing: "1.8px",
              color: theme.textSecondary,
            }}
          >
            GITHUB PULSE
          </span>
        </div>

        <span
          style={{
            fontFamily: "JetBrains Mono",
            fontSize: "10px",
            color: theme.textMuted,
          }}
        >
          @{stats.username}
        </span>
      </div>

      {/* 4 compact metric tiles in 1 row */}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          gap: "8px",
        }}
      >
        <StatItem label="REPOS" value={stats.publicRepos} />
        <StatItem label="STARS" value={stats.totalStars} accent={theme.amber} />
        <StatItem
          label={stats.source === "graphql" ? "COMMITS" : "PUSHES"}
          value={stats.commitsYear}
          accent={theme.crimson}
        />
        <StatItem label="FOLLOWERS" value={stats.followers} />
      </div>

      {/* Top languages as equal monochrome badges (no level bar) */}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: "7px",
        }}
      >
        <span
          style={{
            fontFamily: "JetBrains Mono",
            fontSize: "9.5px",
            color: theme.textMuted,
            marginRight: "2px",
          }}
        >
          LANGS
        </span>
        {stats.topLanguages.slice(0, 4).map((lang) => (
          <div
            key={lang}
            style={{
              display: "flex",
              padding: "3px 8px",
              borderRadius: "6px",
              background: "#151822",
              border: `1px solid ${theme.border}`,
              fontFamily: "JetBrains Mono",
              fontSize: "9.5px",
              color: theme.textSecondary,
            }}
          >
            {lang}
          </div>
        ))}
      </div>
    </div>
  );
}
