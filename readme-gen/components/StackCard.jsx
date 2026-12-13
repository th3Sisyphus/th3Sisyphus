import React from "react";
import { theme } from "../config.js";

export function StackCard({ stack }) {
  const row1 = stack.slice(0, 6);
  const row2 = stack.slice(6, 12);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: "840px",
        height: "156px",
        boxSizing: "border-box",
        padding: "18px 28px",
        gap: "14px",
        background: "transparent",
        fontFamily: "Inter",
      }}
    >
      <div
        style={{
          display: "flex",
          fontFamily: "JetBrains Mono",
          fontSize: "10.5px",
          fontWeight: 500,
          letterSpacing: "3.2px",
          color: theme.textMuted,
        }}
      >
        STACK
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "10px",
        }}
      >
        {[row1, row2].map((row, rowIdx) => (
          <div
            key={rowIdx}
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
            }}
          >
            {row.map((item) => (
              <div
                key={item}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "7px 16px",
                  borderRadius: "9px",
                  background: "rgba(21, 24, 34, 0.92)",
                  border: `1px solid ${theme.border}`,
                  fontFamily: "Inter",
                  fontSize: "13px",
                  fontWeight: 500,
                  color: theme.textPrimary,
                }}
              >
                {item}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
