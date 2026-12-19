import { ImageResponse } from "next/og";

export const alt = "Waldston Santana · Analista de Desenvolvimento de Sistemas";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const stack = ["Node.js", "NestJS", "React", "React Native", "TypeScript"];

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
          padding: "72px 80px",
          backgroundColor: "#020617",
          backgroundImage:
            "radial-gradient(circle at 85% 0%, rgba(59,130,246,0.45), transparent 55%), radial-gradient(circle at 0% 100%, rgba(59,130,246,0.18), transparent 50%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              background: "#22c55e",
            }}
          />
          <span style={{ fontSize: 26, color: "#94a3b8" }}>
            Aberto a oportunidades remotas
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 88, fontWeight: 800, letterSpacing: -2 }}>
            Waldston Santana
          </span>
          <span style={{ fontSize: 44, fontWeight: 700, color: "#60a5fa" }}>
            Analista de Desenvolvimento de Sistemas
          </span>
        </div>

        <div style={{ display: "flex", gap: 14 }}>
          {stack.map((tech) => (
            <span
              key={tech}
              style={{
                fontSize: 26,
                padding: "10px 22px",
                borderRadius: 999,
                border: "1px solid rgba(148,163,184,0.35)",
                background:
                  tech === "React Native"
                    ? "rgba(59,130,246,0.25)"
                    : "rgba(15,23,42,0.6)",
                color: tech === "React Native" ? "#bfdbfe" : "#e2e8f0",
              }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    ),
    size
  );
}
