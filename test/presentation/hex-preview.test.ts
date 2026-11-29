import { describe, expect, it } from "vitest";
import { hexPreview } from "@presentation/App/components/TokensWorkbench/helpers/hex-preview";
import { createColorLiteral } from "@domain/color-literal";
const color = (colorSpace: "srgb" | "hsl" | "display-p3", components: string[], alpha = "1") => createColorLiteral({ colorSpace, components, alpha });
describe("derived sRGB HEX preview", () => {
  it("quantizes a supplemental preview without changing authored precision or alpha", () => {
    const input = color("srgb", ["0.5", "0", "1"], "0.5");
    expect(hexPreview(input)).toContain("#8000FF");
    expect(hexPreview(input)).not.toContain("#8000FF80");
    expect(input.components[0]).toBe("0.5");
    expect(input.alpha).toBe("0.5");
  });
  it("converts supported colors and keeps alpha separate", () => {
    expect(hexPreview(color("hsl", ["0", "100", "50"]))).toContain("#FF0000");
    expect(hexPreview(color("srgb", ["0", "0", "0"], "0.9999"))).toContain("#000000");
  });
  it("maps wide gamut for display without substituting missing components", () => {
    expect(hexPreview(color("display-p3", ["1", "0", "0"]))).toMatch(/#[0-9A-F]{6}$/);
    expect(hexPreview(color("srgb", ["none", "0", "0"]))).toContain("missing components");
    expect(hexPreview()).toContain("no resolved color");
  });
});

it("encodes exact nonopaque alpha in list previews, rounding bytes half up", () => {
  for (const [alpha, suffix] of [["1", ""], ["0", "00"], ["0.5", "80"], ["0.99999999999999999999", "FF"], ["0.1", "1A"], ["0.09999999999999999999", "19"]]) {
    expect(hexPreview(color("srgb", ["0", "0", "0"], alpha), true)).toBe(`sRGB HEX preview: #000000${suffix}`);
  }
  expect(hexPreview({...color("srgb", ["0", "0", "0"]), alpha: "none" as ReturnType<typeof color>["alpha"]}, true)).toContain("missing components or alpha");
});
