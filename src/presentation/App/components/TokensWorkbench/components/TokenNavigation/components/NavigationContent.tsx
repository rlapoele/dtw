import { useMemo } from "react";
import { tokenNavigation, containedTypes } from "@presentation/App/components/TokensWorkbench/helpers/token-navigation";
import { ContainedTypes } from "@presentation/App/components/TokensWorkbench/components/TokenNavigation/components/ContainedTypes";
import { GroupBranch } from "@presentation/App/components/TokensWorkbench/components/TokenNavigation/components/GroupBranch";
import type { TokenBrowseView } from "@presentation/App/components/TokensWorkbench/helpers/browse-view";
import type { ProjectContext } from "@application/retention/projections";
import { Icon } from "@presentation/ui/icon";
import { Button } from "@presentation/ui/button";

export function NavigationContent({
  rows, collapsed, onToggle, complete,
  project,
  view,
  unavailable,
  onSelect,
  onCreateGroup,
}: {
  complete: boolean;
  rows: readonly import("@application/retention/projections").DisplayRow[];
  collapsed: ReadonlySet<string>;
  onToggle: (key: string) => void;
  project: ProjectContext | undefined;
  view: TokenBrowseView;
  unavailable: boolean;
  onSelect: (view: TokenBrowseView) => void;
  onCreateGroup: () => void;
}) {
  const branches = useMemo(() => tokenNavigation(rows, project), [rows, project]);
  return (
    <>
      <div className="nav-label uppercase text-muted-foreground font-semibold px-3 pb-2.5">
        Library
      </div>
      <Button
        variant="navigation"
        size="navigation"
        className={`nav-item w-full ${view.kind === "all-tokens" ? "active" : ""}`}
        aria-current={view.kind === "all-tokens" ? "true" : undefined}
        onClick={() => {
          onSelect({kind: "all-tokens"});
        }}
      >
        <Icon name="grid" className="icon block" />
        All tokens
        <span className="count ml-auto text-muted-foreground font-normal">
          {complete ? rows.length : "—"}
        </span>
      </Button>
      <Button variant="navigation" size="navigation" className={`nav-item w-full ${view.kind === "ungrouped" ? "active" : ""}`} aria-current={view.kind === "ungrouped" ? "page" : undefined} onClick={() => onSelect({kind: "ungrouped"})}>
        <Icon name="stack" /><span className="flex-1 text-left">Ungrouped</span>
        {complete && <ContainedTypes types={containedTypes(rows.filter(row => row.parentGroupId === null))} />}
        <span>{complete ? rows.filter(row => row.parentGroupId === null).length : "—"}</span>
      </Button>
      <div className="nav-label uppercase text-muted-foreground font-semibold px-3 pb-2.5 mt-6">Groups</div>
      <ul className="group-tree">{branches.map(branch => <GroupBranch key={JSON.stringify(branch.scope)} branch={branch} view={view} collapsed={collapsed} onToggle={onToggle} onSelect={onSelect} complete={complete} />)}</ul>
      <Button
        className="nav-item w-full add-group text-muted-foreground mt-4"
        variant="navigation"
        size="navigation"
        disabled={unavailable}
        onClick={() => {
          onCreateGroup();
        }}
      >
        <Icon name="plus" className="icon block" />
        New group
      </Button>
    </>
  );
}
