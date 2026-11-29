# Increment 025: Group navigation and token filters

- Contract status: **Agreed — 29 November 2026**.
- Delivery status: **Implemented and independently reviewed; human acceptance pending**.
- Agreement: on 29 November 2026 the user approved the amended group-navigation V1 for analyst review and requested an implementation contract. The user agreed the resulting contract/design and explicitly authorized implementation on 29 November 2026: “I agree with the contract. Please proceed with the implementation.”
- References: [vision](../project/vision.md), [product concept](../project/product-concept.md), [principles](../project/principles.md), [model](../design-tokens/conceptual-model.md), [glossary](../design-tokens/glossary.md), [architecture](../project/architecture.md), [presentation conventions](../project/presentation-conventions.md), [open questions](../planning/open-questions.md), [workflow](../workflow/agent-roles.md).
- Prior behavior: [017 token list](017-token-list-properties-and-ordering.md), [018 navigation](018-hierarchical-token-navigation.md), and subsequent amendments in [current status](../status/current.md). Earlier acceptance and qualification gaps remain unchanged.

## Outcome

Browse tokens through their real namespace groups, then narrow that location by value type, layer and search independently. A mixed-type group remains one group. Namespace ancestry and local names establish canonical paths used by adapters; filters never introduce type/layer path segments. This increment changes presentation, not export behavior or serialization syntax.

## Scope

Included:

- One group-first sidebar and compact drawer: All tokens, Ungrouped, and actual nested namespace groups, including empty groups.
- Independent Type and Layer selects alongside search, location-based results, stable membership counts, and compact contained-type indicators.
- Name → Value → Type → Layer list order, full token path beneath the local name, explicit type labels and Heroicons Outline glyphs; HEX-only color values with alpha encoded when nonopaque.
- Integration with existing selection, draft/departure guards, creation targets, rename, diagnostics, history/readback and responsive shell. Ramp entry follows the explicit user amendment below.

Excluded:

- New types, editors, namespaces, synthetic groups, group move/delete/reorder actions, drag and drop, saved filters or persistence schema changes.
- New non-color value previews or color-conversion/gamut algorithms; changes to alias resolution, canonical precision, inspector representations, ramp editing/regeneration, authored data, backup, retention or export adapters. List-only color-detail removal and alpha HEX formatting are included.
- Inspector/Projects redesign, new shell breakpoints, searchable picker infrastructure, new dependencies, generic registries or a whole-app refactor.
- Restarting earlier browser, retention, numerical, accessibility or stress qualification campaigns.

## Acceptance criteria

All criteria below are agreed contract requirements, not implementation claims.

