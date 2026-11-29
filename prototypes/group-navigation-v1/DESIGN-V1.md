# Group navigation — V1

29 November 2026. Standalone interactive design proposal for user review, approved by the user for analyst review; this is not final contract agreement or production implementation authorization. The later ramp-entry amendment below remains illustrative and requires user review before contract agreement.

Open `index.html` through the repository development server at `/prototypes/group-navigation-v1/` or directly as a local file. No dependencies, network calls, persistence or production source imports.

## Proposed behavior

- One namespace navigation tree. All tokens includes the whole project; Ungrouped means tokens with no parent group. Actual groups retain nested containment. Individual tokens appear only in the central list.
- Namespace paths display group ancestry and local token names separated by slashes. Type and Layer never form part of that path; no export serialization format is implied.
- Group scope includes descendants. Sidebar counts always reflect complete project membership, independent of active filters and search. Empty groups remain visible.
- Type and Layer are independent native select filters above the list. They intersect the chosen location and persist visibly when navigating. Layer not set explicitly means missing layer metadata.
- The list has dedicated Name, Value, Type and Layer columns. Name shows the local name above the full namespace path, including the token name. Ungrouped tokens have a name-only path, without a synthetic Ungrouped segment. Long paths and type labels wrap; compact layouts retain the Type column while hiding Layer.
- The location heading spans the main workspace. Search, Type and Layer sit below it. Clear filters and search retains the location.
- Selection remains in the inspector while location/filter/search changes. An outside-view notice offers Show selected token, revealing it in All tokens and clearing filters/search.
- Separate disclosure and location buttons preserve independent expansion/selection. Initial location is brand / blue and selection is blue / 500.

## Useful review paths

1. Select brand: eight tokens appear, including both blue and red descendants. Choose Semantic: only blue / text remains; brand still shows eight in navigation.
2. Select components / button: Color and Dimension tokens share the same group. Filter by Dimension, then select brand / blue: an honest no-matches state retains the filter.
3. Clear filters and search; select experimental: the empty group remains available. The previous selection stays in the inspector.
4. Select Ungrouped and Layer not set: disabled-opacity appears; neither term represents a synthetic namespace group.
5. Select a different token, then navigate or search it out of view. Show selected token returns to All tokens and focuses its list row.

Type uses a scalable select with All types as the default; example content includes Color, Dimension, Number, Typography, Shadow, Duration and Boolean. Spacing and sizing are namespace groups containing Dimension tokens, not additional value types. A searchable picker is a future presentation possibility if the catalogue becomes long; it would not change this navigation model.

## Scope and assumptions

This mockup illustrates navigation and selection only. Creation buttons are disabled; the inspector displays values without editing them. Example tokens and groups exist only in page memory. Reload resets the proposal. Existing production draft ownership and creation defaults must be preserved if implementation is later authorized.

The desktop composition uses 16px side padding, aligned section headers and neutral system typography. The compact CSS adaptation is illustrative, not a replacement for the production drawer or a responsive acceptance contract. Source inspection is not browser or assistive-technology validation.

The user approved the navigation proposal for analyst review. Analyst review does not establish final contract/design agreement; production implementation remains unauthorized. The subsequently requested ramp-entry illustration below must return to the user before contract agreement.

Suggested artifact commit: `docs: prototype group-first token navigation`.

User refinement: list columns are ordered **Name → Value → Type → Layer**, keeping each value next to its identity. Full paths remain beneath local names.

## Type icon amendment

Requested prototype amendment: distinguish value types with Heroicons Outline glyphs. The Type column retains explicit text alongside its icon. Non-color preview cells reuse that icon; Color retains the authored color swatch.

| Value type | Heroicons Outline glyph |
| --- | --- |
| Color | Swatch |
| Dimension | ArrowsPointingOut |
| Number | Hashtag |
| Typography | Language |
| Shadow | Square3Stack3D |
| Duration | Clock |
| Boolean | CheckCircle |

Experimental navigation indicators show the types of tokens contained in a group, including descendants, or in Ungrouped. They supplement rather than replace the folder/shortcut icon and never assign a type to the group itself. At most two glyphs appear, followed by +N for additional types. A tooltip and accessible description list every contained type. All tokens omits the indicators; empty groups have none. These indicators and their density remain subject to user review. Static SVGs were extracted from the installed Heroicons package; no new dependency or network access is needed.

## Ramp entry and color display amendment

During analyst review the user agreed that selecting a ramp group browses its tokens, with an explicit Edit ramp action, and that list color values use hexadecimal display. V1 now illustrates these refinements:

- `brand / blue` is a sample ramp group. Selecting it continues browsing tokens. Edit ramp opens a read-only placeholder for the existing editor; Close preview returns focus to Edit ramp. The real ramp editor is not reproduced or integrated. This newly added affordance is illustrative and requires the next user review before final contract agreement.
- List color values use `#RRGGBB` only when authored alpha is exactly 1, and `#RRGGBBAA` otherwise, with alpha last. The existing `brand / red / 700` sample now uses authored alpha 0.5 and displays `#B91C1C80`, preserving the token count. Eight-bit display quantizes 0.5 to 0x80; that display does not replace authored precision. Its swatch supports the eight-digit color. These examples demonstrate formatting, not production conversion logic.

No production source, contract, persistence, or draft behavior changed. The implementation remains unauthorized.
