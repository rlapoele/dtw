import type { IconName } from "@presentation/ui/icon";
export function typeIcon(type: string): IconName {
  return ({ color: "swatch", dimension: "dimension", number: "number", typography: "text", shadow: "stack", duration: "clock", boolean: "check-circle", percentage: "percent", angle: "angle", string: "string", fontFamily: "font", fontWeight: "bold", cubicBezier: "curve", gradient: "gradient", border: "border", transition: "transition" } as Record<string, IconName>)[type] ?? "settings";
}
export const typeLabel = (type: string): string => ({color: "Color", number: "Number", dimension: "Dimension", percentage: "Percentage", angle: "Angle", duration: "Duration", string: "String", boolean: "Boolean", fontFamily: "Font family", fontWeight: "Font weight", cubicBezier: "Cubic Bézier", typography: "Typography", shadow: "Shadow", gradient: "Gradient", border: "Border", transition: "Transition"})[type] ?? type;
export const layerLabel = (layer: string) => layer === "Unspecified" ? "Layer not set" : layer.charAt(0).toUpperCase() + layer.slice(1);