- **AC-1 — Namespace navigation:** All tokens includes every project token, including tokens with invalid/unavailable ancestry. Ungrouped includes only tokens whose authored parent identity is null; missing-parent tokens must not be relabeled Ungrouped. Valid same-project groups form their actual nested parent-child hierarchy by stable identity. Group scope includes direct members and descendants. Empty groups remain selectable. Type, layer and search neither hide groups nor invent path segments. Tokens themselves appear in the central list, not as tree leaves.
- **AC-2 — Safe identity and recovery:** traversal terminates for missing parents, cycles and cross-project ancestry; none is silently attached to root or guessed from matching path text. Duplicate names/paths and names colliding with All tokens or Ungrouped remain identity-disambiguated. Existing identity/path diagnostics survive. Groups that cannot be placed in a valid tree remain inspectable through Project diagnostics → Inspect all content; all-content remains an ancestry-independent inventory, including when diagnostics are empty. Do not reintroduce an everyday All content sidebar item. If an active location disappears on complete readback/history, reconcile to All tokens with current filters retained and truthful selection-unavailable feedback; do not substitute a same-named identity. Loading/failed/incomplete readback must not masquerade as authoritative zero membership.
- **AC-3 — Independent filters:** Type and Layer intersect the chosen location and existing case-insensitive token-label/path search. Type offers All types and the full admitted catalogue in `TOKEN_TYPES` order: color, number, dimension, percentage, angle, duration, string, boolean, fontFamily, fontWeight, cubicBezier, typography, shadow, gradient, border and transition, plus Unassigned for name-only tokens. Typed-but-unassigned tokens remain under their declared type. Layer offers All layers, Primitive, Semantic, Component and Layer not set (the existing missing-metadata/Unspecified category). Empty choices remain usable; do not restrict the catalogue to the prototype's seven examples or reinterpret spacing/sizing as types. Native labeled selects remain scalable without promising new types or a searchable picker.
- **AC-4 — Retention, reset and empty states:** location changes retain search and both filter values. Clear filters and search resets all three while retaining location and selection. Show selected token switches to All tokens, clears all three and focuses the selected row when available, without replacing its draft. Initial project workbench state remains All tokens, unrestricted filters and empty search; no fixture-specific selection is introduced. These states are session-local and follow the existing workbench mount/project lifetime. Diagnostics inventory is unfiltered; temporary inventory/ramp visits preserve the token-browser filter state. Distinguish empty project, empty location and nonempty location with zero matches. No-matches feedback offers clearing filters/search; empty-location feedback retains appropriate creation actions and existing disabled gates.
- **AC-5 — Counts and ordering:** sidebar counts and contained types derive from complete project membership, independent of search/filters. Group counts include descendants, Ungrouped counts direct root tokens and All tokens counts every token; ancestor counts overlap and are not summed as independent partitions. Results distinguish matching count from total in the chosen location. Preserve 017 ordering: All tokens uses type → layer → namespace path → local name; group browsing uses relative subgroup path → local name, direct members first. Proposed Ungrouped order follows All tokens with a root restriction. Filters preserve the underlying location order, rather than introducing type-first partitions inside group results. Reuse fixed-English natural numeric ordering and stable-identity ties. Tree sibling ordering is display-only natural local-name order with stable-identity ties, not authored sibling order.
- **AC-6 — List identity and value preservation:** wide list headers and rows follow Name → Value → Type → Layer. Local name is prominent; the complete identity-safe namespace path including local name appears below it. A valid root token's path is its local name alone, with no synthetic Ungrouped prefix. Missing/invalid paths remain explicit instead of fabricated. Preserve descriptions, protection meaning, type/unassigned and missing-layer feedback. For color values, show only the derived HEX value (alongside the existing swatch), with six digits #RRGGBB when authored/resolved alpha is exactly 1 and eight digits #RRGGBBAA otherwise, alpha last. Compare exact Decimal alpha to 1 before byte quantization: a nonopaque alpha rounding to FF still produces eight digits. Proposed byte rounding is nearest integer to alpha × 255, half up; zero produces 00. Reuse existing sRGB conversion/gamut approximation and uppercase output. Missing components or alpha, conversion refusal and unresolved colors remain HEX unavailable, never invented opaque values. Remove list coordinate stacks, separate Alpha and Other color spaces disclosure; this supersedes their list-only requirements in 017 and later disclosure amendments. Inspector full data, precision, authored space and representations remain unchanged. Aliases retain authored target/reference diagnostics and clearly identify any resolved color preview; never replace the reference with the HEX literal. Non-color summaries, protection and actual-member Ramp actions keep existing behavior. Token selection and Ramp actions remain separate controls.
- **AC-7 — Type indicators:** list Type retains visible text next to its glyph. Preserve the seven reviewed mappings (Color/Swatch, Dimension/ArrowsPointingOut, Number/Hashtag, Typography/Language, Shadow/Square3Stack3D, Duration/Clock, Boolean/CheckCircle). Extend the presentation mapping to the current catalogue using distinct meaningful Outline glyphs where available; an honest generic fallback plus the explicit type label is acceptable where no distinct meaningful glyph exists. Render production icons only through shared Icon; direct Heroicons imports remain there. Group folders continue to mean namespace structure. Contained-type summaries use the same subtree as counts, deterministic catalogue order, at most two glyphs then +N for remaining distinct types, with all type names available through an accessible description and tooltip. Ungrouped gets its direct-member summary; empty groups get none; All tokens omits it. A summary describes contained tokens, never an inferred group type.
- **AC-8 — Selection and state ownership:** browsing, filters and disclosure do not select another entity, mutate authored data or reset dirty token editors/forms. Outside-view feedback persists for a selected token excluded by location/filter/search. Selecting another token, entering/leaving a ramp, history traversal and creation use existing command/departure guards, blocked states and focus ownership. No new filter handler may bypass those guards or discard a ramp draft. Preserve retained-operation recovery and stale/missing-target behavior. Keep hook callers, keys and mounted lifetimes unless an explicitly agreed ramp-entry change requires a narrow adjustment.
- **AC-9 — Existing authoring access:** New token and New group continue targeting the selected actual group, or project root from All tokens/Ungrouped/inventory, using current identity validation. Filters never prefill type/layer or change color defaults. Successful token creation preserves the existing reveal/select workflow and additionally clears the new filters so the created token is visible. Successful group creation targets the created group and retains browser filters. Group rename remains available for the actual selected group even with filters; no root/shortcut rename. Group inspection remains available in the diagnostics inventory and is not implicitly substituted for retained token inspection on a location click. Do not add parent editing or broaden rename capabilities. Ramp creation and editing behavior remain unchanged except for the agreed entry decision.
- **AC-10 — Responsive and accessible integration:** reuse existing production pane/drawer, 880px/1120px mode boundaries, mobile browse/inspect/back, focus return and reduced-motion behavior. Adapt list columns to actual content width; long paths, type labels and filter controls wrap without viewport overflow. Preserve type identification and missing-layer information through compact row metadata on narrow screens, as explicitly agreed in D-2. Navigation disclosure and location selection are separate named controls; disclosure does not change location, and collapsed descendants are not keyboard-focusable. Branches with child groups remain expandable even when their token count is zero or one. Native nested lists/buttons are sufficient; do not claim an ARIA tree without implementing its keyboard model. No copy of prototype fixed tracks, hidden creation buttons, static SVG wrapper or whole-row button may replace production controls.
- **AC-11 — Architecture and ownership:** derive display/filtering from existing complete read projections, bounded identity-safe traversal and presentation helpers; domain operations retain token semantics. No canonical/storage changes or new dependencies. Review the resulting tree, actual consumers, names and obsolete TypeBranch/scope wrappers against presentation conventions. Extend narrowly typed location/filter contracts and owning actions; avoid optional-field bags or context solely to reduce props. Existing aliases apply to source imports.

