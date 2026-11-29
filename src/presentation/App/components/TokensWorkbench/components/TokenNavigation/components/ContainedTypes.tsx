import { Icon } from "@presentation/ui/icon";
import { typeIcon, typeLabel } from "@presentation/App/components/TokensWorkbench/helpers/token-type-presentation";
export function ContainedTypes({types}: {types: readonly string[]}) {
  if (!types.length) return null;
  const label = `Contains: ${types.map(typeLabel).join(", ")}`;
  return <span className="flex items-center gap-1 text-muted-foreground" title={label} aria-label={label} role="img">
    {types.slice(0, 2).map(type => <Icon key={type} name={typeIcon(type)} className="size-3" />)}
    {types.length > 2 && <span aria-hidden="true" className="text-caption">+{types.length - 2}</span>}
  </span>;
}
