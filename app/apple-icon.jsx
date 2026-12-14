import { logoIcon } from "./lib/logo-icon";

// Icon für den Homescreen (iPhone/iPad). iOS rundet die Ecken selbst ab.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return logoIcon(180, { padding: 14 });
}
