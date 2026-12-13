import React from "react";
import { AboutCard } from "./AboutCard.jsx";
import { SideCard } from "./SideCard.jsx";

export function BentoIntroCard({ about, sideTop, sideBottom }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        width: "840px",
        height: "244px",
        gap: "12px",
        background: "transparent",
      }}
    >
      {/* Left main aurora card: 540x244 */}
      <div
        style={{
          display: "flex",
          width: "540px",
          height: "244px",
          background: "transparent",
        }}
      >
        <AboutCard about={about} />
      </div>

      {/* Right stacked cards: 288x116 + 12 gap + 288x116 = 288x244 */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "288px",
          height: "244px",
          gap: "12px",
          background: "transparent",
        }}
      >
        <div
          style={{
            display: "flex",
            width: "288px",
            height: "116px",
            background: "transparent",
          }}
        >
          <SideCard data={sideTop} kind="quest" />
        </div>
        <div
          style={{
            display: "flex",
            width: "288px",
            height: "116px",
            background: "transparent",
          }}
        >
          <SideCard data={sideBottom} kind="vibe" />
        </div>
      </div>
    </div>
  );
}
