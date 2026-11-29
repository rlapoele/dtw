import { TokenSwatch } from "@presentation/App/components/TokensWorkbench/components/TokenSwatch";
import { colorPreview } from "@presentation/App/components/TokensWorkbench/helpers/color-preview";
import type { DisplayRow } from "@application/retention/projections";
import { Icon } from "@presentation/ui/icon";
import { hexPreview } from "@presentation/App/components/TokensWorkbench/helpers/hex-preview";

export function TokenValue({ row, targetLabel }: { row: DisplayRow; targetLabel?: string }) {
  const hex = hexPreview(row.color ?? row.preview, true);
  return <span className="value-summary flex gap-3 min-w-0 text-value text-caption font-mono wrap-anywhere">
    {row.type === "color" && <TokenSwatch css={colorPreview(row.preview).css} />}
    <span className="block min-w-0 flex-1">
    {row.targetId !== undefined && <span className="flex items-start gap-1.5 mb-2 text-foreground"><Icon name="link" /><span>{targetLabel ?? `Missing target · ${row.targetId}`}</span></span>}
    {row.referenceDetail && <span className="block text-muted-foreground">{row.referenceDetail}</span>}
    {(row.color ?? row.preview) ? <span title={hex}>{!row.color && "Resolved · "}{hex.match(/#[0-9A-F]{6}(?:[0-9A-F]{2})?/)?.[0] ?? "HEX unavailable"}</span> : row.type === "color" ? <span className="text-muted-foreground">HEX unavailable · Color unavailable</span> : row.quantity ? <span className="flex gap-1.5 items-center"><Icon name={row.type === "duration" ? "clock" : "dimension"} />{row.quantity.value} {row.quantity.unit}</span> : <span className="text-muted-foreground">{row.targetId !== undefined ? "Resolved preview unavailable" : row.valueKind}</span>}
    </span>
  </span>;
}
