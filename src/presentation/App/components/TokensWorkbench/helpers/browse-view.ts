import type { TokenType, TokenLayer } from "@domain/token";
export type TokenBrowseView =
  | { kind: "all-tokens" }
  | { kind: "ungrouped" }
  | { kind: "group"; id: string }
  | { kind: "all-content" };
export type TokenFilters = { type: TokenType | "Unassigned" | "all"; layer: TokenLayer | "Unspecified" | "all" };
export const unrestrictedFilters: TokenFilters = { type: "all", layer: "all" };
export function creationParent(view: TokenBrowseView): string | null {
  return view.kind === "group" ? view.id : null;
}
export const scopeKey = (view: TokenBrowseView) => JSON.stringify([view.kind, view.kind === "group" ? view.id : null]);