## Decisions and open questions

Established: the user chose group-first navigation, independent filters, full paths, the column order and type-icon amendment for analyst review. Canonical identity and path rules are constraints, not new decisions. Prototype omissions do not repeal working production features.

**D-1 — Ramp group entry, agreed 29 November 2026.** Production currently opens RampWorkbench automatically for any selected group with colorRamp metadata (`TokensWorkbench.tsx`, activeRamp). The initially reviewed V1 always opens a token list and contains no ramp fixture. Reviewed recommendation: select the group to browse its tokens, with an explicit Edit ramp action on that location plus existing member Ramp actions. This gives consistent filtering and preserves ramp access even for an empty ramp. Tradeoff: direct sidebar-to-ramp entry becomes a separate action and requires a narrow distinction between browse location and active ramp mode. Alternative: preserve automatic ramp entry as an explicit exception, with filters absent while the ramp is open. The user explicitly chose the recommended token-list entry on 29 November 2026: group selection browses its tokens and a group-level **Edit ramp** action opens the existing ramp workspace, with existing member Ramp actions preserved. The toolbar action remains available independently of matching rows, including empty ramp groups, subject to existing identity/write/operation gates. This behavior is agreed and the amended affordance has been presented by the coordinator; final contract/design agreement remains pending.

**D-2 — Compact row metadata, agreed 29 November 2026.** The user explicitly chose “Use compact row metadata on narrow screens.” Retain Name → Value → Type → Layer at useful table width, and use existing compact stacked type/layer information below that width. This supersedes V1's illustrative compact Type column and hidden Layer. Existing shell modes remain unchanged.

