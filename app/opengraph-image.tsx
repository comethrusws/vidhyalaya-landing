import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = "Vidhyalaya, EMIS and school management software for Nepal";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f7f4ec",
          padding: 72,
          color: "#14231c",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 10,
              background: "#0f3b2a",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#f7f4ec",
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            V
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 32,
              fontWeight: 600,
              letterSpacing: "-0.04em",
            }}
          >
            vidhyalaya<span style={{ color: "#b8603b" }}>.</span>
          </div>
          <div
            style={{
              marginLeft: "auto",
              fontSize: 18,
              color: "#4d5c53",
              border: "1px solid #e2dccb",
              borderRadius: 999,
              padding: "8px 18px",
            }}
          >
            Made in Nepal
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 76,
              fontWeight: 600,
              lineHeight: 1.03,
              letterSpacing: "-0.045em",
              maxWidth: 900,
            }}
          >
            Run the whole school from one screen.
          </div>
          <div style={{ fontSize: 26, color: "#4d5c53", maxWidth: 820, lineHeight: 1.4 }}>
            Admissions · Attendance · Fees · Exams · Payroll · Government reporting
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 19 }}>
          {["ISO/IEC 27701", "IRD registered", "Nepal DPA aligned"].map((b) => (
            <div
              key={b}
              style={{
                border: "1px solid #d8d2c1",
                borderRadius: 999,
                padding: "9px 18px",
                color: "#15523a",
              }}
            >
              {b}
            </div>
          ))}
          <div style={{ marginLeft: "auto", color: "#7d897f", fontSize: 20 }}>
            {site.domain.replace("https://", "")}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
