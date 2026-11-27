import { ImageResponse } from "next/og";
import { profile } from "@/lib/profile";

export const alt = `${profile.name} – Full-Stack, Test & DevOps`;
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
          justifyContent: "center",
          padding: 80,
          color: "#e6f4ec",
          backgroundColor: "#04130d",
          backgroundImage:
            "radial-gradient(circle at 85% 10%, rgba(16,185,129,0.45), rgba(4,19,13,0) 55%), radial-gradient(circle at 5% 95%, rgba(20,184,166,0.30), rgba(4,19,13,0) 50%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            padding: "10px 22px",
            borderRadius: 999,
            border: "2px solid #047857",
            color: "#6ee7b7",
            fontSize: 28,
          }}
        >
          {profile.availability} · {profile.region}
        </div>
        <div style={{ fontSize: 84, fontWeight: 700, marginTop: 36, lineHeight: 1.05 }}>{profile.name}</div>
        <div style={{ fontSize: 36, color: "#34d399", marginTop: 24 }}>{profile.headline}</div>
        <div style={{ fontSize: 28, color: "#a7c4b5", marginTop: 32 }}>
          AWS · Terraform · Kubernetes · RAG / KI · mit KI-Assistent
        </div>
      </div>
    ),
    { ...size },
  );
}
