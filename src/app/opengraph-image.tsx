import { ImageResponse } from "next/og";
import { CAREER_START, etharaImpact, profile } from "@/data/profile";
import { PRERENDER_MONTH, elapsedMonths } from "@/lib/duration";

export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Social share card. Generated at build time from the same profile data the
 * page renders, so it never contradicts the site.
 */
export default function OpenGraphImage() {
  const years = Math.floor(elapsedMonths(CAREER_START, PRERENDER_MONTH) / 12);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #070b14 0%, #0d1322 55%, #122142 100%)",
          color: "#e6edf7",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ display: "flex", fontSize: 26, color: "#60a5fa", letterSpacing: 1 }}>
            {profile.location}
          </div>
          <div style={{ display: "flex", fontSize: 86, fontWeight: 700, letterSpacing: -2 }}>
            {profile.name}
          </div>
          <div style={{ display: "flex", fontSize: 40, color: "#e6edf7" }}>{profile.role}</div>
          <div style={{ display: "flex", fontSize: 26, color: "#8ea0bd", marginTop: 6 }}>
            {profile.stackLine}
          </div>
        </div>

        <div style={{ display: "flex", gap: 20 }}>
          {[
            { value: `${years}+ yrs`, label: "Experience" },
            { value: etharaImpact.metrics[0].value, label: etharaImpact.metrics[0].label },
            { value: "0", label: "Flags / rework" },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 4,
                padding: "18px 28px",
                border: "1px solid #1d2840",
                borderRadius: 14,
                background: "rgba(18, 26, 44, 0.7)",
              }}
            >
              <div style={{ display: "flex", fontSize: 40, fontWeight: 700, color: "#60a5fa" }}>
                {stat.value}
              </div>
              <div style={{ display: "flex", fontSize: 22, color: "#8ea0bd" }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
