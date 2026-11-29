import { WorkspaceToolbar } from "@presentation/App/components/TokensWorkbench/components/TokenWorkspace/components/WorkspaceToolbar/WorkspaceToolbar";
import { creationParent } from "@presentation/App/components/TokensWorkbench/helpers/browse-view";
import type { TokenBrowseView, TokenFilters } from "@presentation/App/components/TokensWorkbench/helpers/browse-view";
import { Button } from "@presentation/ui/button";
import { NamespaceInventory } from "@presentation/App/components/TokensWorkbench/components/TokenWorkspace/components/NamespaceInventory/NamespaceInventory";
import { TokenTable } from "@presentation/App/components/TokensWorkbench/components/TokenWorkspace/components/TokenTable/TokenTable";
import type {
  ProjectContext,
  DisplayRow,
} from "@application/retention/projections";
import type { ProjectHeader } from "@hosts/browser/protocol";
import type { Selection } from "@presentation/App/components/TokensWorkbench/hooks/useProjectReadback";
import type { ReactNode, RefObject } from "react";
export function TokenWorkspace({
  panel, surfaceRef, hidden, selectionBar,
  view,
  groupLabels,
  blocked,
  query, filters, onFilters, onClear, locationCount,
  complete,
  readFailure,
  rows,
  header,
  selection,
  visible,
  context,
  diagnostics,
  onQuery,
  onCreateToken,
  onCreateGroup,
  onRenameGroup,
  onReveal,
  choose,
  onOpenRamp,
}: {
  panel: RefObject<HTMLElement | null>;
  surfaceRef?: RefObject<HTMLElement | null>;
  hidden?: boolean;
  selectionBar?: ReactNode;
  view: TokenBrowseView;
  groupLabels: Map<string, string>;
  blocked: boolean;
  query: string;
  filters: TokenFilters;
  onFilters(filters: TokenFilters): void;
  onClear(): void;
  locationCount: number;
  complete: boolean;
  readFailure: string;
  rows: DisplayRow[];
  header: ProjectHeader;
  selection: Selection;
  visible: DisplayRow[];
  context?: ProjectContext;
  diagnostics: ReactNode;
  onQuery: (query: string) => void;
  onCreateToken: () => void;
  onCreateGroup: () => void;
  onRenameGroup: () => void;
  onReveal: () => void;
  onOpenRamp: (groupId: string) => void;
  choose: (kind: "token" | "group", id: string) => void;
}) {
  const allContent = view.kind === "all-content",
    group = creationParent(view);
  return (
    <main
      id="tokens"
      hidden={hidden}
      ref={node => { panel.current = node; if (surfaceRef) surfaceRef.current = node; }}
      tabIndex={-1}
      className="token-panel relative min-w-0 min-h-0 overflow-auto px-6 pt-3.75 pb-1.5 compact:px-4"
    >
      <WorkspaceToolbar
        view={view}
        groupLabels={groupLabels}
        blocked={blocked}
        query={query}
        filters={filters}
        onFilters={onFilters}
        onClear={onClear}
        onEditRamp={view.kind === "group" && context?.groups.some(g => g.authored.id === view.id && g.authored.colorRamp) ? () => onOpenRamp(view.id) : undefined}
        onQuery={onQuery}
        onCreateToken={onCreateToken}
        onCreateGroup={onCreateGroup}
        onRenameGroup={onRenameGroup}
      />
      {selectionBar}
      {!complete && !readFailure && (
        <p role="status">
          Preparing complete project list… {rows.length} of {header.tokens}{" "}
          tokens
        </p>
      )}
      {!allContent &&
        selection?.kind === "token" &&
        complete &&
        !visible.some((row) => row.id === selection.id) && (
          <section className="selection-context flex-wrap border-hairline border-border rounded-md mb-4 text-caption flex items-center justify-between gap-3 p-3 bg-muted">
            <p className="mt-2">Selected token is outside this list.</p>
            <Button size="selection" onClick={onReveal}>
              Show selected token
            </Button>
          </section>
        )}
      {context && complete && !readFailure &&
        (allContent ? (
          <NamespaceInventory
            key={JSON.stringify([header.project.id, header.revision])}
            context={context}
            groupLabels={groupLabels}
            onSelect={choose}
          />
        ) : (
          <>
            <p className="text-caption text-muted-foreground mb-3" role="status">{visible.length} of {locationCount} tokens in this location</p>
            <TokenTable
              context={context}
              onOpenRamp={onOpenRamp}
              rampNavigationBlocked={blocked}
              creationParentLabel={
                group === null
                  ? "Project root"
                  : (groupLabels.get(group) ?? "Unavailable group")
              }
              rows={visible}
              selected={selection?.kind === "token" ? selection.id : null}
              query={query}
              noMatches={locationCount > 0 && visible.length === 0}
              creationBlocked={blocked}

              onSelect={(id) => choose("token", id)}
              onEmptyAction={() => (locationCount > 0 ? onClear() : onCreateToken())}
            />
          </>
        ))}
      {diagnostics}
    </main>
  );
}
