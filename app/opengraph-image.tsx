import { ImageResponse } from "next/og";
import { readFile } from "fs/promises";
import { join } from "path";

export const alt =
  "Michael Do, Product Lead in Toronto: “I build products millions of people use every day.” Preview card with headshot and career highlights";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Matches the homepage hero palette.
const INK = "#0d0d0d";
const PAPER = "#f3f1ea";

export default async function Image() {
  const headshotBuf = await readFile(join(process.cwd(), "public/michael-headshot.png"));
  const headshotSrc = `data:image/png;base64,${headshotBuf.toString("base64")}`;

  // Inter, to match the site (the image renderer has no access to next/font).
  const font = (file: string) => readFile(join(process.cwd(), "assets/fonts", file));
  const [regular, bold, extraBold] = await Promise.all([
    font("Inter-Regular.ttf"),
    font("Inter-Bold.ttf"),
    font("Inter-ExtraBold.ttf"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "1200px",
          height: "630px",
          background: INK,
          color: PAPER,
          position: "relative",
          fontFamily: "Inter",
        }}
      >
        {/* Content — left */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "64px 72px",
            width: "800px",
            height: "100%",
          }}
        >
          {/* Name + role */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "26px", fontWeight: 700, letterSpacing: "-0.5px" }}>
              Michael Do
            </span>
            <span style={{ fontSize: "18px", opacity: 0.6, marginTop: "4px" }}>
              Product Lead · Toronto
            </span>
          </div>

          {/* Statement */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "68px",
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: "-2.5px",
            }}
          >
            <div style={{ display: "flex" }}>
              I build&nbsp;
              <span style={{ display: "flex", borderBottom: `7px solid ${PAPER}`, paddingBottom: "2px" }}>
                products
              </span>
            </div>
            <div style={{ display: "flex" }}>
              <span style={{ display: "flex", borderBottom: `7px solid ${PAPER}`, paddingBottom: "2px" }}>
                millions
              </span>
              &nbsp;of people
            </div>
            <div style={{ display: "flex", opacity: 0.4 }}>use every day.</div>
          </div>

          {/* Stats + URL */}
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
            <div style={{ display: "flex", gap: "44px" }}>
              {[
                { value: "8+", label: "Years in product" },
                { value: "2M+", label: "Active users served" },
                { value: "5", label: "Markets" },
              ].map((s) => (
                <div key={s.label} style={{ display: "flex", flexDirection: "column" }}>
                  <span style={{ fontSize: "34px", fontWeight: 700, lineHeight: 1, letterSpacing: "-0.5px" }}>
                    {s.value}
                  </span>
                  <span style={{ fontSize: "14px", opacity: 0.5, marginTop: "8px" }}>{s.label}</span>
                </div>
              ))}
            </div>
            <span style={{ fontSize: "15px", opacity: 0.5, letterSpacing: "0.06em" }}>
              www.michaeldo.com
            </span>
          </div>
        </div>

        {/* Headshot — right panel */}
        <div style={{ display: "flex", position: "absolute", right: 0, top: 0, width: "400px", height: "630px" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={headshotSrc}
            alt=""
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
          />
          {/* Soft edge into the dark background */}
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: "140px",
              height: "100%",
              background: `linear-gradient(to right, ${INK}, transparent)`,
            }}
          />
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Inter", data: regular, weight: 400, style: "normal" },
        { name: "Inter", data: bold, weight: 700, style: "normal" },
        { name: "Inter", data: extraBold, weight: 800, style: "normal" },
      ],
    }
  );
}
