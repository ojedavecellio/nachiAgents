import { ImageResponse } from "next/og";

type OgImageInput = {
  title: string;
  eyebrow?: string;
};

export function OgImage({ title, eyebrow }: OgImageInput) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          background: "#000000",
          color: "#ffffff",
          padding: 72,
        }}
      >
        {eyebrow ? (
          <div
            style={{
              fontSize: 22,
              letterSpacing: 1.5,
              color: "rgba(255,255,255,0.4)",
              marginBottom: 16,
            }}
          >
            {eyebrow}
          </div>
        ) : null}
        <div
          style={{
            fontSize: 68,
            fontWeight: 500,
            letterSpacing: -3,
            lineHeight: 0.95,
            maxWidth: 900,
          }}
        >
          {title}
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
