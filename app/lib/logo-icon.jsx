import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Erzeugt Favicon und Apple-Touch-Icon beim Build aus dem Logo in der
// Navigation (public/images/logo2.png). Wird das Logo ausgetauscht, folgen
// die Icons automatisch.

// Ausschnitt des 184×184-Logos, in dem die Maus sitzt (etwas Rand inklusive).
const CROP = { x: 29, y: 12, size: 156 };
const LOGO_SIZE = 184;
const BACKGROUND = "#fffefd"; // Hintergrundfarbe des Logos

export async function logoIcon(px, { radius = 0, padding = 0 } = {}) {
  const logo = await readFile(join(process.cwd(), "public/images/logo2.png"));
  const src = `data:image/png;base64,${logo.toString("base64")}`;
  const scale = (px - 2 * padding) / CROP.size;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          background: BACKGROUND,
          borderRadius: radius,
        }}
      >
        <img
          src={src}
          width={Math.round(LOGO_SIZE * scale)}
          height={Math.round(LOGO_SIZE * scale)}
          style={{
            position: "absolute",
            left: Math.round(padding - CROP.x * scale),
            top: Math.round(padding - CROP.y * scale),
          }}
        />
      </div>
    ),
    { width: px, height: px }
  );
}
