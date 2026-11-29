import { Button } from "@presentation/ui/button";
import { Icon } from "@presentation/ui/icon";
import { scopeKey, type TokenBrowseView } from "@presentation/App/components/TokensWorkbench/helpers/browse-view";
import { ContainedTypes } from "@presentation/App/components/TokensWorkbench/components/TokenNavigation/components/ContainedTypes";
import type { NavigationBranch } from "@presentation/App/components/TokensWorkbench/helpers/token-navigation";
export function GroupBranch({branch, view, collapsed, onToggle, onSelect, complete}: {
  branch: NavigationBranch; view: TokenBrowseView; collapsed: ReadonlySet<string>; complete: boolean;
  onToggle(key: string): void; onSelect(view: TokenBrowseView): void;
}) {
  const key = scopeKey(branch.scope), active = scopeKey(view) === key;
  const expandable = branch.children.length > 0, open = !collapsed.has(key);
  return <li>
    <div className={`navigation-row flex items-center hover:bg-accent ${active ? "active bg-selected" : ""}`}>
      {expandable ? <Button variant="plain" size="icon" aria-label={`${open ? "Collapse" : "Expand"} ${branch.label}`} aria-expanded={open} onClick={() => onToggle(key)}>
        <Icon name="chevron-right" className={`navigation-chevron size-3 ${open ? "rotate-90" : ""}`} />
      </Button> : <span className="w-9 shrink-0" />}
      <Button variant="navigation" size="navigation" className={`nav-item min-w-0 flex-1 ${active ? "active" : ""}`} aria-current={active ? "page" : undefined} onClick={() => onSelect(branch.scope)}>
        <Icon name="folder" />
        <span className="min-w-0 flex-1 text-left wrap-anywhere">{branch.label}</span>
        {complete && <ContainedTypes types={branch.types} />}
        <span className="text-muted-foreground font-normal">{complete ? branch.count : "—"}</span>
      </Button>
    </div>
    {expandable && <ul hidden={!open} className="ml-3 border-l-hairline border-border">{branch.children.map(child => <GroupBranch key={scopeKey(child.scope)} branch={child} view={view} collapsed={collapsed} onToggle={onToggle} onSelect={onSelect} complete={complete} />)}</ul>}
  </li>;
}