**Agreed color-display amendment — 29 November 2026:** the user explicitly requested and confirmed six-digit HEX for alpha exactly 1 and eight-digit HEX otherwise; this applies only to list color values. AC-6 records that change. Existing hexPreview already rejects alpha `none` and missing components, so no missing-alpha policy needs inventing. The exact alpha-byte rounding rule above is a bounded implementation proposal for final contract agreement.

The remaining details in AC-1–11, including retained filters, reset behavior, complete type choices, invalid-tree recovery, initial state and deterministic order, are the proposed bounded integration contract for final agreement. They do not require separate piecemeal approvals once the contract is agreed. New taxonomy, export serialization, persistence and future picker design remain deferred.

## Design proposals and analyst review

Proposal: [interactive V1](../../prototypes/group-navigation-v1/index.html) and [design notes](../../prototypes/group-navigation-v1/DESIGN-V1.md). Open the HTML through the repository development server at `/prototypes/group-navigation-v1/` or locally. User approval for analyst review was conveyed by the coordinator on 29 November 2026. Final design agreement and implementation authority remain pending. The designer has added a follow-up illustrating the agreed Edit ramp entry and translucent eight-digit HEX specimen. A bounded source consistency check confirmed a blue ramp-group marker, group-level Edit ramp placeholder with close/focus return, and unchanged token counts with red / 700 shown as #B91C1C80 for alpha 0.5. This analyst check is not runtime evidence or final design agreement. The coordinator subsequently presented the amended ramp prototype and reported browser confirmation that Edit ramp is visible while group selection retains the token list; this is prototype-only evidence, not production verification. Final contract/design agreement remains pending.

Source review findings at the baseline below:

| Finding | Disposition |
| --- | --- |
| Real groups, subtree scope, independent filters, stable counts and full token names/paths align with the model. | Retain in AC-1–7. Slash labels do not promise export syntax. |
| Seven fixture types omit nine admitted types and name-only tokens. | Schematic omission; AC-3 requires the existing catalogue and Unassigned, without new editors. |
| Prototype ancestry assumes valid parents and uses unguarded recursion/loops. | Do not reuse it; AC-2 requires bounded identity traversal and diagnostics recovery. |
| Prototype has no dirty editor, creation, rename, history, recovery or ramp interaction. | Preserve production owners/guards in AC-8/9. D-1 records the subsequently agreed ramp-entry change. |
| Compact prototype hides Layer and uses fixed tracks; actual values are substantially richer. | Production shell retained; list colors follow the agreed HEX-only amendment. Compact row metadata follows the agreed D-2. |
| Prototype renders fixture array order rather than established natural ordering. | Preserve 017 ordering and document new root/tree display order in AC-5. |
| Type icons are static fixture SVGs; missing mappings yield an empty string. | Shared production Icon and explicit fallback required by AC-7. Coordinator reports exact local equality of all seven SVGs to installed Heroicons Outline; no external lookup needed. |
| Notes still say pending user feedback, call summaries experimental, and contain an older column-order sentence above the amendment. | Editorial reconciliation belongs to coordinator; review authorization is recorded here. These stale sentences do not override the latest user direction. |

This is a source/requirements review, not runtime, usability or assistive-technology acceptance. No production or prototype code was changed by the analyst. Material design revisions must follow the user-before-analyst sequence; final agreed artifacts must be identified before developer handoff.

## Verification approach and limits

Contract preparation uses bounded source review and Markdown/link/whitespace checks only. No browser, tests, numerical or retention campaigns are authorized by this draft.

After implementation authorization, proposed essential evidence:

