import { GroupInspector } from "@presentation/App/components/TokensWorkbench/components/SelectionInspector/components/GroupInspector/GroupInspector";
import { InspectorHeader } from "@presentation/App/components/TokensWorkbench/components/InspectorHeader";
import { InspectorPane } from "@presentation/App/components/TokensWorkbench/components/InspectorPane";
import type { Selection } from "@presentation/App/components/TokensWorkbench/hooks/useProjectReadback";
import type { ProjectContext } from "@application/retention/projections";
import type { ProjectHeader } from "@hosts/browser/protocol";
import type { RefObject, ReactNode } from "react";
export function SelectionInspector({
  children, surfaceRef, hidden,
  selection,
  context,
  header,
  inspectorExpanded,
  onToggle,
  readFailure,
  targetUnavailable,
  requestSource,
}: {
  children: ReactNode;
  surfaceRef?: RefObject<HTMLElement | null>;
  hidden?: boolean;
  selection: Selection;
  context?: ProjectContext;
  header: ProjectHeader;
  inspectorExpanded: boolean;
  onToggle: () => void;
  readFailure: string;
  targetUnavailable: string;
  requestSource: (id: string) => Promise<string>;
}) {
  return (
    <InspectorPane surfaceRef={surfaceRef} hidden={hidden}>
      {children || (
        <>
          <InspectorHeader
            readFailure={readFailure}
            targetUnavailable={targetUnavailable}
            editable={false}
            selected={!!selection}
            inspectorExpanded={inspectorExpanded}
            onToggle={onToggle}
          />
          <div
            id="token-inspector-content"
            className="inspector-content flex-1 bg-surface overflow-auto min-h-0"
            inert={!inspectorExpanded}
        aria-hidden={!inspectorExpanded}
          >
            {selection?.kind === "group" && context ? (
              <GroupInspector
                entry={context.groups.find(
                  (g) => g.authored.id === selection.id,
                )}
                projectId={header.project.id}
                revision={header.revision}
                requestSource={() => requestSource(selection.id)}
              />
            ) : (
              <div className="empty flex min-h-full flex-col justify-center px-6 py-5 mobile:px-4 text-center text-muted-foreground">
                <h2 className="text-foreground text-base/normal">
                  {selection ? "Preparing inspection…" : "Nothing selected"}
                </h2>
                <p className="text-xs/normal mt-2">
                  Select a token or group to inspect it.
                </p>
              </div>
            )}
          </div>
        </>
      )}
    </InspectorPane>
  );
}
