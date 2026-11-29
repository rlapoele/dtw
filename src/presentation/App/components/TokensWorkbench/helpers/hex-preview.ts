import { convertColor } from "@domain/color-calculation";
import type { ColorLiteralValue } from "@domain/color-literal";
import { formatHex, toGamut } from "culori/fn";

const mapPreview = toGamut("rgb", "oklch");
/** Six-digit, display-only sRGB approximation. Alpha and authored data stay separate. */
export function hexPreview(source?: ColorLiteralValue, includeAlpha = false): string {
  const unavailable = (reason: string) => `sRGB HEX preview unavailable: ${reason}`;
  if (!source) return unavailable("no resolved color (unresolved or unsupported value).");
  if (source.components.includes("none") || source.alpha === "none")
    return unavailable("missing components or alpha.");
  const converted = convertColor(source, "srgb");
  if (!converted.ok) return unavailable(converted.message);
  if (converted.value.components.includes("none")) return unavailable("missing components.");
  const [r, g, b] = converted.value.components.map(Number);
  if (![r, g, b].every(Number.isFinite)) return unavailable("nonfinite conversion.");
  try {
    const rgb = { mode: "rgb" as const, r, g, b };
    const mapped = [r, g, b].every(channel => channel >= 0 && channel <= 1) ? rgb : mapPreview(rgb);
    if (!mapped || ![mapped.r, mapped.g, mapped.b].every(Number.isFinite)) return unavailable("nonfinite preview.");
    // Canonical Decimal equality precedes quantization. Integer arithmetic keeps
    // half-up rounding exact even immediately beside a byte threshold.
    let alpha = "";
    if (includeAlpha && source.alpha !== "1") {
      const [integer, fraction = ""] = source.alpha.split(".");
      const scale = 10n ** BigInt(fraction.length);
      const coefficient = BigInt(integer + fraction);
      alpha = ((coefficient * 255n * 2n + scale) / (scale * 2n)).toString(16).padStart(2, "0").toUpperCase();
    }
    return `sRGB HEX preview: ${formatHex(mapped).toUpperCase()}${alpha}`;
  } catch {
    return unavailable("calculation limit; exact authored value retained.");
  }
}
