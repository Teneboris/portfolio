import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 32,
          fontSize: 40,
          fontWeight: 700,
          color: "#022c22",
          backgroundImage: "linear-gradient(135deg, #6ee7b7, #10b981 55%, #0d9488)",
        }}
      >
        B
      </div>
    ),
    { ...size },
  );
}
