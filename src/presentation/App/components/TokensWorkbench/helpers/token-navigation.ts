import type { DisplayRow, ProjectContext } from "@application/retention/projections";
import { TOKEN_TYPES } from "@domain/token";
import { identityLabels } from "@presentation/App/components/TokensWorkbench/helpers/identity-labels";
import { tokenListRows, comparePath } from "@presentation/App/components/TokensWorkbench/helpers/token-list-order";
import type { TokenBrowseView } from "@presentation/App/components/TokensWorkbench/helpers/browse-view";
export type NavigationBranch = { scope: TokenBrowseView; label: string; count: number; types: string[]; children: NavigationBranch[] };
export const containedTypes = (rows: readonly DisplayRow[]) => [...TOKEN_TYPES, "Unassigned"].filter(type => rows.some(row => row.type === type));
/** Only complete same-project ancestry belongs in the tree. Invalid content stays in diagnostics inventory. */
export function tokenNavigation(rows: readonly DisplayRow[], context: ProjectContext | undefined): NavigationBranch[] {
  if (!context) return [];
  const groups = new Map(context.groups.map(group => [group.authored.id as string, group]));
  const labels = identityLabels(context.groups.map(group => ({...group, path: {status: "derived" as const, path: [group.authored.localName]}})), ["All tokens", "Ungrouped"]);
  const valid = (id: string) => {
    const seen = new Set<string>();
    let current: string | null = id;
    while (current !== null) {
      if (seen.has(current)) return false;
      seen.add(current);
      const group: ProjectContext["groups"][number]["authored"] | undefined = groups.get(current)?.authored;
      if (!group || group.projectId !== context.project.id) return false;
      current = group.parentGroupId;
    }
    return true;
  };
  const nodes = new Map<string, NavigationBranch>();
  for (const group of context.groups) {
    if (!valid(group.authored.id)) continue;
    const scope = {kind: "group" as const, id: group.authored.id};
    const members = tokenListRows(rows, context, scope, "");
    nodes.set(group.authored.id, {scope, label: labels.get(group.authored.id)!, count: members.length, types: containedTypes(members), children: []});
  }
  const roots: NavigationBranch[] = [];
  for (const [id, node] of nodes) {
    const parent = groups.get(id)!.authored.parentGroupId;
    (parent === null ? roots : nodes.get(parent)!.children).push(node);
  }
  const order = (a: NavigationBranch, b: NavigationBranch) => comparePath([groups.get((a.scope as {id: string}).id)!.authored.localName], [groups.get((b.scope as {id: string}).id)!.authored.localName]) || JSON.stringify(a.scope).localeCompare(JSON.stringify(b.scope), "en");
  roots.sort(order);
  for (const node of nodes.values()) node.children.sort(order);
  return roots;
}
