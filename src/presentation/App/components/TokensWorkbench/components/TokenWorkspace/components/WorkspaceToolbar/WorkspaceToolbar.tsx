import { WorkspaceHeading } from "@presentation/App/components/TokensWorkbench/components/WorkspaceHeading";
import { typeLabel, layerLabel } from "@presentation/App/components/TokensWorkbench/helpers/token-type-presentation";
import { TOKEN_TYPES, TOKEN_LAYERS } from "@domain/token";
import { Select } from "@presentation/ui/select";
import type { TokenBrowseView, TokenFilters } from "@presentation/App/components/TokensWorkbench/helpers/browse-view";
import { Button } from "@presentation/ui/button";
import { Icon } from "@presentation/ui/icon";
import { Input } from "@presentation/ui/input";

export function WorkspaceToolbar({
  view,
  groupLabels,
  blocked,
  query, filters, onFilters, onClear, onEditRamp,
  onQuery,
  onCreateToken,
  onCreateGroup,
  onRenameGroup,
}: {
  view: TokenBrowseView;
  groupLabels: Map<string, string>;
  blocked: boolean;
  query: string;
  filters: TokenFilters;
  onFilters(filters: TokenFilters): void;
  onClear(): void;
  onEditRamp?: () => void;
  onQuery: (query: string) => void;
  onCreateToken: () => void;
  onCreateGroup: () => void;
  onRenameGroup: () => void;
}) {
  const allContent = view.kind === "all-content",
    group = view.kind === "group" ? view.id : null;
  const title = allContent ? "All content" : view.kind === "ungrouped" ? "Ungrouped" : group !== null ? groupLabels.get(group) ?? "Missing group" : "All tokens";
  return (
    <>
      <div className="panel-header mb-6.5 grid items-start gap-x-3 gap-y-2">
        <span className="eyebrow uppercase text-muted-foreground font-semibold">{allContent ? "" : "Tokens"}</span>
        <div className="workspace-creation flex flex-wrap justify-end gap-2">
          {onEditRamp && <Button size="panel" title="Edit ramp" aria-label="Edit ramp" className="mobile:w-9 mobile:min-w-9 mobile:px-0" disabled={blocked} onClick={onEditRamp}><Icon name="swatch" /><span className="mobile:hidden">Edit ramp</span></Button>}
          <Button size="panel" className="workspace-create mobile:w-9 mobile:min-w-9 mobile:px-0" title="New group" aria-label="New group" disabled={blocked} onClick={onCreateGroup}>
            <Icon name="folder" /><span className="inline mobile:hidden">New group</span>
          </Button>
        <Button
          className="workspace-create mobile:w-9 mobile:min-w-9 mobile:px-0"
          title="New token"
          aria-label="New token"
          variant="default"
          size="panel"
          disabled={blocked}
          onClick={() => onCreateToken()}
        >
          <Icon name="plus" />
          <span className="inline mobile:hidden">New token</span>
        </Button>
        </div>
        <div className="col-span-2 min-w-0">
        <WorkspaceHeading
          eyebrow=""
          title={title}
          onRename={group === null ? undefined : onRenameGroup}
          renameDisabled={blocked}
        />
        </div>
        <p className="col-span-2 mt-2 text-base text-muted-foreground">
          {allContent ? "Every group and token, including items outside the group tree." : group === null ? "Browse and create tokens." : "Browse and create tokens in this group."}
        </p>
      </div>
      {!allContent && (
        <div className="list-tools flex-wrap mobile:gap-2 flex gap-3 items-end mb-5">
          <label className="search min-w-25 flex-1 max-w-75 text-caption text-muted-foreground">
            <span className="block mb-1">Search tokens</span>
            <span className="block relative">
            <Icon name="search" className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground" />
            <Input
              appearance="search"
              type="search"
              aria-label="Search tokens"
              placeholder="Search tokens…"
              value={query}
              onChange={(e) => onQuery(e.target.value)}
            />
            </span>
          </label>
          <label className="text-caption text-muted-foreground min-w-32"><span className="block mb-1">Type</span>
            <Select className="bg-surface" aria-label="Type" value={filters.type} onChange={event => onFilters({...filters, type: event.target.value as TokenFilters["type"]})}>
              <option value="all">All types</option>
              {[...TOKEN_TYPES, "Unassigned"].map(type => <option key={type} value={type}>{typeLabel(type)}</option>)}
            </Select>
          </label>
          <label className="text-caption text-muted-foreground min-w-32"><span className="block mb-1">Layer</span>
            <Select className="bg-surface" aria-label="Layer" value={filters.layer} onChange={event => onFilters({...filters, layer: event.target.value as TokenFilters["layer"]})}>
              <option value="all">All layers</option>
              {[...TOKEN_LAYERS, "Unspecified"].map(layer => <option key={layer} value={layer}>{layerLabel(layer)}</option>)}
            </Select>
          </label>
          {(query || filters.type !== "all" || filters.layer !== "all") && <Button variant="ghost" onClick={onClear}>Clear filters and search</Button>}
        </div>
      )}
    </>
  );
}
