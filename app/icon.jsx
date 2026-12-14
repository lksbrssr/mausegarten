import { logoIcon } from "./lib/logo-icon";

// Favicon im Browser-Tab: die Maus aus dem Logo auf hellem, abgerundetem Grund.
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return logoIcon(64, { radius: 14, padding: 3 });
}
