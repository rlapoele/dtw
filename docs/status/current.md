# Current Project Status

> Last updated: 29 November 2026
>
> Phase: Increment 025 implemented and independently reviewed; human acceptance pending. Increment 024 implemented and independently reviewed; bounded follow-up complete, human acceptance pending. Increment 023 implemented and independently reviewed; user acceptance pending. Increment 022 completed, independently reviewed and user-accepted; verification limits retained. Increment 021 implemented and independently reviewed; user acceptance pending. Increment 020 completed, independently reviewed and user-accepted; verification limits retained. Increment 019 completed, independently reviewed and user-accepted; verification limits retained. Increment 018 implemented and independently reviewed; runtime acceptance gaps remain. Increment 017 implemented and independently reviewed; user acceptance pending. Increment 016 completed, independently reviewed and user-accepted; verification limits retained.
> Increment 015 completed, independently reviewed and user-accepted; Increment 014
> completed and user-accepted. Earlier qualification limits retained. Increment 013 implemented/reviewed;
> earlier acceptance gaps preserved
>
> Applied projects remain browser-profile/origin local. Drafts/forms remain
> session-only. Applied Undo/Redo history is session-only; drafts/forms remain separate.

## Navigation toolbar refinements — 29 November 2026

The [Increment 025 follow-up](../increments/025-group-navigation-and-token-filters.md#user-requested-toolbar-refinements--29-november-2026)
moves Edit ramp before the creation buttons, removes row Ramp and sidebar New group
actions, labels Search tokens and matches both filter backgrounds to it.
Presentation typecheck, 24 focused tests and read-only live layout/background checks
passed. **Completed and user-accepted:** on 29 November 2026 the user confirmed
these refinements look good and requested recording acceptance. This acceptance
covers the five toolbar/filter refinements; prior qualification limits and the
broader Increment 025 acceptance status remain unchanged.

## Group-first navigation implementation authorized — 29 November 2026

The user approved the [V1 proposal](../../prototypes/group-navigation-v1/DESIGN-V1.md)
for analyst review. A separate analyst prepared the
[Increment 025 contract](../increments/025-group-navigation-and-token-filters.md).
It covers the namespace group tree, independent type/layer filters, full token
paths, Name → Value → Type → Layer columns and distinct Heroicons Outline icons.
The prototype's seven type glyphs were checked against the installed Heroicons
Outline package. Spacing/sizing remain groups containing Dimension values.

The user agreed that selecting a ramp group browses tokens, with an explicit
Edit ramp action; compact rows show labeled Type/Layer metadata; color list values
use six-digit HEX for exact alpha 1 and eight-digit HEX otherwise. Inspector
precision and authored data remain unchanged. The amended
[interactive mockup](../../prototypes/group-navigation-v1/index.html) illustrates
Edit ramp and a translucent color; desktop inspection confirmed the ramp action
alongside the token list. Its compact layout is illustrative; the contract records
the agreed metadata adaptation.

Review was bounded source/requirements review, not production qualification.
The user agreed the contract and amended design and authorized implementation.
Group navigation/filtering, explicit ramp entry, responsive list metadata and
HEX previews are implemented. Typecheck, 28 focused tests and build passed (build
predates final small presentation edits). Independent source review found one
compact-label mismatch; it was fixed and all 8 affected rendering tests passed.
Independent source recheck resolved the finding.

Isolated Chrome exercised creation, filtering/reveal with a visible retained draft,
and 390px overflow. Mixed-group/ramp/history interactions and four-column runtime
rendering remain untested in the browser; earlier verification limits remain.
See the contract completion evidence for details and accounting. Next: user visual acceptance. Staging/committing/pushing remain
user-owned. Suggested commit: `feat: browse namespace groups with independent token filters`.

## Namespace headings separated from filters — 29 November 2026

The [heading convention](../project/presentation-conventions.md#namespace-heading-and-filter-context--29-november-2026)
now separates group/root location from type/layer context. Unscoped locations retain
All tokens; sidebar organization is unchanged. Presentation typecheck, three focused
rendering tests and whitespace checks passed. Live desktop inspection showed blue
with Type: Colors · Layer: Primitive beneath it. The app showed its editing-paused
retention notice during inspection; no recovery action or draft edit was performed.
Root, nested paths and unrestricted scopes were covered by rendering tests.
Human acceptance pending. Suggested commit: `fix: separate namespace headings from token filters`.

## Stacked field labels aligned — 29 November 2026

The user requested the Layer label's spacing across stacked form fields. Shared
Field and standalone description/component labels now use the
[0.25rem convention](../project/presentation-conventions.md#stacked-form-label-spacing--29-november-2026).
Presentation typecheck and whitespace checks passed. Live inspector measurements
confirmed 4px for Description, Layer, color-space/scale, HEX, components and Alpha.
Dialog and ramp consumers were source-reviewed; no form values were changed.
Existing unrelated toggle edits were preserved. Human visual acceptance pending.
Suggested commit: `style: standardize stacked form-label spacing`.

## Inspector color comparison refined — 29 November 2026

The [comparison layout](../project/presentation-conventions.md#inspector-color-comparison--29-november-2026)
now gives token/ramp-step names full width and places swatches underneath, without
visible Current/New labels. Only changed active color drafts reveal the new swatch.
Presentation typecheck, 19 focused comparison/session tests and whitespace checks
passed. Live desktop inspection confirmed the unchanged token has one swatch below
its name. Changed drafts and ramp variants were not browser-replayed; existing user
input was left intact. Implementing-agent review only; human acceptance pending.
Suggested commit: `fix: refine inspector color comparison layout and visibility`.

## Workspace title given full width — 29 November 2026

The user requested placing creation buttons alongside the Tokens eyebrow so the
current path can use the row below. The
[toolbar layout](../project/presentation-conventions.md#workspace-title-and-actions--29-november-2026)
is implemented. Live desktop inspection confirmed Colors / Primitive / blue fits
on one line at the annotated width. Presentation typecheck, two existing toolbar
rendering tests and whitespace checks passed. No application state or draft was
changed by the verification. Human visual acceptance remains pending.
Suggested commit: `style: give workspace titles a full-width row`.

## Side-panel padding aligned — 29 November 2026

Navigation and inspector horizontal insets now follow the
[shared padding convention](../project/presentation-conventions.md#side-panel-horizontal-padding--29-november-2026):
16px at the default root size at every breakpoint, without horizontal breakpoint
variants, following the user's refinement. Expanded chevron buttons are offset
outward to align their icon centres; collapsed rails stay compact.
This covers token/ramp title blocks, group/ramp content, ramp actions, project
content and navigation/header spacing. Presentation typecheck and whitespace
checks passed after the refinement. The live tablet empty inspector was visually
checked; the earlier desktop collapse/reopen check predates this refinement.
Other variants were source-reviewed only.
Implementing-agent review; human visual acceptance pending. No broader
qualification restarted. Suggested commit: `style: align side-panel horizontal padding`.

## Inspector empty state and diagnostic navigation accepted — 29 November 2026

**Completed and user-accepted.** On 29 November the user confirmed both fixes
look good and subsequently reported committing them. The inspector empty state
fills the available height below its header and vertically centers its message.
Live browser measurements confirmed matching container/empty-state heights and
zero vertical centering offset; presentation typecheck and whitespace checks passed.

The user requested removing All content from main navigation. The shared pane/drawer
navigation entry and unused callback are removed; **Project diagnostics → Inspect
all content** remains available even with no reported issues. The
[placement amendment](../project/presentation-conventions.md#diagnostic-inventory-access--29-november-2026)
supersedes the earlier navigation requirements without changing inventory behavior.
Presentation typecheck and 11 focused tests passed. Live browser verification
confirmed the absent navigation item and opening the complete 2-group/13-token
inventory through diagnostics. Shared drawer wiring was source-reviewed, not
browser-replayed. Implementing-agent review only; no broader qualification reopened.
Acceptance covers these two fixes only; earlier increment acceptance and deferred
qualification remain unchanged. No further work is pending for these fixes.

## Ramp inspector container aligned — 27 November 2026

The user subsequently authorized extracting shared InspectorPane. Both inspectors
now use it, retaining their original DOM elements, content and portal target.
[Extraction evidence](../planning/ramp-inspector-refinements.md#shared-inspectorpane-extraction--27-november-2026)
records passing presentation typecheck and six focused tests; no browser campaign
restarted. The previous uncommitted correction is preserved. Suggested combined
commit: `refactor: share inspector pane container`.

The annotated missing left border is corrected. Ramp inspector shell utilities now
match the regular inspector, including the mobile top-border treatment and clipping.
The portal and draft ownership remain unchanged.
[Bounded evidence](../planning/ramp-inspector-refinements.md#inspector-container-border-follow-up--27-november-2026)
records passing presentation typecheck and production compilation. Visual acceptance
remains pending; no broader verification restarted. Staging, committing and pushing
remain user-owned. Suggested commit: `fix: align ramp inspector container with token inspector`.

## Fully rounded shared action buttons — 27 November 2026

The annotated Projects actions and equivalent action buttons across the app now
use `rounded-full` through shared `ui/Button` size definitions.
[Convention and bounded checks](../project/presentation-conventions.md#fully-rounded-action-buttons--27-november-2026)
record the scope and passing production compilation. Visual acceptance remains
pending; no state or behavior changed. Staging, committing and pushing remain
user-owned. Suggested commit: `style: make shared action buttons fully rounded`.

## Native shared inspector disclosures — 26 November 2026

The user authorized native disclosures after checking heading and form support.
InspectorSection now uses details/summary with an external visually hidden heading,
existing caller-owned open state, mounted fields and an always-reachable footer.
[Convention, sources and bounded evidence](../project/presentation-conventions.md#native-inspector-disclosures--26-november-2026)
record passing presentation typecheck, six affected tests and an isolated Chrome
component check. Verification stopped; full-app visual acceptance and screen-reader
or other-engine checks remain unperformed. User drafts were untouched. Staging,
committing and pushing remain user-owned.
Suggested commit: `refactor: use native disclosures in shared inspector sections`.

## Ramp color summaries rounded — 25 November 2026

The user's creation-review annotation is addressed with the existing four-decimal
display formatter across ramp preview and seed summaries, including alpha. Exact
values remain available in titles and stored precision is unchanged.
[Follow-up evidence](../planning/ramp-inspector-refinements.md#color-summary-precision-follow-up--25-november-2026)
records the focused checks and limits. Human visual acceptance remains pending;
the open creation draft was not manipulated. Staging, committing and pushing remain
user-owned.

## Projects aligned with fluid token panels — 25 November 2026

The user requested the same panel sizing and balanced desktop columns on Projects.
Both screens now share the fluid width token. Projects' empty left track matches
the inspector on desktop and disappears below 1120px; the existing below 880px
browse/inspect behavior remains. Live Firefox at 1303px measured 325.75px side tracks
and 651.5px workspace; populated inspector controls/metadata fit their pane.
[Convention and bounded evidence](../project/presentation-conventions.md#centered-projects-and-common-rails--18-november-2026)
record compilation success and remaining limits. Tablet/mobile source-reviewed only;
no broad qualification. Checks stopped at approximately five of eight minutes.
Project data and selection were preserved. Staging, committing and pushing remain
user-owned. Suggested commit: `fix: align projects with fluid workbench columns`.

## Fluid workbench panels accepted — 25 November 2026

The user requested narrower panels on laptop screens and approved equal fluid widths.
TokensWorkbench now uses 320–400px panels at the default root size, with 25vw between
those limits. Projects, collapse behavior, responsive modes and editor state remain
unchanged. The user visually accepted the live Firefox result as much better.
[Convention and evidence](../project/presentation-conventions.md#equal-expanded-side-panels--18-november-2026)
record the small CSS change and limits. Vite compilation and whitespace checks passed;
the existing bundle advisory remains. Checks stopped after visual acceptance at about
three of eight minutes, no repairs; no populated-inspector or breakpoint sweep ran.
The three existing form-control edits were preserved. Staging, committing and pushing
remain user-owned. Suggested commit: `fix: adapt workbench panel widths to laptop screens`.

## Two-stage ramp creation implemented — 24 November 2026

Agreed V4 and the valid-name prerequisite are implemented and independently reviewed.
Configure combines group identity, seed, scale and placement; Review is read-only
and final Create saves everything together. Invalid identity disables ramp fields
without clearing their draft. Existing ramp behavior and save ownership remain.
[Completion evidence](../project/workbench-layout/color-ramp-creation-v4.md#implementation-completion--24-november-2026)
records 52 focused tests and all typechecks, then four affected tests/typechecks after
the Auto-after-Advanced correction. Independent recheck found no remaining actionable
findings. Isolated Chrome confirmed identity gates, preserved drafts, Enter/Back,
corrected Auto placement, narrow 20-member review and final Create with one history
entry. Approximately24/30 aggregate minutes, one harness repair; checks stopped.
Fault paths, exhaustive keyboard and broad qualification remain untested. Next:
user acceptance of the creation flow. Staging, committing and pushing remain user-owned.

### Agreement and preparation history

The user requested proceeding with one configuration form followed by review.
The separate designer prepared [creation V4](../project/workbench-layout/color-ramp-creation-v4.md)
and its static wireframe: identity, seed, scale and placement together; read-only
review followed by the existing atomic Create. Advanced and required gamut decisions,
draft preservation, ordinary group creation and saved-ramp Apply semantics remain.
The user approved V4 for focused analyst review. The separate analyst found no new
product decision or material conflict beyond the intended stage amendment. Its
[integration requirements and eight proposed criteria](../project/workbench-layout/color-ramp-creation-v4.md#focused-analyst-review--24-november-2026)
cover mounted draft preservation, complete validity/Auto guards, visible failures,
departure protection, stage-aware submission and full review access.
The user subsequently chose to keep ramp fields disabled until the group name and
parent/path validation are error-free. V4 now records this prerequisite in place of
the proposed ramp-first dirty-state handling; invalidating identity preserves the
existing ramp draft while disabling its controls. This direct user amendment has
not triggered another review or implementation.
The user agreed V4 with the valid-name prerequisite and authorized implementation
and independent review. Active AC-1 and the owning direction now record Configure
then read-only Review. The implementation verification plan allowed 30 aggregate
minutes and at most two harness repairs, focused UI checks only.
Prior review evidence below remains historical; previous campaigns are not restarted.
No application changes or runtime checks ran. Review stopped at approximately eight
of ten aggregate minutes, zero repairs. Earlier verification campaigns remain stopped.
Staging, committing and pushing remain user-owned.

## Ramp and inspector refinements implemented — 24 November 2026

Latest annotations are implemented: clean ramps disable Apply/Discard, and ramp-step
inspection uses the same shared visual components as regular token inspection,
with ramp-specific controls and one shared save boundary retained. The user's
explicit visual-parity clarification is recorded in the refinement record.
237 presentation tests and all typechecks passed; final sticky-heading correction
passed50 affected tests and typechecks. Independent review's focus finding was
corrected and rechecked, with no remaining actionable issues. Browser checks
confirmed clean/edit/discard action transitions and the final inspector presentation.
Approximately20/30 minutes, one harness repair; this check stops here. User acceptance
remains pending; staging, committing and pushing remain user-owned.

The subsequent three heading annotations are also implemented: normal/ramp groups
share the heading and pencil rename control; duplicate toolbar rename is removed.
Ramp settings uses aligned ghost navigation and appears only when the settings
inspector is not already visible. Presentation typecheck and11 focused tests passed;
independent review's collapsed-inspector finding was corrected and rechecked.
Browser checks confirmed heading, alignment and settings navigation. Evidence and
limits are in the refinement record below. User acceptance remains pending.

The user authorized direct implementation of eleven browser annotations after the
focused designer assessment. [Outcome and evidence](../planning/ramp-inspector-refinements.md)
record the aligned ramp matrix, rounded readouts, centered step metadata, shared
controls, corrected inspector hierarchy and visibly disabled member Layer.
The redundant Back to ramp was removed; existing narrow shell Back was verified.
62 targeted tests and all typechecks passed; independent review found no remaining
actionable findings. Browser checks used the saved neutral ramp without saving edits.
Approximately25/30 aggregate minutes, zero harness repairs; checks stopped.
Next: user acceptance. The user's separate question about two-stage creation is
recorded as a proposal only; creation already saves on its final Create action.
Staging, committing and pushing remain user-owned.

## Token-list disclosure and ramp access implemented — 24 November 2026

The user approved the designer's direction for compact authored-space summaries,
optional other-space disclosure, and an actionable ramp membership indicator.
[Interactive prototype V1](../../prototypes/token-list-disclosure-v1/DESIGN-V1.md)
was accepted by the user, who authorized a focused analyst review only.
The [review and acceptance criteria](../planning/token-list-disclosure-review.md)
found no material design contradiction or new product decision. Integration must
preserve authored/resolved distinctions, stable-ID membership, independent controls
and existing draft/navigation guards. The presentation conventions now record the
approved visibility change. Focused prototype checks remain recorded in V1.
The user agreed the reviewed criteria and authorized this bounded follow-up.
Implementation and independent review are complete with no actionable findings.
Rows now expose other color spaces on demand; explicit ramp members provide a
control opening their saved ramp through existing departure guards.
57 targeted tests and all typechecks passed. Browser checks covered disclosure,
keyboard collapse and narrow layout. Actual ramp navigation/dialog-close focus was
not browser-replayed; controlled owner tests and source review cover state/guards.
The [completion evidence and limits](../planning/token-list-disclosure-review.md#implementation-outcome--24-november-2026)
record approximately 25/30 cumulative minutes and 2/2 harness repairs; checks stop.
Next: user manual acceptance of the two changes. No further product decision needed.
Earlier verification stopping decisions remain closed. Staging, committing and
pushing remain user-owned.

## CSS/Tailwind maintenance completed — 24 November 2026

The user requested stylesheet cleanup before further ramp annotations.
[Audit and completion evidence](../planning/css-architecture-cleanup.md) record the
layer/token/dimension consolidation and three responsive modes. Utilities intentionally
override component styles; application selector rules no longer use unlayered CSS.
Notification and preview chrome use shared colors, and ordinary dimensions use the
Tailwind spacing scale with documented exceptions. State/domain behavior is unchanged.

Final build/all typechecks and focused tests passed. Independent review found and
rechecked one corrected toast measurement mismatch. Representative in-app browser
checks covered actual480/1000/1280px widths; limits are in the audit. Checks stopped at
approximately30/30 aggregate minutes, zero repairs. Earlier qualification stays closed.

Next: user ramp annotations/manual review. The user reports many UI details to adjust
and difficulty finding how to reopen a saved ramp; this cleanup does not settle those
interaction changes or claim user acceptance. Staging/committing/pushing remain user-owned.
Suggested commit: `refactor: consolidate presentation styles and responsive modes`.

## Increment 024 bounded follow-up completed — 23 November 2026

The user-authorized follow-up resolved the ramp file-organization finding and added
focused recovery and browser evidence. Actual owners now contain private support
components; shared fields remain at their common workbench owner. Focus defects found
during checks were corrected. Independent final review found no remaining actionable
finding within this scope. [Follow-up results and exact snapshot](../increments/024-color-ramp-authoring.md#bounded-follow-up-results--23-november-2026)
retain the evidence and limits; the prior implementation review remains historical.

Focused tests and final typechecks passed. Browser checks covered 20-step creation at
narrow width, last-step reachability, individual reference decisions, Unspecified,
Change/Cancel, saving and ordinary shadow-color refill. Final Back/one-shot-focus fixes
were source-rechecked, not browser-replayed. Recovery fixtures cover stale rejection
and exactly-once reconciliation of committed unknown writes; visible UI draft retention
under faults, unknown non-commit and ownership-loss paths remain unverified here.

The follow-up stopped at approximately 30/30 aggregate minutes, zero harness repairs;
prior 45-minute consumption and earlier qualification limits remain intact. No broad
numerical, retention stress or engine qualification restarted. Implementation and the
authorized follow-up are done; next is human product acceptance, not another automatic
verification campaign. Settled decisions remain closed. Staging, committing and pushing
remain user-owned. Suggested commit:
`fix: organize ramp components and close focused verification gaps`.

## Increment 024 final analyst review completed — 23 November 2026

The user-authorized separate [final consolidated analyst review](../increments/024-color-ramp-authoring.md#final-consolidated-analyst-review--23-november-2026)
found **no material contradiction, implementation-blocking contract gap or new product
decision** across the accepted flows, numerical draft, persistence/history/backup and
validation integration. The coordinator corrected only stale wording that still
requested completed D1/D5 preparation. Settled decisions remain closed.

Historical next gate (subsequently satisfied): user full-contract agreement and explicit
implementation authorization with a bounded essential verification plan. The historical
neutral observation and future numerical/integrity checks remain evidence obligations;
a successful document review does not establish runtime or numerical correctness.
No numerical, browser or retention qualification restarted.

Review/checks stopped at about 9/12 aggregate minutes (analyst 6, coordinator 3), zero
repairs. Local links and whitespace passed. Changes are documentation only; leave
staging, committing and pushing to the user. Suggested commit:
`docs: record final color ramp contract analyst review`.

## Ramp persistence and validation preparation completed — 23 November 2026

The user authorized simple metadata/history/backup/validation preparation, with no
implementation. A separate analyst and coordinator prepared the
[technical integration contract](../increments/024-ramp-persistence-and-validation.md):
optional group metadata, token-owned protection, session-only draft continuity, one
atomic creation/Apply command, existing whole-snapshot history, and authored version 4
for ramps plus incomplete composites. Existing backup and retained-record envelopes
remain. Baseline-aware validation permits unchanged pre-existing problems while
rejecting new/changed integrity errors; no global diagnostic suppression.

No additional user behavior decision was identified. The currently identified numerical,
D5 and AC-15 preparation gaps now have concrete drafts. Next: the focused final
consolidated analyst check against accepted UX and owning contracts, then user
full-contract agreement and explicit implementation authorization. Nothing is implemented
or numerically validated by this preparation. No accepted UX was redesigned.

Document/source checks stopped at about 10/12 aggregate minutes, zero repairs. Local
links and whitespace passed. No tests, numerical, browser or retention qualification
restarted. Leave staging, committing and pushing to the user. Suggested commit:
`docs: specify ramp persistence history and validation integration`.

## Ramp numerical specification draft completed — 23 November 2026

The user requested completion of numerical details and agreed the below-zero explicit
adjustment, mirroring the upper cap. The separate analyst and coordinator completed
[the numerical draft](../increments/024-ramp-numerical-specification.md): exact endpoint
conversion without provenance metadata, chosen-space adjusted seeds, final serialized
candidate validation, deterministic fitting mechanics and exact-alpha preview keys.
No currently identified numerical product question remains open in that draft.

This is specification completion, not final acceptance or numerical proof. Boundary,
neutral, fitting, adjustment, repeatability and preview behavior still need essential
implementation checks; the historical neutral-rounding observation is unresolved.
No numerical, browser or retention qualification restarted. Document/source checks
stopped at about 7/8 aggregate minutes, zero repairs; links and whitespace passed.

Next: prepare D5 metadata/history/backup representation and AC-15 validation integration,
then obtain the focused final consolidated analyst check and user contract agreement/
implementation authorization. D1's technical draft remains subject to that review.
No implementation is authorized. Leave staging, committing and pushing to the user.
Suggested commit: `docs: complete ramp numerical specification draft`.

## Ramp numerical technical draft prepared — 23 November 2026

The user authorized the next specification task. The separate analyst and coordinator
prepared a [concrete D1 technical draft](../increments/024-ramp-numerical-specification.md)
for calculation/rounding order, fixed-lightness/hue gamut fitting, seed classification
and sRGB-plus-exact-alpha preview comparison. Source inspection found clipping
fallbacks in installed gamut helpers, so adopting them wholesale would not preserve
the agreed generated-color behavior. No new backend or implementation is proposed.

The user subsequently agreed a previewed upper-lightness cap for calculable extended
seeds: show original/adjusted values, explain capping to 100% and any chroma reduction,
and require acceptance before replacing the draft seed. Preserve alpha and existing
save/Restore original/position rules; adjusted white requires step 50. This replaces
the earlier edit-only recommendation for above-range lightness.

At this stage, cross-space exact-endpoint classification, adjusted-seed representation
and below-zero handling remained open; the subsequent completion above addresses them.
Mapping details remain proposed, not validated. D1 remains subject to final review,
alongside D5 metadata/versioning and AC-15 validation integration. Final contract
agreement and implementation authorization remain required.

Document/source checks stopped at about 7/8 aggregate minutes, zero repairs. Local
links/whitespace checked. No numerical calculations, tests, browser, rendering or
retention qualification restarted. The neutral-rounding observation remains unresolved.
Leave staging, committing and pushing to the user. Suggested commit:
`docs: agree explicit seed lightness adjustment`.

## Ramp numerical decisions: repeated-preview comparison agreed — 23 November 2026

At the user's request, the coordinator and a separate analyst prepared a
[D1 numerical-policy proposal](../increments/024-color-ramp-authoring.md#d1-proposal-preparation--23-november-2026)
from existing decisions, comparison notes and the current conversion boundary.
The user agreed default endpoint chroma at 5% of seed chroma on the light side and
15% on the dark side, before gamut fitting, and requested a way to customize these
parameters for Retained/Restrained. Customization is explicitly outside Increment 024,
which uses the agreed defaults without extra controls. Revisit customization most
likely with general system preferences; placement and details remain undecided.
Generated out-of-target colors should automatically reduce chroma while
preserving calculated lightness/hue and alpha; seed adjustment still requires explicit
acceptance. The owning direction and D1 record these agreements.

The user also agreed reuse of the existing bounded conversion policy: up to 12
significant digits with ties-to-even rounding for generated coordinates, exact
prepared seed/alpha preservation and repeatable generation from versioned recipe
inputs rather than rounded previews. Formatting precision is not an accuracy guarantee.

Incomplete-seed handling is also agreed: missing hue is allowed only in existing
exactly-powerless cases (such as OKLCH chroma zero). Otherwise preserve input and
explain what is needed before generation. No invented hue or obsolete preview Apply.

Repeated-preview comparison is agreed: derived 8-bit sRGB color plus alpha,
independent of preview background. Notices describe preview matches, not authored
equality. Exact mapping, quantization and alpha comparison precision remain open.

Next: prepare the remaining D1 technical specification from these agreed behaviors,
surfacing any genuine product choice separately. Exact mapping/tolerances and the
recorded neutral-rounding observation remain unresolved; no production numerical
contract is claimed complete. D5 metadata/versioning and AC-15 validation integration
remain outstanding. Final contract agreement and implementation authorization remain
required.

Document/source checks stopped at about 6/8 aggregate minutes, zero repairs. Local
links and whitespace passed. No numerical scripts, tests, rendering, browser or
retention qualification ran. Changes remain for user staging/commit/push.
Suggested commit: `docs: agree ramp repeated-preview comparison`.

## Ramp field review/refill V1 analyst review completed — 23 November 2026

The authorized designer prepared [two focused sheets and interaction notes](../project/workbench-layout/color-ramp-field-review-v1.md):
field-aware reference review preserving V4, and later missing-color refill in the
ordinary token inspector. Each decision retains token/layer/field identity; Unspecified
clears only that field. Refill uses owned Literal color/Reference controls and the
ordinary token Apply/Cancel boundary after the ramp draft has ended. No full composite
editor or second save inside ramp review is proposed.

The coordinator visually inspected both PNGs and corrected/rechecked one crowded
caption. SVG XML, local links and whitespace passed. Static checks stopped at about
11/12 aggregate minutes, zero harness repairs; the renderer required a permission-only
retry, with no harness changes. No runtime/numerical/retention qualification restarted.
The user accepted the flow for focused analyst review. The separate analyst reviewed
committed snapshot `1ec4abd` and found no material contradiction or new interaction
gap. [G1/G2 are covered at design-contract level](../increments/024-color-ramp-authoring.md#field-reviewrefill-v1-analyst-review--23-november-2026);
only stale lifecycle wording needed reconciliation. The focused review/checks stopped
at approximately 7/8 aggregate minutes, zero repairs. No artwork changes or new
qualification runs.

Next recommended preparation: D1's production numerical proposal, followed by D5's
metadata/versioning proposal. Production refill eligibility/operations and AC-15
validation integration remain outstanding. Final Draft 024 agreement and explicit
implementation authorization are still required. Leave staging, committing and
pushing to the user. Suggested commit:
`docs: record field review V1 analyst outcome`.

## Increment 024 consolidated review completed — 23 November 2026

The user-authorized separate analyst review of the minimal incomplete-composite
contract and later ramp decisions found the behavior coherent; no broader model
or repair system is needed. [Findings and dispositions](../increments/024-color-ramp-authoring.md#focused-consolidated-analyst-review--23-november-2026)
record two corrected documentary inconsistencies: whole-color versus field-only
Unspecified in AC-21, and overbroad V3 wording about discarded edits.

Next: prepare one small field-aware reference review/refill handoff, preserving V4.
It must distinguish token/layer/field occurrences and show how a cleared field or
Unspecified color token is filled again. Surface material interaction changes to the
user before further analyst review. Numerical policy, metadata/versioning and
unaffected-work validation integration remain open. No final contract agreement or
implementation authorization. This follow-up stopped at approximately 10/12 aggregate
minutes, zero repairs; document/link/whitespace checks only. Earlier qualification
stops remain unchanged. Leave staging, committing and pushing to the user.
Suggested commit: `docs: record consolidated ramp and composite review`.

The earlier entries below retain preparation history; their pending-review and
next-step statements are superseded by this current entry.

## Increment 024 renewed analyst review — 23 November 2026

The authorized separate analyst review of accepted V4, retained V3 workspace and
consolidated Draft 024 found no material contradiction in settled behavior and no
need for a design revision. [Findings and dispositions](../increments/024-color-ramp-authoring.md#renewed-v4v3-analyst-review--23-november-2026)
record corrected review chronology and Manual/protection wording, plus the unresolved
V4 Change acceptance state now included in D2. No further UX polish was undertaken.

After review, the user agreed that an original saved step returning during
11 → 6 → 11 before Apply keeps its saved identity and original reference connections,
with fresh generated colors and cleared remapping choices. The
[owning decision](../project/guided-color-palette-generation.md#returning-saved-member-identity--agreed-23-november-2026)
and AC-13 record this. The user subsequently agreed that returning saved members
also retain their latest saved/pending descriptions and protection choices through
temporary absence. Count replacement resets manual colors and remapping choices;
it does not revert that metadata to saved values. The user also settled V4 Change:
opening it preserves acceptance; selecting a different target blocks Apply until
explicit acceptance or cancellation back to the previous accepted choice (AC-22).
Ordinary non-replacement Revert now restores the selected step's saved color,
Manual status, description and protection, preserving other steps and ramp settings
(AC-11, user agreement on 23 November).
The user then amended ordinary regeneration: seed, intensity and seed-position
changes regenerate all unprotected steps, including Manual colors; Protected alone
preserves colors. AC-9/12 and the owning direction supersede the earlier Manual
preservation rule. This amendment postdates the analyst review and needs a focused
consistency check before final agreement. The user then confirmed step by step that
Reset color to generated uses the latest draft recipe/settings, clearing Manual and
preserving description/protection (AC-11). The blue → green six-step example is
recorded in Draft 024; it is behavioral agreement, not numerical verification.
The user also agreed that a non-count seed edit invalidating the retained position
keeps the requested position visible and blocks Apply until explicit position
correction or a seed edit (AC-12). No silent repositioning.
Creation seed-description ownership is now agreed: only the final anchor token
receives it; after creation it is that token's ordinary description (AC-6).
The user retained the white-seed position rule and agreed clearer wording: “White
needs to start the ramp. Move the seed to 50 to generate darker steps.” A white seed
is supported; only its invalid retained position needs correction.
The user agreed that unchanged input does not establish Manual, while intentional
color edit-return retains Manual and can produce a metadata-only Apply (AC-9).
Exact black at 950 is the mirror of white at 50, allowing lighter preceding steps.
The user agreed Primitive-only membership and prohibited layer changes/clearing in
ordinary editing as well as the ramp inspector while a token belongs to a ramp
(AC-7). The user subsequently agreed literal-color-only membership, disabling
reference mode in both editors for members while allowing external tokens to
reference ramp steps. Assignment shape and incompatible-member recovery remain open.
The user agreed one Undo/Redo entry for each substantive ramp Apply, restoring or
reapplying the complete authored change together. Draft edits create no history
entries; unchanged Apply creates none (AC-16). Session-only history is unchanged.
The user agreed that returning draft-only steps retain draft identity and latest
description/protection, while colors regenerate and prior remapping choices clear
(AC-13). Only final members are created on Apply; omitted draft-only members remain
unsaved, and Discard abandons them. Technical representation remains open.
Creation Undo/Redo grouping is now agreed: successful creation has one entry for
group, steps and settings; Redo restores the same identities and authored data.
Creation navigation and cancellation create no entries (AC-16).
The user also agreed that individual members cannot be renamed or moved while in
a ramp, including through ordinary editing. Ramp group renaming remains allowed
(AC-15); no detach workflow is introduced.
Individual member deletion through ordinary editing is now prohibited as well;
step removal uses confirmed count replacement and its reference-resolution/shared
Apply rules (AC-15). Whole-group removal is not selected by this decision.
The user agreed one unconditional literal color per member, with no theme-dependent
values. Reusing the primitive palette through different semantic mappings is the
likely theme direction, not a finalized theme contract (AC-7/D3).
The user agreed that incompatible ramps remain inspectable but unavailable for
editing/regeneration, with precise diagnostics, preserved data and unaffected work
available. No dedicated repair workflow is included (AC-15). Technical integration
with existing project validation still needs preparation.
D4 source preparation is now recorded in the
[increment proposal](../increments/024-color-ramp-authoring.md#d4-preparation--source-findings-and-proposal-23-november-2026).
Existing typed-unassigned color data can represent Unspecified without breaking
reference identities. Direct shadow-color references need a separate mutation policy;
the initial proposal limited mutation to whole-color aliases and proposed blocking
unsupported direct composite references. That blocker remains undecided. The user
subsequently agreed saved incomplete composites with explicit missing fields and
automatically derived completeness, distinct from unsaved changes and invalid data.
The [shared model direction](../design-tokens/conceptual-model.md#saved-incomplete-composites)
and Draft 024 record field-level Unspecified preserving other composite content and
incoming chains. At the user's request, steps 1 and 2 are now complete:
[the minimal shared draft](../design-tokens/incomplete-composites.md) contains a separate
analyst's source assessment and the coordinator's proposed contract. It uses omitted
known fields, derived completeness, validated present values and the next shared
authored-schema version. No full composite editor, generic repair system or new
composite family is proposed. The current three composite schemas and snapshot
history provide the bounded starting point. Source/document preparation stopped at
approximately 9/10 aggregate minutes, zero repairs; no tests or qualification runs.
Next: agree the draft and prepare only the necessary field-review/completion details,
then perform the pending focused analyst consistency check. No implementation is
authorized. Ordinary editing of
typed-unassigned colors and unaffected-work validation also remain preparation.
This targeted source pass used approximately 8/10 aggregate minutes, zero repairs;
no tests or qualification runs. It is not a full renewed amendment review.
Listed D2 decisions are recorded; the focused consistency check of post-review
amendments, including this ordinary-editor restriction, remains pending.
D1–D5 still require preparation; full contract agreement and implementation are not
authorized. Document/source checks stopped at approximately 14/15 aggregate minutes,
zero repairs. No browser, numerical or retention qualification restarted. Leave
staging, committing and pushing to the user. Suggested commit:
`docs: draft minimal incomplete composite contract`.

The dated entries below retain earlier handoff evidence; their next-step wording is
superseded by this current entry and the owning increment.

## Ramp editing V4 UX accepted — 22 November 2026

The user accepted [V4](../project/workbench-layout/color-ramp-editing-v4.md) as good
enough for now. Stop further UX polishing; V4 owns compact confirmation/impact review
and V3 retains workspace/coverage context. The owning direction and Draft 024 record
acceptance separately from a renewed analyst check, full contract agreement and
implementation authorization. Remaining numerical, eligibility/reference, metadata
and ordinary-edit details remain open. No implementation, tests or qualification
restart. Markdown/whitespace checked. Suggested commit:
`docs: record ramp editing V4 UX acceptance`.

## Ramp review progressive disclosure V4 — 22 November 2026

The user reviewed V3 as covering the scenarios and agreed a focused UX refinement
for frequent use. [Editing V4](../project/workbench-layout/color-ramp-editing-v4.md)
proposes a shorter replacement confirmation with optional Details, inline individual
remapping acceptance, compact accepted choices and expandable information-only
impacts. Important Manual/Protected replacement consequences and downstream
Unspecified warnings remain visible. The familiar V3 workspace and agreed behavior
remain the baseline; no bulk acceptance or reduced safeguards are introduced.

Next: user reviews V4 before any renewed analyst check. V3 remains the coverage
reference. Numerical, eligibility/reference, metadata and remaining draft details
remain with Draft 024. No implementation, runtime qualification or V4 analyst
review occurred. Both renders were visually inspected; SVG XML, local links and whitespace passed.
Static checks stopped at approximately 8/10 aggregate minutes with zero harness
repairs; earlier limits remain stopped.
Suggested commit: `docs: simplify ramp review with progressive disclosure`.

## Ramp contract consolidation and editing V3 — 22 November 2026

The user authorized consolidation after the replacement/reference decisions. The
[active Draft 024](../increments/024-color-ramp-authoring.md) now incorporates those
agreements in its scope and acceptance criteria rather than an amendment pile over
contradictory rules. Historical V2 analyst findings remain labeled as historical.
The model, owning direction and open-question register reflect current protection
and replacement scope.

[Editing V3](../project/workbench-layout/color-ramp-editing-v3.md) provides the familiar
workspace/inspector, explicit count-replacement confirmation, conflict/departure
states and direct/indirect reference-impact review. Protected one-time prompts,
ordinary-token leftovers and automatic old-draft restoration are not active designs.
Next: user reviews V3, then explicitly approves any renewed analyst review. No V3
analyst review, final contract agreement or application implementation occurred.

Remaining preparation is limited to numerical policy, member/reference eligibility,
versioned metadata/history and a few ordinary-edit/repeated-draft details. Previously
settled product decisions are not reopened. Static checks and limits are recorded
in the draft and V3 notes; older qualification campaigns remain stopped. Leave
staging/committing/pushing to the user. Suggested commit:
`docs: consolidate ramp replacement contract and V3 wireframes`.

## Surviving seed position retained — 22 November 2026

The user agreed that count replacement retains a surviving, valid assigned seed
position. Preserve the exact recipe seed and generate around that position; manual
selection or explicit Auto recalculation remains available before Apply. The
[owning rule](../project/guided-color-palette-generation.md#disappearing-seed-position-on-replacement--agreed-22-november-2026)
and Draft 024 now cover both surviving and disappearing labels. Design/contract
consolidation and remaining open decisions are still pending. No implementation
or qualification restart. Markdown/whitespace checked. Suggested commit:
`docs: retain valid surviving ramp seed positions`.

## Disappearing seed position on replacement — 22 November 2026

The user agreed to use existing Auto placement when count replacement removes the
seed's assigned label, preserving the recipe seed and showing an editable result
before Apply without another confirmation dialog. The [owning rule](../project/guided-color-palette-generation.md#disappearing-seed-position-on-replacement--agreed-22-november-2026)
and Draft 024 distinguish this from reference-remapping proximity and historical
missing-position review. Next: decide surviving seed-position handling. No
implementation or qualification restart. Markdown/whitespace checked. Suggested
commit: `docs: use Auto placement for disappearing ramp seed steps`.

## Non-member ramp name conflicts — 22 November 2026

The user agreed that an occupied required name belonging to a non-member token
blocks replacement, without adoption or overwrite. The [owning rule](../project/guided-color-palette-generation.md#non-member-name-conflicts--agreed-22-november-2026)
and Draft 024 preserve the token and require a different count or ordinary name
resolution with draft guards. Next: decide seed-position handling when replacement
removes its current label. No implementation or qualification restart.
Markdown/whitespace checked. Suggested commit:
`docs: block ramp replacement on non-member name conflicts`.

## New replacement-step defaults — 22 November 2026

The user agreed that new replacement steps start Generated and unprotected,
without inheriting protection. The [owning default](../project/guided-color-palette-generation.md#new-replacement-step-defaults--agreed-22-november-2026)
and Draft 024 preserve explicit draft locking and surviving-step protection.
Next: decide collisions with existing tokens outside ramp membership. No
implementation or qualification restart. Markdown/whitespace checked. Suggested
commit: `docs: define new ramp-step protection defaults`.

## Ordinary regeneration preserves protected steps — 22 November 2026

The user agreed that ordinary regeneration preserves Protected colors without
prompts; confirmed count replacement is the explicit exception. Use generated
value once is removed from the active design; the old V2 protected-replacement
panel is marked historical pending wireframe consolidation. The
[owning amendment](../project/guided-color-palette-generation.md#ordinary-regeneration-preserves-protection--agreed-22-november-2026)
and Draft 024 record the supersession. Manual editing and separate Manual status
remain. Next: decide protection defaults for genuinely new replacement steps.
No implementation or qualification restart. Markdown/whitespace checked. Suggested
commit: `docs: preserve protected colors during ordinary regeneration`.

## Ramp-only protection scope — 22 November 2026

The user limited protection to ramp steps for this increment; broader token
protection is out of scope. The [owning scope](../project/guided-color-palette-generation.md#protection-scope-for-this-increment--agreed-22-november-2026)
and Draft 024 set aside the proposed protected-external-reference case without
changing existing authored data or inferring a schema migration. Ramp Manual and
Protected rules remain. Next: decide renewed review when a selected generated
replacement candidate changes before Apply. No implementation or qualification
restart. Markdown/whitespace checked. Suggested commit:
`docs: limit increment protection scope to ramp steps`.

## Unspecified downstream consequences — 22 November 2026

The user agreed that an explicit Unspecified choice may leave downstream tokens
unresolved if consequences are clearly shown before Apply. Preserve reference
chains, show unresolved previews and do not invent fallbacks or require indirect
remapping. The [owning rule](../project/guided-color-palette-generation.md#direct-and-indirect-reference-impacts--agreed-22-november-2026)
and Draft 024 distinguish accepted unspecified outcomes from unanswered choices.
Next: decide how protection on a directly referencing token affects explicit
remapping/Unspecified actions. No implementation or qualification restart.
Markdown/whitespace checked. Suggested commit:
`docs: disclose unresolved effects of explicit unspecified values`.

## Direct and indirect reference impacts — 22 November 2026

The user agreed to show indirect impact notices while requiring remapping only
for references whose immediate target disappears. Reference chains remain intact.
The [owning rule](../project/guided-color-palette-generation.md#direct-and-indirect-reference-impacts--agreed-22-november-2026)
and Draft 024 record this. Next: clarify downstream behavior when a direct
referencing token is explicitly made Unspecified. No implementation or renewed
qualification. Markdown/whitespace checked. Suggested commit:
`docs: preserve reference chains during ramp remapping`.

## Accepted remappings after seed changes — 22 November 2026

The user agreed to preserve accepted remappings when only the seed color changes
and targets remain valid, refreshing impact notices/previews without repeat
acceptance. The [owning rule](../project/guided-color-palette-generation.md#accepted-remappings-after-seed-changes--agreed-22-november-2026)
and Draft 024 distinguish this from confirmed count replacement. Next: discuss
indirect reference impacts and the scope of remapping actions. No implementation
or qualification restart. Markdown/whitespace checked. Suggested commit:
`docs: retain accepted remappings across seed color changes`.

## Color reset after ramp replacement — 22 November 2026

The user agreed that Reset color to generated restores the replacement's generated
color, clears the new Manual adjustment and leaves description/protection unchanged.
The [owning rule](../project/guided-color-palette-generation.md#color-reset-after-replacement--agreed-22-november-2026)
and Draft 024 distinguish this draft action from restoring the saved ramp through
Discard draft. Next: decide whether accepted remappings persist when only the seed color
changes, with count and selected targets unchanged. No implementation or qualification restart. Markdown/whitespace
checked. Suggested commit: `docs: agree color reset after ramp replacement`.

## Surviving ramp protection drafts — 22 November 2026

The user agreed that surviving steps retain pending lock/unlock changes as well as
saved protection during replacement. The [owning agreement](../project/guided-color-palette-generation.md#count-replacement-and-reference-remapping--22-november-2026)
and Draft 024 preserve these choices separately from color reset, with saving only
on shared Apply. Next: decide step-level Revert after confirmed replacement, one
case at a time. No implementation or qualification restart. Markdown/whitespace
checked. Suggested commit: `docs: preserve surviving ramp-step protection drafts`.

## Surviving ramp descriptions — 22 November 2026

The user agreed that surviving steps preserve saved and pending descriptions during
replacement; new steps do not inherit descriptions from removed steps. The
[owning agreement](../project/guided-color-palette-generation.md#count-replacement-and-reference-remapping--22-november-2026)
and Draft 024 distinguish description preservation from manual-color reset and do
not restore older drafts. Next: decide pending protection changes on surviving
steps. No implementation or qualification restart. Markdown/whitespace checked.
Suggested commit: `docs: preserve surviving ramp-step descriptions`.

## Surviving ramp identities and reference impact — 22 November 2026

The user agreed that surviving step names retain identities and existing references.
Inform the user whenever a referencing token is found impacted, including a changed
color at a surviving target. Available action depends on context: notice versus
explicit resolution for disappearing targets. The [owning agreement](../project/guided-color-palette-generation.md#count-replacement-and-reference-remapping--22-november-2026)
and Draft 024 record this; exact traversal/presentation remains to specify. Next:
decide descriptions/metadata on surviving steps, one case at a time. No implementation
or qualification restart. Markdown/whitespace checked. Suggested commit:
`docs: preserve ramp identities and disclose reference impacts`.

## Confirmed ramp replacement lifecycle — 22 November 2026

The user agreed: confirmation replaces the draft, Apply saves it, and discarding
the whole draft restores the saved ramp. Cancelling confirmation preserves the
current draft. Returning to an earlier count does not restore earlier edits or
remapping choices. This explicitly supersedes the prior unapplied round-trip rule;
the [owning lifecycle](../project/guided-color-palette-generation.md#confirmed-replacement-lifecycle--agreed-22-november-2026),
Draft 024 and open-question register are aligned. Next: decide surviving token
identities, one case at a time. Revised design/contract consolidation remains pending.
No implementation or qualification restart. Markdown/whitespace checked. Suggested
commit: `docs: agree confirmed ramp replacement draft lifecycle`.

## Manual color reset on ramp replacement — 22 November 2026

The user agreed that confirmed count replacement resets saved and pending manual
color adjustments to generated values. Surviving steps clear Manual and retain
protection; editing a new candidate marks it Manual again. The
[owning direction](../project/guided-color-palette-generation.md#count-replacement-and-reference-remapping--22-november-2026)
and Draft 024 record disclosure and the shared Apply. Next: reconcile this reset
with the earlier unapplied count-round-trip agreement. No implementation or renewed
qualification. Markdown/whitespace checked. Suggested commit:
`docs: agree manual color reset during ramp replacement`.

## Protected disappearing ramp steps — 22 November 2026

The user agreed that confirmed ramp replacement may remove protected steps whose
labels disappear once affected references are explicitly resolved. The
[owning direction](../project/guided-color-palette-generation.md#count-replacement-and-reference-remapping--22-november-2026)
and Draft 024 preserve disclosure, the shared Apply, no hidden ordinary tokens and
no transfer of protection. Next: decide manual-adjustment behavior in replacement,
one case at a time. No implementation or qualification restart. Markdown/whitespace
checked. Suggested commit: `docs: agree removal of protected departing ramp steps`.

## Protected surviving ramp steps — 22 November 2026

The user agreed that a clearly worded count-replacement confirmation authorizes
one-time replacement of protected values at surviving labels, with protection
retained afterward. Changes still wait for the shared Apply. The
[owning direction](../project/guided-color-palette-generation.md#count-replacement-and-reference-remapping--22-november-2026)
and Draft 024 record this scoped exception. Next: decide what happens to protected
steps whose names disappear. No implementation, wireframe revision or renewed
qualification. Markdown/whitespace checked. Suggested commit:
`docs: agree protected values in confirmed ramp replacement`.

## Ramp replacement and remapping direction — 22 November 2026

The user replaced the ordinary-token-retention direction with confirmed ramp
replacement on count changes. For each referencing token whose target disappears,
suggest the nearest new numerical label (lower on ties), requiring individual
acceptance; alternatives are another new step or unspecified value. The
[owning amendment](../project/guided-color-palette-generation.md#count-replacement-and-reference-remapping--22-november-2026)
and Draft 024 prominently flag superseded departure/reuse behavior; V2 count
wireframes require a later revision. Next: reconcile Manual/Protected replacement
and remaining draft cases one decision at a time. No implementation or renewed
qualification. Markdown/whitespace checked. Suggested commit:
`docs: record confirmed ramp replacement and reviewed remapping`.

## Unapplied ramp count round trips agreed — 22 November 2026

The user agreed that unapplied count round trips preserve membership, identities
and pending edits without conflict review. The [owning decision](../project/guided-color-palette-generation.md#unapplied-count-round-trips--agreed-22-november-2026)
and Draft 024 D2 distinguish this from an applied departure followed by later reuse.
Next: decide what happens to pending edits on departing steps when a reduced count
is applied, one decision at a time. Other D2 details and D1/D3–D5 remain open.
Documentation only; no implementation or qualification restart. Changed Markdown
and whitespace checked. Suggested commit: `docs: preserve unapplied ramp count round trips`.

## Ramp V2 analyst review and reconciled Draft 024 — 22 November 2026

The user approved V2 for analyst review and required the ramp-step Layer field to
be read-only/disabled and fixed to Primitive. The [amended V2](../project/workbench-layout/color-ramp-editing-v2.md)
note, SVG and rendered workspace show that requirement. A separate analyst reviewed
V2 against the owning decisions and [reconciled Draft 024](../increments/024-color-ramp-authoring.md),
replacing superseded fixed-count, creation-editing and protection assumptions with
current criteria. The ramp open-question register is aligned.

The review identifies five remaining decision areas: production numerical policy,
draft reconciliation, member eligibility/field ownership, safe conflict name
resolution, and versioned metadata/history/backup compatibility. Recommendations
are proposals, not implicit agreements. In particular, fixed Primitive cannot
misrepresent or automatically convert a token changed through ordinary editing.

Next: resolve the draft's D1–D5, return material design changes to the user, then
obtain final contract/design agreement and explicit implementation authorization.
No implementation, application tests or broader qualification occurred. The amended
workspace was rendered/visually inspected; changed Markdown links and whitespace
were checked. Review stopped at approximately 13/15 aggregate minutes, zero harness
repairs; earlier evidence limits remain stopped. Leave staging/committing/pushing
to the user. Suggested commit: `docs: reconcile ramp authoring contract after V2 review`.

## Ramp-editing V2 and single Apply agreement — 22 November 2026

The user agreed [one Apply boundary](../project/guided-color-palette-generation.md#single-apply-and-step-inspector--agreed-22-november-2026),
with immediate draft updates, selected-step revert, and guarded navigation offering
Apply and leave / Discard and leave / Keep editing. [Editing V2](../project/workbench-layout/color-ramp-editing-v2.md)
adds open/closed ghost lock buttons, aligns step details with the existing color-token
inspector and makes settings/conflict-review triggers explicit. V1 is historical
where superseded.

The revised static design remains for user review before analyst review. Complete
Draft 024 reconciliation, numerical policy, eligibility/schema and detailed draft
reconciliation remain outstanding. No application implementation or broader
qualification is authorized. Earlier acceptance limits remain unchanged.
The designer grounded the inspector in current source and an existing application
capture. Three sheets were rendered and visually checked; XML, local links and
whitespace checks passed. This bounded static follow-up stopped at approximately
8 aggregate minutes with zero rendering harness repairs; no runtime checks.
Suggested commit: `docs: refine ramp editing actions and inspector wireframes`.

## Ramp-editing wireframes V1 — 22 November 2026

The user resumed the deferred editing-design task. [Ramp editing V1](../project/workbench-layout/color-ramp-editing-v1.md)
proposes central-workspace swatches and three component-slider rows, a viewing/editing
space selector initially using the project default, and contextual settings/step
inspection. Supporting states cover settings previews, Manual overrides, departing
and returning steps, and protected one-time replacements.

The user reviews this design before analyst review. Workspace space/session choices
remain proposals; creation's explicit seed space is distinct from a ramp-wide
viewing preference. The complete Draft 024 still needs reconciliation, including
numerical policy, exact schema and eligibility. No implementation or renewed
qualification is authorized. Earlier acceptance limits remain unchanged.
All three sheets were rendered and visually inspected; SVG XML, local links and
whitespace were checked. Static checks stopped at approximately 10 aggregate minutes
and one rendering repair cycle. No runtime behavior was tested.
Suggested commit: `docs: propose ramp editing workspace and conflict wireframes`.

## Manual/protection agreed; editing wireframes deferred — 22 November 2026

The user agreed [separate Manual ramp status and token-wide protection](../project/guided-color-palette-generation.md#manual-status-and-regeneration-protection).
Either preserves a value by default. An explicit reviewed one-time generated
replacement clears Manual but keeps protection; removing protection alone does
not clear Manual. Manual editing remains allowed and does not implicitly toggle
protection. Model, owning direction, open questions and draft notice are aligned.

**Next, but not now:** prepare ramp-editing wireframes for the central workspace
and inspector when the user resumes. The user explicitly deferred that task.
No editing wireframes, prototype, implementation or analyst review was started
by this documentation update. Numerical policy, exact schema/eligibility and
complete draft reconciliation remain outstanding. Earlier qualification limits
are unchanged. Markdown links/whitespace reviewed; no application tests needed.
Suggested commit: `docs: agree ramp protection rules and defer editing wireframes`.

## Returning ramp steps conflict choices agreed — 21 November 2026

The user accepted returning-step conflict choices, defaulting to explicit reviewed
reuse while keeping the existing value as Manual. Alternatives replace the value
while preserving identity, or leave the token outside pending name/count resolution.
The [owning direction](../project/guided-color-palette-generation.md#departing-steps-during-later-editing)
and draft notice record these choices. Exact eligibility and interaction with
existing regeneration protection remain under discussion. No implementation or
analyst review; documentation whitespace checked. Suggested commit:
`docs: agree returning ramp step conflict choices`.

## Departing ramp steps retained — 21 November 2026

The user agreed that count changes keep departing steps as ordinary tokens by
default, preserving values and references. The [owning direction](../project/guided-color-palette-generation.md#departing-steps-during-later-editing)
and draft decision notice record the policy. Returning-label conflicts, explicit
reuse and protection behavior remain proposals. No implementation or analyst
review; documentation whitespace checked. Suggested commit:
`docs: preserve departing ramp steps as ordinary tokens`.

## Ramp HEX-entry authoring agreed — 21 November 2026

The user accepted creation flow V3 and requested documentation/wireframe changes:
HEX entry for a new seed uses the effective project default authored space;
explicit Advanced-editor space selection is preserved instead. The
[owning direction](../project/guided-color-palette-generation.md#first-increment-decisions--21-november-2026)
and [amended V3](../project/workbench-layout/color-ramp-creation-v3.md) explain the
quiet helper, unchanged alpha, retained HEX draft and approximate conversion.
Generated tokens remain OKLCH; target gamut remains separate. Existing token
behavior is unchanged. No implementation, analyst design review or complete
contract agreement is authorized. Next: inspect amended V3 and reconcile the
remaining numerical/metadata/editing contract before implementation. The two
amended SVGs were rendered and visually inspected; the journey PNG was refreshed.
Links, XML and whitespace checks passed. No runtime conversion tests were run.
Suggested commit: `docs: align ramp seed authoring with project color defaults`.

## Ramp creation-flow refinement V3 — 21 November 2026

The user agreed individual-step editing only after creation, creation Auto updates
on seed/count changes, confirmation when a manual position disappears, and review
on the final positioning view with full paths/gamut/repeated-preview feedback and
checkerboard/light/dark preview backgrounds. The [owning direction](../project/guided-color-palette-generation.md#first-increment-decisions--21-november-2026)
and draft decision notice record the changes.

The designer prepared [V3 creation wireframes](../project/workbench-layout/color-ramp-creation-v3.md)
for user review, covering group/seed/scale/positioning, advanced color/gamut views
and placement/repeated-preview/narrow states. Earlier V1/V2 mixed creation/editing
flows are historical where they differ. No analyst design review, final contract
agreement, implementation or broader qualification is authorized. Next: review
V3, then reconcile the complete draft and remaining numerical/editing rules in
workflow order. Existing acceptance limits remain unchanged. All three SVG sheets
were rendered and visually inspected; SVG structure, local links and Markdown
whitespace were checked. No runtime checks were performed. Suggested commit:
`docs: refine provisional ramp creation flow`.

## Ramp endpoint policy agreed — 21 November 2026

The user accepted the [endpoint/placement policy](../project/guided-color-palette-generation.md#first-increment-decisions--21-november-2026),
including manual interior placement for near-extreme seeds with non-blocking
repeated-preview feedback. Exact white/black remain endpoint-only. The owning
concept and draft decision notice record the formulas; numerical rounding/gamut
and preview qualifications remain unresolved. Creation-flow refinement can now
focus on preview editing scope, placement after seed/count changes, and final
review/alpha-preview presentation. Full draft reconciliation and later editing
semantics remain necessary before implementation. No implementation or renewed
qualification. Markdown whitespace checked. Suggested commit:
`docs: agree ramp endpoints and repeated-preview feedback`.

## Extreme-seed endpoint exploration — 21 November 2026

The user requested [visual endpoint-policy examples](../project/workbench-layout/color-ramp-endpoints-v1.md)
for near-white, near-black, white and black, including interior placement. Six
computed neutral ramps compare Auto endpoints with step-500 placement where valid.
Under the proposed policy, interior near-extreme seeds keep strictly ordered raw
lightness but produce repeated 8-bit HEX previews on the compressed side; exact
white/black interior placement is blocked. The subsequent user agreement is
recorded above; this sample set is not full numerical qualification.

Reproducible isolated calculations and a static sheet support this exploration.
A preliminary neutral conversion/quantization boundary observation is retained
in the report as an unresolved qualification limitation, not silently fixed.
No production changes or broad qualification campaign. Policy feedback has since
been recorded above; earlier qualification limits remain.

## Ramp gamut interaction agreed — 21 November 2026

The user accepted the inline out-of-sRGB choice, including Display P3 only when
it contains the seed, explicit previewed seed adjustment, draft restoration and
no automatic selection. The [owning direction](../project/guided-color-palette-generation.md#first-increment-decisions--21-november-2026)
and draft notice record this. Next discussion: lightness endpoints and automatic
placement, particularly extreme seeds. Mapping precision and the full numerical
contract remain unresolved. No implementation or qualification restart. Markdown
whitespace checked. Suggested commit: `docs: agree ramp gamut choice flow`.

## Ramp authored space and default gamut agreed — 21 November 2026

The user agreed OKLCH-authored generated steps, preserving the seed's original
space, and sRGB as default target gamut with an explicit choice for a seed outside
it. The [owning direction](../project/guided-color-palette-generation.md#first-increment-decisions--21-november-2026)
and draft decision notice record these choices. Wider-gamut support, adjusted-seed
acceptance interaction and mapping policy remain proposed/unresolved. Creation
flow discussion continues; no implementation or qualification restart. Changed
Markdown/whitespace checked. Suggested commit:
`docs: record ramp authoring space and default gamut`.

## Ramp alpha agreed; gamut under discussion — 21 November 2026

The user agreed that every generated step keeps the seed's alpha. The
[owning direction](../project/guided-color-palette-generation.md#first-increment-decisions--21-november-2026)
and draft decision notice record this; gamut and authored output space remain
unselected. Preview-background handling and edge cases still need specification.
No implementation or qualification restart. Documentation whitespace checked.
Suggested commit: `docs: preserve seed alpha across color ramps`.

## Ramp interface wording — 21 November 2026

The user agreed **Color intensity** with **Retained** (default, B) and
**Restrained** (linear, A). The [owning direction](../project/guided-color-palette-generation.md#first-increment-decisions--21-november-2026)
and draft's latest-decision notice record the wording. Creation-flow refinement
still needs color/gamut and alpha policy, endpoint/placement behavior, and the
extent of per-step editing before creation. Detailed regeneration/membership and
technical contracts can be addressed separately before implementation. No new
implementation or qualification is authorized. Documentation whitespace and the
existing owning link were checked. Suggested commit:
`docs: name ramp color intensity options`.

## Ramp recipe default agreed — 21 November 2026

The user selected **B retained chroma as default**, with **A linear taper** available,
and reconfirmed **20 maximum steps** (range 2–20, default 11). The
[owning direction](../project/guided-color-palette-generation.md#first-increment-decisions--21-november-2026)
records this alongside constant hue and the single-seed first scope. The comparison
remains illustrative evidence; endpoint/Auto/gamut/alpha/precision policies are not
implicitly approved. Draft 024 now prominently flags its superseded assumptions
and required reconciliation before agreement. Next: resolve remaining generation
policies and refine creation/editing design. No implementation is authorized.
Documentation and links checked; no application tests or qualification restart.
Suggested commit: `docs: select default ramp taper and confirm step limits`.

## Single-seed ramp recipe comparison — 21 November 2026

The user narrowed the first increment to one seed, deferring multiple anchors,
then requested [two single-seed recipes compared visually](../project/workbench-layout/color-ramp-recipes-v1.md)
for blue, yellow, muted mauve and neutral gray. The user also expressed a preference
for constant hue; both examples keep the seed's OKLCH hue and leave neutral seeds
neutral. This supersedes the multiple-seed first-slice direction recorded below.
Adjustable 2–20 steps, 11 default and the agreed naming rule remain unchanged.

Both recipes share exact anchors, illustrative Auto placement, piecewise-linear
lightness and endpoints. Only chroma taper differs: linear versus greater retention
between seed and ends. Retained chroma requires more sRGB mapping for blue/yellow;
neutral rows match. Parameters, mapping and display assumptions are explicit; the subsequent default-taper choice is recorded above, while the full
numerical contract remains unresolved. Further recipe/design refinement and
reconciliation of Draft024 remain necessary.
No application implementation or reopened qualification campaign is authorized.
All 88 swatch values/markers and SVG structure were checked; the rendered sheet
was visually inspected. Checks cover these samples only. Suggested commit:
`docs: compare constant-hue single-seed ramp recipes`.

## Color ramp interpolation exploration — 21 November 2026

The user requested a visual OKLab/OKLCH comparison for one blue seed, two related
hues and two contrasting hues. The [comparison and assumptions](../project/workbench-layout/color-ramp-interpolation-v1.md)
link an isolated reproducible calculation and static visual artifact. Identical
anchors, fixed placement and outer targets isolate interpolation behavior; this
does not implement Auto placement or select production numerical/gamut policy.
The single-seed displayed ramps match under the chosen same-hue targets; related
hues differ modestly; the contrasting example produces a muted OKLab midpoint
versus a vivid pink OKLCH shorter-hue midpoint. No method has been accepted.

Latest conversational direction supersedes parts of the earlier draft: creation
uses a dialog entered through the group checkbox; later editing uses the central
workbench with a potential inspector role. One or more seeds, optional descriptions,
advanced color entry, primitive-only ramp tokens, and adjustable 2–20 steps with
11 default are agreed in direction. Naming uses first 50, last 950, and rounded
`1000 * index / (count - 1)` for interiors. The earlier 024/V2 fixed-11 scope and
surface comparison need reconciliation before final contract/design agreement;
this calculation exercise is not that agreement or implementation authorization.
Broader semantic/component layer restrictions remain a separate unresolved decision.

Next: user assesses interpolation results, then the chosen generation and endpoint
policies can be refined and the contract/design updated. Earlier qualification
limits remain unchanged. Leave staging/committing/pushing to the user.

## Color ramp Increment 024 wireframe comparison — 20 November 2026

The user agreed the fixed 11-step scope, seed-token edits as manual overrides that
leave the recipe seed unchanged, entry through a group-creation checkbox, and a
provisional group until final confirmation. The [Draft 024 contract](../increments/024-color-ramp-authoring.md)
records those inputs; complete contract/design agreement and implementation
remain unauthorized.

The designer prepared [V2 static comparison wireframes](../project/workbench-layout/color-ramps-v2.md):
shared group entry/narrow sketches, dialog creation/review, and central preview
plus inspector creation/review. V1’s separate New ramp entry is superseded.
Neither surface is selected or approved for analyst design review. Next: user
feedback/choice of editing surface, followed by refinement and workflow review.
Numerical policy, protection rules and other contract decisions remain open.

SVG XML/basic bounds, local links and Markdown whitespace were checked. The
coordinator rendered and visually inspected all three sheets; these are illustrative
wireframes, not runtime or generation evidence. No implementation or interactive
prototype changes, application tests or qualification campaign occurred. Earlier
acceptance/qualification limits remain unchanged. Leave staging/committing/pushing
to the user. Suggested commit: `docs: compare color ramp authoring surfaces`.

## Color ramp direction recorded — 20 November 2026

The user agreed and requested documentation of [ramps as ordinary groups with
optional authoring metadata](../project/guided-color-palette-generation.md#agreed-ramp-direction--20-november-2026),
remembered generation settings and reviewed regeneration. The concept owns manual
overrides across ramp/token editing and automatic seed-placement suggestions with
an exact seed and saved accepted position. Model, product concept, glossary,
interoperability and open questions are aligned. Schema, numerical algorithm,
membership/protection details, export policies and first-slice scope remain open.

Documentation only; no prototype or implementation is authorized. Future work needs
the usual bounded design/contract agreement. Existing increment acceptance and
qualification limits remain unchanged. Markdown, links and consistency were
reviewed; no application tests were needed. Leave staging/committing/pushing to the
user. Suggested commit: `docs: record editable color ramp direction`.

## Token description and inspector sections — Increment 023 implemented/reviewed

The user approved refined V1 and asked to proceed. Analyst consistency review
found no material mismatch, and the coordinator implemented that scope through
separate developer and reviewer agents. [Increment 023](../increments/023-token-description-and-inspector-sections.md)
owns the contract, authorization chronology and evidence.

Description now shares Apply/Cancel, history and recovery with layer/value within
the existing eligible color-token flow. Edit token sits above read-only tabs;
all read-only sections start collapsed, with consistent keyboard-operable chevrons.
Actions/recovery remain visible when editing collapses. Metadata contains exact
identity/path rows and a single Regeneration entry; source remains opt-in/bounded.
User spacing and helper-copy refinements are preserved.

Typecheck/build and focused developer tests passed; independent review passed117
focused tests and found no actionable code findings. Chrome verified exact text,
removal, Undo/Redo, collapsed Apply/Cancel and focus, source/metadata, reload/reopen,
keyboard toggling, reduced motion and narrow layout. Final source/Chrome recheck
confirmed both requested gaps at17px. Details distinguish earlier build evidence
from the final small refinements. Known unrelated Icon assertion remains unchanged.

User acceptance is next. Screen-reader delivery and live fault-injected recovery
remain unverified. Checks stopped at approximately22/30 production verification
minutes with2/2 harness repairs; earlier qualification stays closed. Changes are
unstaged. Suggested commit: `feat: edit token descriptions and organize inspector sections`.

## Project creation preferences — Increment 022 complete

The user authorized the agreed [Increment 022](../increments/022-project-default-color-space.md)
on 20 November. Project creation now includes Project preferences with OKLCH
preselected. Typed project.preferences.defaultColorSpace persists through retention,
history and backups; old projects without preferences keep sRGB for new tokens.
Existing colors remain unchanged. Later preference editing remains deferred.

Developer focused tests (167), typecheck and build passed. Separate review ran
112 tests; the coordinator's browser reload exposed a catalogue validator omission,
which was fixed and independently rechecked with 14 protocol tests. Chrome now
confirms creation, discard/keep protection, P3 token defaults, reload/reopen and a
fresh OKLCH project/token. Desktop and narrow form screenshots were inspected.
No actionable review findings remain. Review was separate but not fully blinded.

Full suite has one pre-existing Icon class assertion failure (1233 passed); it was
not changed. Native-select keyboard selection and screen-reader delivery remain
unverified; keyboard focus works. Browser fault injection was not repeated.
Verification stopped at approximately 26/30 aggregate minutes, one/two harness
repairs. Earlier qualification remains closed. On 20 November the user reported
that the browser preview works well and accepted the increment. This does not
establish individual keyboard/accessibility checks; recorded limits remain.
No further verification or preference-editing work is requested. Suggested commit
for this acceptance record: `docs: record Increment 022 browser acceptance`.

## Inspector actions moved below editable fields — 20 November 2026

Implemented the user's requested [action placement](../project/presentation-conventions.md#inspector-action-placement--20-november-2026).
Cancel/Apply and their recovery/error feedback now precede read-only information
on both tabs. Authored value places them after its editable fields; shared draft
ownership, action gates and focus targets are preserved.

Typechecking and 38 focused tests passed. Chrome verified action order, tab-panel
labels, draft preservation and keyboard Apply/Cancel focus. Desktop rendering was
inspected; narrow layout, screen-reader delivery and fault recovery were not
requalified. Checks stopped after approximately four minutes with no harness repairs.
The user subsequently confirmed committing and pushing this and the earlier applied-HEX work.
Suggested combined commit: `feat: improve applied color summary and inspector action placement`.

## Applied HEX summary — 20 November 2026

The user accepted, committed and pushed HEX entry. The requested follow-up now adds
[HEX to Currently applied](../project/presentation-conventions.md#applied-hex-summary--20-november-2026),
using the applied color and the token list's shared preview conversion. Unsaved
drafts do not alter this read-only summary; alpha stays separate.
Typechecking, 12 focused tests and diff checks passed. Source/consumer review was
performed by the implementing agent; browser rendering was not repeated. Checks
stopped after approximately two minutes with no harness repairs. Changes are left
unstaged. Suggested commit: `feat: show HEX in currently applied color summary`.

## HEX color entry — 20 November 2026

Implemented the user-approved additional input representation in the sRGB editor.
[Presentation conventions](../project/presentation-conventions.md#hex-color-entry--20-november-2026)
own accepted syntax, precision, alpha and draft behavior, plus verification evidence.
HEX updates the existing canonical sRGB draft; incomplete text is retained and
blocks literal Apply. Display alone preserves exact values. Apply/Cancel and
reference-mode behavior retain their existing ownership.

All 71 focused tests and the production build/typecheck passed. Isolated Chrome
verified ordinary entry, invalid Apply, tab preservation, Cancel, shorthand Apply,
exact alpha and keyboard order. Desktop rendering was inspected; narrow layouts
and screen-reader delivery remain unverified. Review was by the implementing agent.
Focused verification stopped at approximately six of 15 minutes with one tooling
fallback; no prior qualification was restarted. The user subsequently accepted the input, committed and pushed it; see the applied
HEX follow-up above.

## Token layer editing — Increment 021 implemented

The user agreed the bounded scope and authorized implementation. The
[021 contract, completion and evidence](../increments/021-token-layer-editing.md)
and [design V1](../project/workbench-layout/layer-editing-v1.md) record the accepted
conversational proposal and designer/analyst/developer/reviewer handoffs.

Eligible color tokens now have a Layer select for Unspecified/Primitive/Semantic.
Layer/value drafts share Apply/Cancel across both tabs, dirty protection, conflict
recovery, retention and Undo/Redo. Component remains inspection-only pending an
association workflow. Reclassification preserves stable selected-token inspection.

Typechecking and125 developer focused tests passed; production build passed before
a final Cancel focus adjustment, which was rechecked with35 tests and typechecking.
Independent R1 review found no actionable defects and passed93 tests. Native Chrome
verified draft/Cancel/Apply from Resolved, actual focus to Layer, stable selection
outside the old layer filter and Undo/Redo. The disposable project
`Layer editing verification 021` remains in external Chrome for inspection.

After the user committed/pushed and authorized follow-up, Chrome reload retained
the layer/value and a320-pixel emulated inspector kept shared actions visible and
keyboard-reachable. All48 focused retention/history, coordination and layer tests
passed. A separately authorized five-minute narrow check subsequently verified
keyboard Cancel restoring Semantic and focus to Layer at320 ×800; the next Tab
reached Resolved & trace. The earlier focus discrepancy did not reproduce.
Live fault injection and screen-reader delivery remain unverified. The follow-up
stopped at its bounded15-minute allowance with its one tooling repair consumed;
see the021 evidence for the Chrome interruption and exact limits.
Review was independent but not fully rationale-blind; the reviewer inadvertently
read appended developer evidence before source inspection. Verification stopped at
approximately21/30 minutes plus less than one minute final handoff review,1/2
harness repairs. Earlier campaigns remain stopped. User visual acceptance is next.

## Value-source radios and layer-editing request — 19 November 2026

Replaced Literal color / Reference buttons with native labeled radio inputs,
using the existing mode transition and disabled gate. Focus ref now targets the
literal radio. Typechecking, 53 focused coordination/session/reference/section
tests and diff checks passed before the final literal focus-ref refinement;
that refinement was source-reviewed. Live radio keyboard/focus behavior remains
unverified. Checks stopped at approximately three minutes, zero harness repairs.

The editable-layer request was assessed separately: current commands revise
values only, and Component requires a paired component-definition association.
Layer editing is not implemented. Analyst recommends a bounded draft/apply
workflow for Unspecified/Primitive/Semantic on current editable color tokens,
including dirty protection, cancellation, recovery and Undo/Redo. Component stays
inspect-only pending its association workflow. This remains a proposal requiring
the project's increment agreement; existing qualification limits remain unchanged.

## Inspector color presentation — 19 November 2026

Implemented requested [entry units and applied-color facts](../project/presentation-conventions.md#applied-color-facts-and-entry-units--19-november-2026).
Typechecking, 31 focused authored-value/editor/section tests and diff checks passed.
Source review preserved draft parsing and focus-precision behavior; no state-owner
moves or new dependencies. Live unit placement and layout remain unverified after
prior browser connection timeouts. Focused checks stopped after approximately two
minutes, zero harness repairs; earlier qualification remains closed. The user subsequently approved Literal/Reference radio inputs; see the follow-up
below. User visual review is next. Changes are unstaged.

## Color summary grid — 19 November 2026

Implemented the user-approved [three-column component layout](../project/presentation-conventions.md#color-summary-component-grid--19-november-2026)
in TokenValue, preserving color conversion/precision and responsive space visibility.
Labels/names are semibold; values are normal weight, with more space between color
spaces and alpha separate. Typechecking, 32 focused token-list/authored-value tests
and diff checks passed. Local ownership/consumer review found no new wrappers or
state changes. Browser connection timed out; visual/narrow-layout acceptance remains
pending. Approximately 2 minutes of focused verification, zero harness repairs;
checks stopped without restarting earlier qualification. User visual review is next;
changes remain unstaged.

## Five browser presentation fixes — 19 November 2026

Implemented the user's annotated count, navigation, button-motion and inspector
requests; [presentation conventions](../project/presentation-conventions.md#browser-feedback-refinements--19-november-2026)
record the choices. Typechecking, 21 focused project/catalogue/identity tests and
diff checks passed. Affected owners/consumers and selection-marker layering were
self-reviewed; no state ownership or component placement changed. Browser connection
timed out, so live layout, hover/press, reduced-motion and keyboard/focus behavior
remain unverified. User visual review is next; no independent review is claimed.
A follow-up moves button motion from global CSS into shared Button Tailwind
utilities, retaining scale values and guards. Installed-compiler output verified
both scale rules and their media/state conditions; typechecking passed.
Focused verification used approximately 6 minutes with zero harness repairs and
stopped after these checks. Prior qualification campaigns remain closed. Changes
are left unstaged for the user.

## Project table styling alignment — 19 November 2026

Following Increment 020 closure, the user requested matching Tokens table styling.
Projects now uses the same header hairlines/typography, row padding/gaps, top
alignment, minimum height and selected-row foreground marker. The undefined
`border-y-hairline` usage was replaced with existing explicit border utilities.
Columns, responsive date placement, state ownership and commands are unchanged.
Browser computed-style comparison confirmed matching header/selected-row geometry
and colors. Typechecking, 12 focused catalogue/screen tests and diff checks passed.
This small styling follow-up does not reopen Increment 020 or deferred qualification.

## Projects browse and creation dialog — Increment 020 complete

The user authorized the refined contract and V1.1, including lifecycle dates and
two-line description previews. [Increment 020](../increments/020-projects-browse-and-creation-dialog.md#completion-report--19-november-2026)
is complete, independently reviewed and user-accepted on 19 November 2026. The
user reported committing and pushing the implementation and confirmed closure.

Projects now has searchable/sorted rows, preserved filtered selection, responsive
dates, New project with dirty-close protection, and restore-file selection feeding
the existing staged preview. Production ownership and real command/recovery gates
remain intact; independent review found no copied prototype shortcuts or unresolved
actionable defects. Typechecking and focused tests passed. Isolated browser checks
covered creation/drafts/search, responsive browse/inspect and real restore staging.
The discovered restore focus issues were corrected and re-reviewed; final browser
proof confirmed preview focus and return to Restore backup after cancellation.

The original 30-minute verification allowance/two harness cycles were consumed;
the user authorized ten further minutes, of which approximately five were used
to finish the focus check and correction. Nested fault-recovery focus, full restore
replacement and earlier qualification limits remain explicitly unqualified. No
deferred qualification was restarted. No further implementation or testing is
requested for this increment; acceptance preserves all stated verification limits.

## Navigation and history display cleanup — 19 November 2026

Removed the static project identity block from shared navigation content; the
header breadcrumb already identifies the project. Removed its now-unused drawer
prop from the caller and test fixtures. Undo/Redo badges render only for positive
counts; command gates, accessible descriptions and state ownership are unchanged.
Browser inspection confirmed the redundant block and zero badges are absent,
with the project breadcrumb and disabled history buttons retained. Typechecking
and all 13 tests in the affected navigation/identity suites passed. Positive-count
rendering was source-reviewed, not exercised through browser history mutations.
Existing deferred qualification and acceptance limits remain unchanged.

## Form text color consistency — 19 November 2026

Removed an obsolete `text-input` class from the shared Input component: Tailwind
interpreted it as the input-border color and it overrode `text-foreground`.
Inputs now use the same darker foreground as textareas. Browser computed-style
checks confirmed matching font, size, weight and color in the project and token
creation forms, including the token form's select controls. The existing project
draft remained intact; no project or token was created. `npm run typecheck` passed.
This bounded styling check does not restart deferred qualification or change
existing acceptance limits. State ownership and form behavior are unchanged.

## React component contract improvements and final review — 19 November 2026

**Completed and user-accepted — 19 November 2026.** The user reported committing
and pushing the changes, then confirmed this cleanup is complete. The review and
bounded smoke evidence below retain their stated limits; no further verification
or implementation is requested.

The user authorized focused contract refactors. ProjectsWorkbench now groups
creation, recovery, storage, backup and feedback props by responsibility.
TokenWorkspace and SelectionInspector no longer accept the identified unused or
obsolete props. TokenEditorContent invokes intentional useTokenEditor actions
instead of raw state setters. AuthoringDialog uses a discriminated model for token
creation, group creation and group renaming, with dialog visibility kept separate.
[AGENTS.md](../../AGENTS.md#react-component-contracts) records the agreed guidelines.

Final review through commit `022b99d` found no actionable regression or guideline
conflict. Source comparison confirmed preserved hook callers, component keys,
state/session lifetimes, command gates and dialog ancestry; editor Apply/Cancel
implementations and Projects rendering/gates remain unchanged. This was the
implementing agent's source-level re-review, not an independent agent review.
`npm run typecheck`, all 181 presentation tests across 22 files
(`npm test -- test/presentation`), and diff checks passed. Existing tests were
adapted to the contracts; editor coverage checks draft preservation, feedback
clearing and scheduled recovery focus.

Browser focus, dialog transitions and responsive behavior were not requalified.
These checks do not close earlier runtime evidence or acceptance gaps, restart
deferred qualification, or grant a new verification allowance. Existing increment
statuses and stopping decisions remain unchanged. No further contract refactor or
new increment is authorized; the user selects the next scoped work. The requested
comparison with the unavailable Playground skill was dropped at the user's
direction; no skill compatibility claim or skill modification was made.

### Authorized browser smoke follow-up — 19 November 2026

At the user's request, one bounded pass exercised the production UI at `c2df799`
in isolated headless Chrome 157, at 1280×720, using two disposable projects.
Projects name/description drafts survived catalogue selection changes. A literal
color draft survived Literal/Reference and Authored/Resolved tab switches without
changing applied data; Keep editing preserved it and Discard draft completed token
navigation. Apply and Cancel restored focus to Literal color, with Cancel restoring
the applied value. Token creation, group creation and group rename showed their
mode-specific fields and preserved typed input through the dirty-close guard.
Keyboard opening focused Name; Tab wrapping settled inside each dialog. Clean
token/group Escape closure returned focus to their triggers; rename submission
returned focus to Rename group. No console warnings or errors were observed.

The pass took approximately seven minutes against a 15-minute ceiling. One focus
assertion timing adjustment allowed Base UI's transient focus-wrap handoff to
settle; no application repair was needed. The cached Playwright CLI was used after
the wrapper's registry lookup failed. The isolated browser and dedicated server
were closed. [Final screenshot](../../output/playwright/react-contract-smoke/final.png)
records the final applied value and New token focus ring.

This adds evidence only for the listed ordinary flows. It does not establish
screen-reader delivery, animation fidelity, responsive/engine coverage, recovery
fault handling, multi-tab behavior or broader retention qualification. Existing
deferred qualification, acceptance gaps and stopped campaign allowances remain
unchanged; this bounded smoke pass is finished.

## Project metadata implementation and review — 18 November 2026

User agreed optional description at creation, creationDate/lastUpdatedDate lifecycle
semantics, exact restore preserving dates, Undo/Redo recording a new update, and
unknown legacy dates remaining unknown until an edit establishes lastUpdatedDate.
The inspector shows description and read-only Created / Last updated values.
[Increment 019](../increments/019-project-description-and-lifecycle-dates.md) records
these agreements, nine criteria and the agreed authored-version2 compatibility
strategy. Owning model/architecture/interoperability documents record the direction.

The authorized implementation now captures description and displays it with local
Created / Last updated values. Writes stamp dates once; history preserves creation
metadata and restore preserves backup dates. Version 1 remains readable; new writes
and backups emit authored version 2. Independent review found no actionable defects.

Typecheck, 68 targeted tests, an updated 8-test inspector file and 45 independent
review tests passed. Isolated Chrome checks covered multiline creation, unknown-input
preservation, clearing after readback, desktop/narrow display, description-only leave
handler and keyboard scrolling of long descriptions. Forced pending/rejected and
retained-but-unreadable form recovery remain browser evidence gaps. Approximately 22/30 aggregate verification
minutes and one/two harness repairs consumed; no previous qualification restart.
The user reported committing and pushing, then confirmed manual verification and
acceptance for now on 18 November 2026. Increment 019 is completed on that basis;
no claim is made that each previously unexercised failure scenario was tested.
No additional verification campaign is requested. Suggested commit for this record:
`docs: record Increment 019 manual acceptance`.

## Centered Projects production adoption — 18 November 2026

User approved the layout and requested removal of the content max-width. Production
Projects now uses equal wide side regions, with the blank left region yielding on
smaller desktops. The middle content fills its track without a max-width cap;
both prototype caps were removed too. Existing token-workbench collapsed rails
share3.25rem. [Presentation conventions](../project/presentation-conventions.md#centered-projects-and-common-rails--18-november-2026)
own the geometry and preserved responsive policy.

Two existing layout tests passed and diff/source checks passed. Production Projects
was visually checked at1588px in the in-app browser; no stored data was changed.
Narrow resize and collapsed-token runtime checks were not repeated. This focused
CSS change preserves existing state/semantic pane owners; no new inspector workflow
was added. Earlier qualification limits remain. Suggested commit:
`fix: center Projects content and unify collapsed rails`.

## Centered Projects mockup — 18 November 2026

The user requested a Projects layout trial centered between equal side regions.
[Projects V1](../../prototypes/projects-layout-v1/DESIGN-V1.md) reuses the current
shell and owned project components with sample data and disabled mutations. Wide
layout balances a blank25rem left gutter with the25rem inspector; the gutter yields
at intermediate widths. A separate preview control demonstrates equal3.25rem
collapsed sides. Token mockup collapsed-pane CSS also uses the shared3.25rem size.
Production source is unchanged.

Designer checked wide/intermediate/collapsed/phone layouts and narrow inspect/back;
coordinator viewed wide in-app rendering and the saved wide capture. V1 owns exact
geometry, evidence and limits. User feedback is next; production implementation
is not authorized. Suggested commit: `docs: prototype centered Projects layout`.

## Production navigation proportions — 18 November 2026

User approved the equal-width mockup and authorized production adoption.
Expanded navigation now shares the inspector's25rem width; layer labels align
with type text and namespace leaves indent one further step. The
[presentation rule](../project/presentation-conventions.md#equal-expanded-side-panels--18-november-2026)
owns the geometry. Nine focused token-list/layout tests and typecheck passed;
affected consumers and CSS geometry were source-reviewed. No new production
browser check was run, so near-breakpoint density remains unverified. Existing
qualification limits remain unchanged. Suggested commit:
`fix: align navigation layers and equalize side panels`.

## Navigation width mockup trial — 18 November 2026

[V3's equal-pane trial](../../prototypes/token-list-v1/DESIGN-V3.md#equal-pane-width-trial--18-november-2026)
aligns layer labels beneath type text and gives expanded navigation the inspector's
25rem width. Wide rendering was visually checked; near-breakpoint usability is
unverified. This is mockup-only, awaiting user feedback; production is unchanged.
Suggested commit: `docs: try equal-width mockup side panels`.

## Token identity simplification — 18 November 2026

Removed the redundant parent-only path line from mockup and production lists,
retaining local name, full path and description with existing responsive rules.
[Presentation conventions](../project/presentation-conventions.md#token-list-identity-refinement--18-november-2026)
own the approved display rule. Removed the now-unused prototype style; inspector
and identity diagnostics remain unchanged. Sixteen focused token-list/identity
tests passed; source and diff reviewed. No new browser qualification was run.
Suggested commit: `fix: remove redundant token parent paths`.

## Increment 018 implementation and review — 18 November 2026

The approved Tokens navigation is implemented: type → layer → full namespace path,
project-wide counts, shared list icons, stable-ID filters, retained Groups, and
shared desktop/compact navigation. Branches have 180ms transitions with
reduced-motion rules; chevrons follow counts and single-token branches stay open
with reserved trailing space. Draft and selected-token ownership are preserved.

[Increment 018](../increments/018-hierarchical-token-navigation.md#independent-review-and-handoff--18-november-2026)
owns the scope, evidence and remaining gaps. A fresh reviewer reported no actionable
production findings; 20 independent focused tests and final build/typecheck passed.
Developer checks passed 51 focused tests and representative browser filtering,
disclosure focus, draft preservation/reveal and compact Escape/scope return.

Final settled geometry, close-button activation, computed reduced motion and visual
transition timing remain unverified; prior captures caught transitional states.
User review should check expansion/aligned counts, compact Browse/close and reduced
motion as described in the increment. Approximately24.5/30 aggregate verification
minutes and2/2 repair cycles were used; checks stopped. Earlier campaigns remain
stopped. Staging/commits/push stay user-owned. Suggested commit:
`feat: add hierarchical token navigation`.

## Token navigation V3 mockup — 18 November 2026

The user requested type navigation alongside namespace groups, then refined the
proposal to type → layer → group/path. The [V3 proposal](../../prototypes/token-list-v1/DESIGN-V3.md)
owns the interactive prototype and evidence. The proposed **Tokens** section uses
the list's type icons, populated branches only, and project-wide counts. Labels
filter the list independently of branch expansion; Groups retains namespace browsing
across types. Compact Browse exposes the same navigation. A subsequent user-requested refinement
adds 180ms chevron/branch transitions with reduced-motion support; V3 records the
focused disclosure checks and limits. Chevrons now trail counts and are omitted
with space reserved for single-token branches, which remain expanded.

Coordinator visually inspected the hierarchy in the in-app browser. Designer checks
and remaining limits are recorded in V3. This is a prototype awaiting user feedback;
production navigation is unchanged and no implementation authorization is inferred.
Earlier qualification campaigns remain stopped. Suggested commit:
`docs: prototype hierarchical token navigation`.

The user reported committing and pushing Increment 017; this does not add manual
qualification evidence to its existing review record.

## Increment 017 implementation and review — 18 November 2026

Implemented the user-authorized V2 list and contextual ordering. Production now
shows token properties, protection/type/link icons, HEX and color-space summaries,
compact source-only coordinates, and dimension/duration summaries. All tokens sorts
by type/layer/group/natural name; selected groups include descendants sorted by
subgroup/name. All content and canonical authoring remain unchanged.

[Increment 017](../increments/017-token-list-properties-and-ordering.md#independent-review-and-handoff--18-november-2026)
owns the agreed scope, bounded HEX mapping, evidence and limits. Typecheck and 55
focused tests passed; final presentation changes passed seven focused tests. The
independent reviewer passed 16 tests and reported no actionable production findings.
Developer browser checks covered wide/compact/phone, search, scope ordering, keyboard
selection and narrow inspect/back; coordinator/reviewer inspected captures.

User review is next, especially density: the production Value column wraps some
coordinate triples into taller rows. Screen-reader output, comprehensive long-path,
larger-list, broader-engine and full draft/history qualification remain unverified.
Approximately 26/30 aggregate verification minutes and one/two harness repairs used;
checks stopped. Earlier campaigns remain stopped. Staging/commits/push remain user-owned.
Suggested commit: `feat: expand token list properties and contextual ordering`.

## Token list ordering amendment — 18 November 2026

The mockup now follows the user's requested All tokens order (type → layer → group
→ natural name) and selected-group order (relative subgroup → natural name).
The [V2 ordering amendment](../../prototypes/token-list-v1/DESIGN-V2.md#ordering-amendment--18-november-2026)
owns the sample type/layer order and verification. Both scopes were checked in the
in-app browser; production behavior remains unchanged. User design feedback is next.
Suggested commit: `docs: apply contextual token list ordering to mockup`.

## Token list V2 mockup — 18 November 2026

The [V2 proposal](../../prototypes/token-list-v1/DESIGN-V2.md) incorporates the user's
six browser annotations: link/clock/type icons, HEX headlines, all five color-space
representations with authored emphasis and separate alpha, and full paths below
parent paths. The follow-up small-device instruction limits compact color rows to
HEX plus the authored source representation and alpha; references retain their target.
The existing preview route now shows V2; V1 notes and screenshots remain historical.

Designer and coordinator visually inspected the revised mockup, including a 390px
phone capture. V2 notes own the bounded verification evidence and the prototype-only
perceptual HEX fallback proposal; no production fallback/export policy was changed.
Approximately four of six additional verification minutes used, zero harness repairs.
User feedback is next. No analyst approval or production implementation is inferred.
Suggested commit: `docs: refine token list color representations mockup`.

## Token list V1 mockup — 18 November 2026

The user requested a mockup of the proposed token-list properties in the existing
app shell. A separate designer created the [standalone V1 prototype](../../prototypes/token-list-v1/DESIGN-V1.md)
with Token / Type / Layer / Value columns, descriptions under identity, protected-only
regeneration indicators, authored reference targets and responsive summaries.
Search, namespace scopes and selection illustrate the proposal using sample data.
Current shell, theme, fonts and owned controls are reused; production application
files and dependencies are unchanged. The designer's notes own the viewing command,
artifacts, verification evidence and prototype limits.

Coordinator visually checked desktop and narrower renderings. This is a design
proposal awaiting user feedback, not an agreed increment, analyst-reviewed contract,
or implementation authorization. Earlier qualification campaigns remain stopped.
Suggested commit: `docs: add token list design prototype`.

## Four-decimal color presentation — 18 November 2026

Implemented the user's requested [color display policy](../project/presentation-conventions.md#color-display-precision)
as a focused presentation change. Table and inspector summaries plus unfocused decimal
fields use up to four decimal places; focused fields and exact/raw data retain full
precision. Focus/blur never writes the draft. Existing integer RGB entry and domain
conversion precision remain unchanged. No separate feature increment or independent
review was required or claimed.

Verification: `npm run typecheck` passed; focused authored-value, identity-presentation,
session and integer-RGB tests passed (70 tests). An isolated Chrome project verified
rounding, precise component/alpha values after Apply, passive space switching,
invalid input preservation, Cancel, keyboard focus/blur, resolved summaries and raw
derived precision. The [desktop capture](../../output/playwright/color-precision.png)
was visually reviewed. Affected file ownership/consumers and Markdown links were
reviewed; no styling exceptions or dependencies were added. Broader responsive and
screen-reader checks were not run. Approximately five of ten minutes of the scoped
verification allowance were used, with one environment setup retry and no product
repair cycle; checks stopped after the focused checks passed. Earlier qualification
campaigns remain stopped.

The user reported committing and pushing this change on 18 November 2026.
The verification limits above remain unchanged.

## Increment 016 user acceptance — 17 November 2026

The user tested the implemented workbench, reported being happy with the result and
explicitly accepted Increment 016 while retaining its remaining verification limits.
The increment is completed and user-accepted. Independent review found no actionable
production-code defect. Colors remain provisional; palette refinement is deferred.

[The increment record](../increments/016-transient-toast-feedback.md#user-acceptance--17-november-2026)
owns the acceptance, evidence and limits. Specific manual test cases are not inferred.
Full production-flow coverage, hidden-tab timing, reduced-motion rendering, actual
screen-reader delivery and other recorded runtime cases remain unverified as documented.
Approximately 14 of 15 aggregate minutes and one of two repairs were used before checks
stopped. Acceptance does not restart verification or mark untested cases as passed.
Earlier campaigns remain stopped; any further agent verification needs a separately
authorized bounded follow-up. No further acceptance action is pending for Increment 016.
Staging, committing and pushing remain with the user.

## Historical handoffs

The following entries describe their state at the time. Their pending-approval wording
and proposed budgets are superseded by the current handoff above.

## Toast V4 analyst recheck — 17 November 2026

The user reviewed V4, reported being happy and authorized the analyst recheck.
The separate analyst found no remaining actionable design findings in the bounded
source review. [Increment 016](../increments/016-transient-toast-feedback.md#v4-analyst-recheck--17-november-2026)
records closures, AC-1–AC-9, both message-owner inventories and the stable snapshot.
Focus/exit cleanup, visible-only announcement admission, adaptive overflow and the
noninteractive queued preview are consistent at source/design level. Colors remain
provisional, with aesthetic refinement deferred.

Recheck used approximately three of four minutes, zero repairs, then stopped.
No browser or application tests ran; actual integration, short/narrow viewport and
assistive-technology evidence remain implementation checks. Earlier campaigns remain
stopped. Documentation links and whitespace checked. The contract is Draft / Not
started. Next is user agreement to Increment 016 and V4 plus authorization for a
separate developer followed by independent review under the proposed 30-minute /
two-repair verification ceiling. Staging, committing and pushing remain with user.

## Toast visual prototype V4 — 17 November 2026

The user requested a partial queued-message cue and more icon spacing after
committing/pushing V3. The designer's [V4](../project/toast-feedback-v1.md) shows the
beginning of the next queued message beneath the full stack within its height cap.
The cue has no actions, timer or announcement until admitted. Oversized messages
retain sole/manual-dismissal behavior and now have increased top padding.

Coordinator browser viewing confirmed two full toasts plus a partial third in the
short-window simulation and checked the long-message spacing. The
[increment record](../increments/016-transient-toast-feedback.md#v4-queued-preview-refinement--17-november-2026)
records tradeoffs and evidence limits. Approximately three of four aggregate minutes
used, zero repair campaign; checks stopped. No production code or application tests.
V4 awaits user review before analyst recheck; colors remain provisional. Staging,
committing and pushing remain with the user.

## Toast visual prototype V3 — 17 November 2026

The user reported committing/pushing the review and accepted adaptive overflow.
The designer delivered [V3](../project/toast-feedback-v1.md), with fewer visible
toasts when space is tight, an oversized manually dismissed scrollable message,
and corrections for exiting-toast focus and hidden-document announcements.
The [increment record](../increments/016-transient-toast-feedback.md#v3-prototype-handoff--17-november-2026)
owns evidence, the explicit persistent-color inventory and remaining limits.

Browser checks confirmed simulated height handling, oversized persistence/scrolling,
reachable dismissal, focus return and queue advancement after rapid dismissal.
Background/screen-reader delivery and real narrow/short viewport behavior remain
unverified. Six aggregate revision minutes consumed, zero harness-repair campaign;
checks stopped. Production code is unchanged; no application tests ran. V3 awaits
user artifact review before analyst recheck, final agreement and implementation
authorization. Colors remain provisional. Staging/committing/pushing stay with user.

## Toast V2 analyst review — 17 November 2026

The user approved V2 for analyst review, with aesthetic palette refinement deferred.
The [Increment 016 review](../increments/016-transient-toast-feedback.md#v2-analyst-findings--17-november-2026)
confirms the status scope and records three required findings: exiting-toast focus
can stall removal; background outcomes can consume announcements before return;
and short-viewport stack handling plus the persistent-color region inventory need
clarification. The prototype is not ready to be treated as implementation evidence.

The separate analyst performed source/contract review only, approximately four of
five minutes, zero repairs, then stopped. No browser or application tests ran.
Earlier budgets/campaigns stay stopped. Final contract/design agreement and production
implementation authorization remain pending. Next is a concrete overflow proposal
for user review plus corrections to the intended focus/announcement behavior.
Staging, committing and pushing remain with the user.

## Toast visual prototype V2 — 17 November 2026

The user found V1 broadly good and requested inverted status colors for every
notification/toast type to improve separation from the neutral workbench. The
[design record](../project/toast-feedback-v1.md) now identifies V2 at the same
prototype URL. Success, information, error and warning use dark status surfaces
with light text/icons; dismissal and action controls have adapted hover/focus colors.
Scope, timing and behavior remain unchanged. Production source is untouched.

The designer checked source and isolated contrast (all four pairs exceed 4.5:1),
and the coordinator visually inspected all four treatments together in the browser.
This focused revision used approximately two aggregate minutes, zero repairs; prior
V1 checks remain stopped and their runtime limits are unchanged. No application tests
or analyst review ran. V2 awaits user approval for analyst review, not implementation.
Staging, committing and pushing remain with the user.

## Toast visual prototype V1 — 17 November 2026

The user accepted the transient-confirmation scope and authorized the visual
prototype, explicitly requesting appropriate error status colors. The separate
designer delivered [V1](../project/toast-feedback-v1.md): bottom-center green success
and blue information toasts, persistent red errors and amber warnings, dismissal,
paused five-second timers and proposed stack/modal/navigation behavior. The live
prototype is available from its design record. Production code is unchanged.

Coordinator browser checks confirmed rendering, expiry, dismissal/focus return and
three visible toasts after a five-event burst. Isolated text/surface contrast checks
passed 4.5:1 for all four pairs. Remaining runtime gaps and prototype-only behavior
are explicit in the design record. Prototype verification stopped at approximately
five of eight aggregate minutes; initial preparation remains eight minutes separately.
Markdown links and whitespace checked; no application tests or analyst design review.

Next: user assesses placement, colors and motion in V1 and identifies whether it is
ready for analyst review. Final contract/design agreement and production authorization
remain pending. Staging, committing and pushing remain with the user.

## Toast feedback proposal — 17 November 2026

The user requested transient dismissible notifications with bottom fade/slide motion
and status colors. Separate analyst and designer preparation produced the
[Increment 016 draft](../increments/016-transient-toast-feedback.md), still Draft /
Not started. The initial recommendation is five-second bottom-center confirmations,
with hover/focus/hidden-page pauses and pale success/information colors. Progress,
errors and actionable recovery messages would stay contextual. That scope and the
initial design direction await user feedback before prototyping; analyst design
review and final implementation authorization have not occurred.

Only preparation documents changed. Source review, Markdown links and whitespace
were checked; no application tests or runtime acceptance. Approximately eight aggregate
preparation minutes, zero repairs. Existing application work, acceptance and stopped
campaigns are preserved. Staging, committing and pushing remain with the user.

## Panel slides and navigation footer — 17 November 2026

The user requested smooth panel entrance/exit with slower synchronized chevrons,
then removal of the navigation project/group-count footer. Both are implemented.
Desktop tracks resize as fixed-width content slides outward/inward; headings and
chevrons share a 500 ms duration/easing. Content stays mounted, with collapsed
content immediately inert and hidden from assistive technology, then visually hidden
after exit. Reduced motion disables transitions. The footer and obsolete selector
are removed. [Presentation conventions](../project/presentation-conventions.md#panel-motion-refinement--17-november-2026)
own the CSS exception and state-preservation approach.

All typecheck scopes and 34 existing layout/coordination/inspector tests passed before
the subsequent footer removal and equivalent width-variable consolidation. Browser
checks at approximately 1395 × 1269 confirmed intermediate width/translation values
in both directions for both panels, final collapsed widths of 52/48 px, hidden/inert
content and retained toggle focus. Final visual inspection confirmed the footer is
absent and both panels are open. No project data was edited. Selected-token drafts,
rapid reversals, narrow layouts and reduced-motion runtime were not exercised; their
coverage is limited to source review and existing tests, not new runtime acceptance.

Self-review checked affected component owners, callbacks and CSS scope; whitespace
passed. Approximately seven minutes of focused verification, no harness repair or
independent review. Initial browser annotations intercepted actions; checks succeeded
after that overlay cleared. Earlier campaigns remain stopped. No decision or human
check is needed. Staging, committing and pushing remain with the user.

## Panel header refinement — 17 November 2026

Further user annotations requested plain NAVIGATION and INSPECTOR headings,
matching icon-only controls, and a visible inspector rotation. Navigation now has
an independent heading and the same ghost/icon Button variant as the inspector.
Inspector warnings and inspection-only feedback remain separate from its heading.
Both chevrons use explicit rotation endpoints and a 300 ms transition, with the
existing reduced-motion exception. Existing callbacks and component owners remain.

All typecheck scopes and 34 layout/coordination/inspector tests passed; whitespace
and affected owners were self-reviewed. Browser checks at approximately 1395 × 1269
confirmed both buttons are 36 × 36, labels are headings, and collapse/expand retains
focus. Live computed rotation progressed from 0 to 5.69 degrees during inspector
collapse, confirming interpolation rather than just changed endpoints. Both panels
were left open. No data was edited. Reduced-motion runtime, narrow layouts and
selected-token rendering were not exercised; source inspection is not runtime proof.

Verification took approximately four minutes, including one unsupported animation
inspection call replaced by computed-style sampling. No further campaign or independent
review was started. Earlier stopping decisions remain intact. No human decision or
check is needed; staging, committing and pushing remain with the user.

## Panel chevron feedback — 17 November 2026

The user accepted, committed and pushed the previous three browser corrections,
then requested panel-toggle placement changes. The navigation chevron now sits
at the far right of its label, pointing left when open and right when closed.
One mounted icon rotates through a transform transition, disabled for reduced motion.
The inspector toggle now sits left of the status text and token heading. Its existing
rotation and persistent mounted control remain intact; the token heading spacer and
collapsed-rail offset move with it. This is a focused fix, not a reopened increment.

All typecheck scopes and 34 existing layout/coordination/inspector tests passed.
In-app browser checks at approximately 1395 × 1269 confirmed placement, both panels'
collapse/expand actions and retained keyboard focus. Computed styles confirmed the
navigation rotation endpoints and transform transition. Source review covered reduced
motion, the token-editor spacer/offset, existing owners and unchanged callbacks.
Reduced-motion runtime, selected-token rendering and narrow layouts were not exercised;
these limit visual evidence, not claimed passes. No project data was changed.

Self-review and whitespace checks completed in approximately four minutes, with no
harness repair campaign or independent review. Earlier acceptance and verification
stops remain unchanged. No user decision or check is needed. Staging, committing and
pushing remain with the user.

## Focused browser feedback — 17 November 2026

The user's three annotated corrections are implemented: group rename is a pencil
button beside the group heading, with title and accessible name `Rename group`;
Undo/Redo counts use the primary foreground/background pair; and the Projects
button is replaced by `Projects / current project` in the header context.
Projects is a native link. Ordinary activation reuses the existing guarded return;
modified activation keeps native link behavior. Busy state prevents ordinary
activation. No routing system, persistence policy or session owner changed.

All typecheck scopes and 11 existing toolbar/layout/icon tests passed. In the
in-app browser at approximately 951 × 865, the placement and colors were inspected;
rename opened with the current name, and cancellation restored focus to the pencil.
No project data was edited. Source review confirmed the existing draft guard and
leave-project callback are reused. The Projects link was not activated in the user's
session to preserve its Undo history. Busy/modified navigation, dirty-draft navigation,
narrow wrapping and long names were not exercised in the browser. These limit the
runtime evidence; they are not reported as passed or as new user acceptance.

Self-review checked the four affected component owners and consumers, shared Icon
use, semantic utilities and unchanged callback ownership. No independent review or
new component/dependency was needed for these small fixes. Verification stopped after
approximately five minutes, without a harness repair campaign. Earlier increment
acceptance and verification stops remain unchanged. No decision or human check is
required now; any further runtime check belongs to the agent if a concrete concern
arises. Staging, committing and pushing remain with the user.

## Workflow communication update — 17 November 2026

The requested v0.6.0 human-review guidance is applied locally in the
[workflow](../workflow/agent-roles.md#human-review-and-communication) and
[increment templates](../increments/README.md). Future chat handoffs explain outcomes,
unfinished work and next actions directly. Questions include a recommendation and
tradeoff; useful human checks include steps, expected results and purpose. Completion
evidence stays in the existing task record by default.

This documentation-only update preserves design review order, authority, acceptance
criteria and all earlier verification limits and stopping decisions. No historical
report or accepted increment is changed or reopened. No conflict needs a user decision
and no human check is requested. Verification is limited to self-review of preservation,
consistency, local links and whitespace; no application tests or independent review.
Staging, committing and pushing remain with the user. No new increment is authorized.

## Increment 015 completed and user-accepted — 16 November 2026

The user agreed the updated [Increment 015 contract and prototype V1.3](../increments/015-workbench-browse-and-inspector-polish.md)
and authorized developer implementation followed by independent review. The
[completion report](../increments/015-workbench-browse-and-inspector-polish.md#completion-report--16-november-2026)
records delivered history count badges/hidden descriptions, concise HEX and rounded
row-only summaries, generic search and workspace group creation, sticky Current/New
inspector composition, and the 2.25rem control baseline across shared/current consumers.
Exact authored/editor data and existing workflow ownership remain within recorded coverage.

Developer R1 passed 87 focused tests and full typechecks/build, with representative
Chrome desktop/narrow/enlarged-root evidence. Independent R1 review passed 38
focused tests and found one AC-10 focus/animation defect. Developer correction R2
keeps the same toggle mounted. Following explicit user authorization for one
five-minute/zero-repair follow-up, the [independent R2 recheck](../../output/increment-015-implementation/reviewer-R2.md)
verified keyboard focus/same-node retention, real normal/reduced-motion rotation,
exact draft preservation, sticky heading and full build/typechecks. No actionable
finding remains within the bounded review. Source hashes matched before/after.

Verification stopped originally at about 18/30 minutes and 2/2 harness repairs;
the separately authorized R2 follow-up used about two of five minutes and zero
repairs, then stopped after passing. Earlier qualification limits remain explicit;
no exhaustive WCAG/browser/recovery matrix is claimed.

The user opened the application from the IDE, checked it and confirmed all requested
changes were correctly implemented. The [acceptance record](../increments/015-workbench-browse-and-inspector-polish.md#user-acceptance--16-november-2026)
owns this 16 November 2026 report. No particular unreported scenario or broader
qualification is inferred. This documentation-only update reran no application
checks. Staging, committing and pushing remain with the user; no further work,
next increment or additional campaign is authorized.

## Variable WOFF2 font maintenance — 16 November 2026

At the user's request, the five static TrueType application fonts were replaced
with two unmodified variable WOFF2 files from the supplied Vercel Geist download.
Both report version 1.900 and a weight axis of 100–900; existing type roles, weights
and fallbacks remain. The [font asset record](../../src/presentation/styles/fonts/README.md)
owns source provenance, hashes, versions and licenses. The download's exact
upstream revision is unverified; Increment 014's original evidence remains historical.

Production build/all typechecks passed. A focused Playwright CLI Chrome check
against the production preview loaded both local WOFF2 assets and resolved
weights 100/400/500/600/900 for each family. Source/asset metadata, resulting font
folder ownership, obsolete TTF references and Markdown/diff checks were reviewed
by the implementing agent. No independent review or broader qualification is
claimed. Staging/committing/pushing remain with the user.

## Neutral / Geist and styling ownership completion — 16 November 2026

The user reviewed the application, confirmed they were happy with the changes and
explicitly accepted Increment 014 on 16 November 2026. The
[acceptance record](../increments/014-neutral-geist-and-styling-ownership.md#user-acceptance--16-november-2026)
owns that report. No particular manual scenarios or broader qualification results
are inferred from it. This documentation update ran no application checks.

The user agreed V1 and Increment 014 and authorized a separate developer followed
by an independent reviewer. [Completion and evidence](../increments/014-neutral-geist-and-styling-ownership.md#completion-report--16-november-2026)
record the Neutral semantic theme, local Geist fonts, Projects hierarchy and F1–F9
styling cleanup. Workflows, authored data, mounted state and viewport policy are
preserved within stated source/test/runtime coverage. Final build/all typechecks
and 153 presentation tests passed before the one-line R2 correction; its focused
acknowledgement test and compiled utility check passed afterwards. Independent
review ran 20 tests and Chrome checks, found one checkbox-minimum omission and
resolved it through exact R2 recheck; no actionable findings remain. Final focused
developer evidence closes enlarged-root lower-action/focus and authoring-return
checks, without changing reviewed source. Full restore/recovery/viewport and
broader qualification limits remain explicit; earlier gaps are unchanged.

Checks stopped at approximately 37/40 aggregate minutes and 1/1 repair. Delivery
is Completed within the agreed bounded scope, without new full accessibility or
offline/PWA claims. User acceptance is now recorded. Staging/committing/pushing
remain with the user. No additional campaign or next increment is authorized.

## Neutral / Geist visual proposal — 16 November 2026

The user requested a visual proposal using Tailwind Neutral, Geist and Geist Mono,
with shadcn-compatible semantic pairs and the earlier Tailwind/CSS revamp retained.
The designer's [V1 proposal](../project/neutral-theme-proposal-v1.md) owns the
proposed mapping, type scale, surface tradeoff and F1–F9 cleanup integration. The
inline review includes Tokens, Projects and palette/type views; Projects borrows
the reference site's editorial hierarchy while keeping selection and Open separate.
Designer source checks and coordinator desktop preview/view switching completed;
the proposal records unverified narrow/font-scaling and host-control behavior.
The user permits a small additional very-light neutral step if needed; none is
selected in V1. V1 subsequently received analyst review and final user agreement
alongside Increment 014. The completion above supersedes the prototype-only
handoff; original preview limits remain historical evidence in the proposal.
Leave staging, commits and pushes to the user.

## Tailwind styling ownership audit — 16 November 2026

The user requested a bounded audit and cleanup proposal, with broad rem preference,
coherent dimension scales and deliberate white/black usage. The
[audit and ordered plan](../planning/tailwind-styling-ownership-audit.md) records
source-confirmed styling conflicts, proposed ownership, unit/scale policy and a
separate palette/design review. At audit time no cleanup was authorized; the
later agreed Increment 014 delivers it as recorded above. The additional third-party Tailwind skill is not being
adopted. Source and Markdown were reviewed; no browser, tests or build were run,
and no new runtime acceptance or independent review is claimed. Earlier acceptance
gaps and qualification stopping decisions remain unchanged. Leave staging/commits/pushes to
the user.

## Presentation organization guidance — 16 November 2026

The user authorized project-specific file organization/naming guidance and updated
review instructions. [Presentation conventions](../project/presentation-conventions.md#file-organization-and-naming)
own the consumer-based placement/naming procedure and bounded resulting-tree check;
AGENTS.md links it and developer/reviewer briefs apply it. The ownership map remains
the source of current paths; architecture retains dependency boundaries. This is
documentation-only guidance, not authorization for another application increment,
unrelated refactoring or renewed qualification. Earlier acceptance gaps/stopping
decisions are unchanged. Changed Markdown, new links/anchors and whitespace were
reviewed; no application tests were run for this documentation-only update. Leave
staging/committing/pushing to the user.

## Editor ownership and browse naming — 16 November 2026

The user authorized the two editor ownership moves and both naming refinements.
TokenValueComparison and resolved-color now live under TokenEditor components/
helpers; NamespaceInventory and its helper replace AllContent/all-content.ts;
browse-view.ts exports TokenBrowseView instead of workspace-view.ts/BrowserView.
Imports and current documentation follow those paths. The
[ownership map](../project/workbench-component-organisation.md#editor-ownership-and-browse-naming--16-november-2026)
records the decision. Visible labels, callback contracts, view discriminator values,
rendered structure and session/command ownership remain unchanged. Prior acceptance
gaps/stopping decisions remain unchanged. Production build/all typecheck scopes,
the nested presentation config and all152 presentation tests passed. Source/test
comparison confirmed only approved names/paths/imports changed. An isolated Git
index detected all6 exact expected renames at the default50% threshold, including
the inventory test filename; destination paths/casing are correct and old paths
are absent. Real index untouched; no browser qualification performed. Leave
staging/committing/pushing to the user.

## TokensWorkbench purpose-based names — 16 November 2026

The user authorized the proposed component/hook renames, including
AuthoringDialog/useAuthoringForm, and flattening WorkbenchRecovery. The
[ownership map](../project/workbench-component-organisation.md#purpose-based-component-and-hook-names--16-november-2026)
records the new names and paths. Imports and current documentation follow those
names; rendered hierarchy, CSS, session/command ownership and prior acceptance
gaps/stopping decisions remain unchanged. Build/all typecheck scopes, the nested
presentation config and all152 presentation tests passed. Source/test comparison
confirmed only approved names/paths/imports and an authoring-owner comment changed.
An isolated Git index verified all34 destination paths/casing and no recovery
wrapper:33 renames detected at the default50% similarity threshold, all34 at10%.
The tiny FeedbackRegion signature/body share one line, causing its low similarity
score despite preserved behavior. Real index untouched; no browser qualification.
Leave staging/committing/pushing to the user.

## Plural workbench naming — 16 November 2026

The user requested TokensWorkbench to match ProjectsWorkbench. The folder,
entry file/exported component and consumer imports use the plural name; the
[ownership map](../project/workbench-component-organisation.md#plural-workbench-naming--16-november-2026)
records the decision. This is naming-only maintenance; state/session ownership
and prior qualification gaps/stopping decisions remain unchanged. Leave staging,
committing and pushing to the user. Production build/all typecheck scopes, the
nested presentation config and all152 presentation tests passed. Source/test
comparison confirmed only approved names/imports changed. An isolated temporary
Git index detected all53 renames, exact destination casing and no old folder; the
real index remains untouched. No browser qualification was performed.

## Token display ownership — 16 November 2026

The user authorized moving the ten token-display files into TokensWorkbench at
their proposed owners: shared helpers/value/swatch components, inspector-shared
ExactSource, and editor-private metadata/resolution panels. Imports and current
documentation follow those paths; the empty top-level token-display folder is
removed. The [ownership map](../project/workbench-component-organisation.md#token-display-ownership--16-november-2026)
records exact placement. This path-only maintenance leaves existing behavior,
editor/session ownership and prior qualification gaps/stopping decisions unchanged.
Production build/all typecheck scopes, the nested presentation config and all152
presentation tests passed. All changed source/test files were compared with the
committed originals: only approved moves/imports changed. No browser runtime
qualification was performed. Leave staging/committing/pushing to the user.

## Shared workbench layout — Increment 013

The user approved the shared structure and authorized implementation. ProjectsWorkbench
and TokensWorkbench now use WorkbenchLayout under `App/components/`. The layout
reuses ApplicationShell, arranges explicit slots without pane wrappers and shares
1120/880 viewport observation. Screen hooks retain focus/surface policy; App retains
unconditional useProjects and host/page/restore context. Command/editor logic, keys,
scroll owners, CSS dimensions and feedback ordering are preserved in source.

[013 completion](../increments/013-shared-workbench-layout.md#completion-report)
records the R1 snapshot, developer evidence and independent review with no actionable
findings. Build/all typecheck scopes and nested presentation config passed. Developer
presentation suite151 and later targeted30 passed; reviewer targeted37 passed.
Browser smoke was unavailable (offline CLI ENOTCACHED); real geometry/focus/scroll,
drawer and mounted editor-session behavior remain unverified. No new manual
acceptance is asserted. Prior campaigns and acceptance gaps remain unchanged.

Checks stopped at approximately16/20 aggregate minutes and0/1 harness repairs.
Leave staging/committing/pushing to the user; no broader qualification restart.

## App screen nesting — 16 November 2026

The user authorized moving Projects and Workbench under `App/components/`, with
all imports and current ownership/architecture documentation updated. The
[resulting tree](../project/workbench-component-organisation.md#app-screen-ownership--16-november-2026)
records physical placement. App retains its unconditional useProjects call,
host/page context and restore sequencing; editor keys and mounted ancestry are
unchanged. Earlier qualification stopping decisions and acceptance gaps remain
unchanged. Production build/all typecheck scopes, the nested presentation config
and all 149 presentation tests passed. All 54 moved files were compared against
the committed originals; only import paths changed. No browser runtime
qualification was performed. Leave staging/committing/pushing to the user.

## Projects presentation reorganisation — 16 November 2026

The user authorized `Projects/Projects.tsx` and moving RestoreDialog with its hook
to `Projects/components/RestoreDialog/`. The project-backup wrapper is removed;
imports and current documentation follow the new names. App retains the same
hook calls, state lifetimes and restore orchestration. The
[ownership map](../project/workbench-component-organisation.md#projects-placement-refinement--16-november-2026)
records this placement decision. Earlier acceptance gaps and verification stopping
decisions remain unchanged. The user subsequently committed/pushed the casing
correction; Git-tree inspection confirmed all Projects paths used uppercase casing.
Production build/all typecheck scopes, the nested presentation config and 39 focused
tests passed. Moved files were compared with their originals: only approved names
and imports changed. No browser runtime qualification was performed.

## Browser host reorganisation — 16 November 2026

The user approved and authorized the reviewed placement proposal. Browser worker
entry/runtime/client, protocol/validation and backup-file effects now live under
`src/hosts/browser/`; source-display assembly lives under
`presentation/token-display/helpers/read-exact-source.ts`. Imports, shared aliases,
TypeScript scopes and current documentation follow the new structure. The
[architecture decision](../project/architecture.md#browser-host-placement--16-november-2026)
records responsibilities and retained coupling. Production build/all four
typecheck scopes, the nested presentation config and 50 focused tests passed.
Seven host files are byte-identical; source assembly changed only its protocol
import. The worker URL regression assertion now checks the new location. No browser
runtime qualification was performed. Earlier acceptance gaps and qualification
stopping decisions remain unchanged. Leave staging/committing/pushing to the user.

## App folder reorganisation — 16 November 2026

The user requested `App/` casing and moved ApplicationHeader/ApplicationShell to
`App/components/`. Imports and current architecture/ownership documentation now
follow those paths; the [ownership map](../project/workbench-component-organisation.md#app-placement-refinement--16-november-2026)
records the decision. This is path-only maintenance; earlier qualification
campaigns and acceptance gaps remain unchanged. Production build (including all
typechecks) and 32 affected presentation tests passed; source moves/imports and
Markdown changes were checked. No browser qualification was restarted.
The user subsequently recorded the case-only rename in Git and confirmed that
the IDE casing error was resolved.

## Latest focused fix

User agreed the editor-only0° fallback for computed powerless hue after committing
UI refinements as `7759f00`. The display projection now keeps black/white/gray
numeric in converted HSL/OKLCH without changing source values, alpha, genuinely
missing authored components or dirty state. Regression checks include transparent
black, all supported viewing spaces, return to source and intentional editing.
Full suite1136 tests/typechecks passed; isolated Chrome new black passed all5
spaces with no missing warning and Apply disabled. [Evidence/limits](../../output/powerless-hue-fix/checks.md)
records self-review, approximately5 minutes, zero repairs. Earlier campaigns and
acceptance gaps stay stopped/unchanged. Leave staging/commits/push to the user.

## Current browser feedback

User committed/pushed012 as `f63abcf`, then supplied six annotated UI comments.
Five requested fixes are delivered: unclipped creation focus outline; Applied/Draft
swatches within token heading, wrapping at320; badge spacing; Undo/Redo height
matching Projects (32px at1077, existing44px at640/mobile); supplementary labeled
sRGB hex preview with alpha and safe unavailable cases. The history next-action
strip was explained and retained. One editor/command owner remains.

[Feedback completion](../increments/012-session-undo-redo.md#browser-feedback-completion-and-review--15-november-2026)
links the exact10-file manifest, developer evidence and independent review.
Typecheck/9 affected tests passed; reviewer passed3 hex tests and independently
inspected source hashes/four screenshots, with no actionable findings. Reviewer
performed no browser interaction; short-height scrolling, exact independent DOM
geometry/screen-reader behavior and unavailable row runtime remain unverified.

Focused checks stopped at approximately13.5/15 aggregate minutes (developer8.5,
reviewer3, coordinator2),1/1 repair. Earlier01235/40 and older campaigns/gaps remain
stopped. No staging, commits, pushes, dependencies or index-casing changes by agents.

## Session Undo/Redo agreement — Increment 012

The user agreed the refined [Increment 012 contract](../increments/012-session-undo-redo.md#final-agreement-and-implementation-authorization--15-november-2026)
and amended [Undo/Redo V1 design](../project/workbench-layout/undo-redo-v1.md),
including the 640px control-label threshold and receipt compatibility policy,
and authorized a separate developer followed by an independent reviewer.
Implementation baseline is `cf3fa82`. Delivery is Partially completed with
[completion and gaps](../increments/012-session-undo-redo.md#implementation-completion-report--15-november-2026);
no new user manual acceptance is asserted.

Agreed: all four current token/group commands; application-owned session snapshots,
50 steps/32 MiB serialized shared payload, no-write no-ops preserving Redo, exact
known admitted diagnostic-baseline restoration under narrow validation, guarded
draft discard and native/modal input undo, conservative invalidation and passive
Redo. Icons plus text from 640 CSS px; icon-only below it with accessible names
and touch targets. Pane thresholds remain unchanged. Project-targeted undo/redo
receipts use a newer internal retained-record version, new-reader support for v1
and safe old-reader refusal/no overwrite. No durable history, authored format or
backup-envelope change. Preserve owner-first folders, one command gate and editor.

## Review order and limits

Separate developer implementation and fresh independent review finished. Reviewer
verified both 27-file manifests and 53 targeted tests. One P2 guard-focus issue was
reproduced and corrected; reviewer resolved it by final source-delta inspection.
No actionable findings remain. [Evidence](../../output/increment-012-implementation/reviewer.md)
distinguishes source review from unavailable independent browser runtime.

Developer checks: initial full suite1122 tests; later targeted53, build/typechecks,
representative Chrome wide/320/640, native typing/application shortcuts, draft guard,
selection/passive Redo and final actual focus checks. Full suite/build predate final
small focus corrections; final typecheck passed. Browser recovery fault injection,
ancestor fallback/modal key combinations, two-tab/old-app browser and broader
responsive/accessibility/stress qualification remain unverified as detailed in the
contract. Earlier acceptance gaps remain preserved.

Implementation checks stopped at approximately **35/40 aggregate minutes**
(developer20, reviewer12, coordinator3), **1/2 harness repairs**; unused allowance
is not a restart. Preparation13/15 and analyst review7.5/8 remain stopped. Source
snapshot is [R2 manifest](../../output/increment-012-implementation/source-manifest-r2.json)
plus [R2 diff](../../output/increment-012-implementation/source-r2.diff). No agent
staged, committed, pushed or changed index casing.

## Increment 011 closure

[011 is Closed, delivery Partially completed](../increments/011-responsive-shell.md#user-directed-closure--15-november-2026).
Its UI and automatic storage-protection implementations and independent reviews
finished, with required findings resolved. User closure is a scope decision, not
a new manual acceptance report. The closure register preserves keyboard/focus/
drawer combinations, zoom/short-height/threshold/long-content cases, long-list
scroll/context, live unavailable/unknown/ownership/replacement interleavings and
native persistence permission UX gaps. Nothing is relabelled passed or silently
transferred wholesale into 012.

Original 011 checks stopped at about 46/60 minutes and 2/2 harness repairs; the
storage amendment at 13/20 and zero repairs. Both stay stopped, including unused
allowance. Earlier 007/009/010 dispositions are unchanged; the
[007 deferred register](../increments/007-local-retention-and-backup.md#deferred-qualification)
retains its zero remaining authorized campaign allowance. Chrome remains the
automated baseline; broader engines follow the fully featured PWA.

## Separate repository-casing observation

The user reports committing the casing correction. Current Git-tree inspection at
`6aa6943` still lists `src/presentation/workbench/Workbench.tsx`, while the physical
owner is `Workbench/`. This discrepancy is recorded without assuming the index
correction succeeded. It does not block 012 planning; no source/index/staging
changes are made to resolve it here.

## Next meaningful action

The user reviews Increment 021 Layer editing in the inspector and
stages/commits/pushes as desired. Earlier
qualification and acceptance limits remain with their owning increments; no
broader verification campaign is reopened.

## Resume

Read AGENTS.md, this handoff, actual Git state and the
[Increment 021 contract/design and evidence](../increments/021-token-layer-editing.md)
before continuing the current handoff or scoping further work. The [pre-closure snapshot](history/2026-11-15-increment-011-before-closure.md)
preserves outgoing 011 detail. [README](../../README.md) owns current commands and
limits; increment records own their agreements/evidence/acceptance gaps.