- Focused helper/coordination tests for root/nested/empty groups; missing/cyclic/cross-project ancestry; duplicate names; all current types and missing type/layer; stable counts and summaries; intersecting filters; natural order; refresh/history reconciliation; clear/reveal/create behavior and draft retention (AC-1–9).
- Focused rendering checks for list order/full identity, accessible labels, fallback icons, truthful no-matches and HEX alpha formatting, alias diagnostics and preserved non-color/ramp controls. Typecheck and relevant affected tests; build for integration. Do not repeat the full numerical/domain suite without a concrete risk.
- One bounded Chrome pass in an isolated representative project: mixed-type nested/empty/root groups, filtering with an out-of-view dirty token, clear/reveal, guarded ramp entry/departure under D-1, keyboard disclosure/select, and desktop plus production compact drawer/list layout. Verify type/layer readability, long-path wrapping, focus and no overflow. Existing user data must not be modified merely for evidence.
- Source review for authored-state immutability, command gates, presentation ownership and icon/dependency conventions; ordinary realistic project size only. No new maximum-size performance guarantee. Screen-reader certification, other engines, broad stress and earlier deferred campaigns remain excluded.

Use the [shared proportionate rules](../workflow/agent-roles.md#proportionate-verification). Proposed ceiling is 30 aggregate verification minutes/two harness-repair cycles for this increment, subject to coordinator accounting before substantial implementation verification. Analyst preparation consumed approximately 10 minutes of source/requirements checking and zero harness repairs; preceding designer/coordinator effort is not known here and must be carried forward rather than treated as zero. Thus at most approximately 20 minutes remain before accounting for that effort. Stop at either limit or earlier if tooling dominates; record failed/unverified criteria without weakening them. No automatic extension or restart.

No unresolved substantive decision is identified within this draft. Human final agreement should confirm the recorded D-1/D-2/color amendments and the resulting contract/design; it is separate from permission to implement. Later human acceptance can focus on whether real mixed-type groups and retained filters make browsing understandable, not repeat the entire automated checklist.

## Review baseline and delivery plan

Analyst review base: `aee127f8199cc9285b0f98325c1bc1e7c67bdfdb`; working tree clean at the start of this review. SHA-256 of reviewed artifacts:

- `prototypes/group-navigation-v1/index.html`: `4944bb11464fa772055ca83c875e55855a8806429f1a07675f36e40795a7af11`.
- `prototypes/group-navigation-v1/DESIGN-V1.md`: `99e9cd14865ad41c3b01f055508e12af1e364a31f5e79e9854e11685ab0be709`.

Follow-up artifact identity (bounded source consistency check, not final design acceptance): HTML SHA-256 `051d92cfb1a7de93309c71be79f45ba739a95888e4a6a9d512f9d992c0bfd7fb`; design notes SHA-256 `687b7683d827b8dc211b38d102506335944a19c6bbe63e98f4aafea03184c520`.

1. Coordinator reconciles design notes with agreed D-1/D-2/color amendments, then records final contract/design agreement and implementation authorization separately.
2. Fresh developer reads that identified agreement, implements the bounded navigation/filter and list integration, preserves authoring owners, and supplies focused evidence plus the affected-tree check.
3. Pause edits; fresh independent reviewer receives the agreed artifacts and stable exact implementation diff/new files, without developer conclusions in the initial brief. Recheck only actionable findings and affected criteria within the shared allowance.
4. Append completion evidence here and update the status handoff. Staging, committing and pushing remain user-owned.

Suggested planning commit: `docs: define group navigation and token filter contract`.


## Implementation authorization — 29 November 2026

The user agreed this contract and authorized implementation, including the amended
V1 design and D-1/D-2/color-display decisions. Earlier pending-agreement statements
above describe preparation history and are superseded by this authorization.
Implementation baseline: `786722e1f9a390fdb357e2fc929964ee4ac12c67`, clean working tree.
The contract controls production adaptation where the illustrative prototype differs.

Verification accounting before implementation: retain the 30-minute aggregate
ceiling and two harness-repair cycles. Analyst source review used approximately
10 minutes; prior designer/coordinator verification is estimated at 5 minutes
(exact history unavailable). Approximately 15 minutes remain: developer 8,
independent reviewer 5, coordinator/recheck reserve 2. No earlier stopped campaign
is reopened. Ordinary implementation time is separate from verification effort.


## Completion evidence — 29 November 2026

Implemented against baseline `786722e1f9a390fdb357e2fc929964ee4ac12c67`.
Group-first navigation replaces the type/layer tree, with independent catalogue
filters, identity-safe subtree counts/type summaries, empty groups and Ungrouped.
The list shows full paths, responsive type/layer metadata, and exact-alpha-aware
HEX previews. Explicit Edit ramp preserves existing departure guards; selection,
creation, diagnostics and history remain coordinated by existing owners.

### Verification and review

- Developer: all typecheck scopes and 28 focused presentation tests passed. Build
  passed before the final accessible-select-label/component extraction; subsequent
  typecheck covered those changes. Compact-label correction passed its affected
  rendering file (8 tests). No final build rerun was performed.
- Isolated Chrome: real project/token creation, Boolean no-match filtering,
  selected-token reveal/filter reset, and 390px viewport overflow check passed.
  The screenshot shows the edited Lightness value 0.2 after filter/reveal. The
  harness's draft assertions are conditional, so this is evidence of the observed
  path, not unconditional automated draft-retention coverage.
- Evidence: [browser script](../../output/increment-025/browser-check.mjs),
  [wide capture](../../output/increment-025/dtw025-wide.png),
  [narrow capture](../../output/increment-025/dtw025-narrow.png). Captures precede
  the compact-label correction. The script uses a local installed browser/runtime
  path and is recorded evidence, not a portable CI test.
- Independent reviewer checked the stable tracked implementation diff (SHA-256
  `eb26113a2c6ec7e662ebb59e69fa389fd0cf891a9695a0d674c17eaba1b39626`)
  and new GroupBranch/ContainedTypes files. Source review supported identity/filter
  behavior, guard ownership, aliases/HEX, creation defaults, and affected-tree
  placement; TypeBranch has no remaining production consumers.
- One P2 finding: compact rows lacked explicit Type/Layer labels. Developer added
  wrapping labels and focused assertions; independent source recheck resolved P2.
  No other demonstrated defect was found in the bounded review.

### Limits and handoff

Mixed/nested group interaction, navigation keyboard behavior, ramp departure
prompts, history/readback recovery, long-path wrapping and four-column runtime
rendering were not browser-exercised. Pure/source checks do not substitute for
those runtime checks. The wide capture remains below the four-column content-width
threshold. Broader accessibility/other-engine/retention/numerical campaigns remain
excluded and earlier acceptance gaps are unchanged. No authored user project was
modified for verification.

Accounting: prior preparation estimated 15 minutes; developer 7.5 minutes plus
0.5-minute correction check; reviewer 5 minutes; coordinator artifact inspection
approximately 0.5 minute. Two harness locator-repair cycles are consumed. Independent correction recheck used approximately 0.25 minute; final documentation
check approximately 0.25 minute: total estimated 29 minutes. Verification is
stopped after the focused checks; no further browser campaign is started. Human acceptance is pending.
Staging, committing and pushing remain user-owned.

Suggested implementation commit: `feat: browse namespace groups with independent token filters`.


## User-requested toolbar refinements — 29 November 2026

The user requested and authorized five small follow-up changes: Edit ramp precedes
New group and New token in the main toolbar; per-token Ramp actions are removed;
Search tokens receives a visible label; Type and Layer share its surface background;
the sidebar New group action is removed. This supersedes AC-6/D-1's retention of
member Ramp buttons. Ramp editing now uses the selected ramp group's toolbar action.

Implemented with obsolete row/navigation callbacks removed. Select uses the shared
class merger so explicit background overrides reliably replace its default.
Presentation typecheck, 24 focused rendering/helper tests and whitespace checks
passed. Read-only live inspection confirmed toolbar order, no row Ramp/sidebar
creation buttons, aligned fields and identical computed backgrounds. No authored
data was modified. Implementing-agent review only; wider qualification was not
restarted. This separately requested follow-up used approximately three minutes
of focused checking and no browser harness repair.

**Completed and user-accepted — 29 November 2026:** the user confirmed these five
refinements look good and explicitly requested recording acceptance. This closes
the follow-up visual acceptance only; broader Increment 025 acceptance and prior
verification limits remain unchanged.

Suggested commit: `fix: streamline token toolbar actions and filter fields`.
