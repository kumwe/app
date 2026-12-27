# Studio authoring in Kumwe App

## Authority and status

This is the single App-side host record for Studio. It does not define a second product direction. The sole
normative statement of Studio product intent is Studio's
[`docs/product-contract.md`](https://github.com/kumwe/studio/blob/main/docs/product-contract.md), currently
`STUDIO-PROD-1.0-draft`. Studio schemas remain authoritative for serialized shapes, Studio contract documents
remain authoritative for protocol semantics, and the two repositories' roadmap status files remain authoritative
for implementation and qualification state.

This record maps that one product contract onto Kumwe App. Other App documents must link here for App-specific
status and must not restate a competing Studio workflow. A target described here is not evidence that it is
implemented.

## The one product outcome

Studio is Kumwe's contextual page builder and content editor. People should think about the content they are
creating, not about opening or operating a separate product.

- Opening Studio from the Content editor always targets the current item.
- An author starts from a blank canvas or an authorized reusable Kumwe content type.
- Layout, blocks, typed fields, field bindings, and entry values are created in one continuous workspace.
- A Kumwe content type presents a reusable choice while retaining separately versioned content-model, Blueprint,
  and authoring-policy artifacts underneath.
- Saving an item, saving the design as a new type, and creating a new type version are explicit different actions.
- Studio may be inline, minimized, maximized, or full-screen, but the resource, unsaved state, authority, and return
  path remain intact.
- Kumwe App does not expose Studio as a primary/top-level navigation workspace. A dedicated full-screen route may
  be an expanded state of the current resource-bound session, never a catalogue-first prerequisite.
- There is no prerequisite Blueprint screen, manual identifier transfer, or copy-and-paste hand-off.
- Authorized extension contributions appear in this same workspace only where their declared target and the host's
  policy allow them.
- Studio is mounted through one canonical configuration per target element. A page may host several independent
  instances; none may infer a Kumwe route, credential, permission, resource, or contribution from a global default.

Editor.js is Studio's private rich-text implementation inside applicable blocks. Editor.js state, tool
configuration, or HTML is not an App contract and does not cross the host boundary.

## Current App truth

App pins Studio `0.1.0-beta.27` across all eight packages in
[`resources/studio-contract/PIN.json`](../resources/studio-contract/PIN.json).
The Composer lock selects the published [Producer 0.13.0](https://github.com/kumwe/producer/releases/tag/v0.13.0)
and [Extension SDK 0.4.7](https://github.com/kumwe/extension-sdk/releases/tag/v0.4.7) packages.
Run `composer install` to install the matching PHP renderer and extension contracts.

### Creating and editing content in Studio

Select **Content → Create content** and choose a type or a blank start. The Content editor
keeps **Title** and **Alias** above the tabs. Alias is the editable URL slug. Choosing a type
makes its fields available to the design. An Article, Document, Guide, Landing page, Page,
Questions and answers, Reference or custom type uses the same editor.

- **Content** opens the item preview and **Open Studio** launches the full builder.
- **Publishing** holds scheduling and the workflow actions available to the current user.
- **Options** gives authorized authors access to the model and reusable template controls.

From **Open Studio**, start with an empty canvas, add a block, or insert a pattern. The builder
also opens authored templates and an existing item's own saved design. Select a block and use
**Content source** in its inspector.

- **Direct value** keeps the value in this block. Switching back to it copies the current linked value.
- Select an existing compatible field to reuse the item's value. Editing that value updates every
  block linked to it. **Edit value** opens the selected value's editor next to the canvas.
- When you can change the type, **Add field** names a new field for this block and starts it
  with the block's direct value. Studio chooses the field kind from the block input.
  **Save new type version** asks for confirmation before updating the reusable layout and fields.
  Other items stay on their existing version. To create a separate type instead, return to
  **Options**, enter a template name and choose **Save as new type**. Then **Save item**
  to store this item's values. Managed website pages and signed extension targets keep their
  own data definitions and allow item edits only.

**Dynamic content** in the Studio toolbar opens the item's values, including those that have no
block yet. Dates with a time use the browser's local clock and save as UTC. For an image,
use **Edit value** to choose or replace the linked asset in Media. **Eyebrow** is optional short text above a heading. **Back to design** returns to the
block inspector without saving or discarding any edits.

For example, in **Document**, add a heading with a sample invoice number. Choose **Add field**,
name it **Invoice number** and link a second heading to the same field. Both headings follow
the same value. Designing a document in Content does not create a business record or post a transaction.

The builder uses the installation's pinned Studio module and locally served fonts. The outline,
block and pattern library, inspector, responsive canvas and undo history belong to the same
session. **Return to the content editor** restores the draft and its publishing controls.

Editors with **settings.manage** can use **Website** for shared typography, colours, navigation,
header and footer blocks. The Pages panel opens other editable items. Saving a website change
applies it to the public site independently of saving or publishing the item. Concurrent website
edits are checked against the opened revision. If another editor has saved first, the local draft
remains open and the conflicting write is refused.

### Combining rows, columns and scroll effects

1. Choose **Add blocks → Add columns**. Pick the two-thirds and one-third layout.
2. Select the wider column in the outline. Choose **Add row**, then pick three equal columns.
   The upper row keeps its content, the lower row has three cells, and the right-hand column
   stays intact. Use **Split into columns** to divide a cell in place.
3. Switch between Desktop, Tablet and Mobile to adjust widths and visual order. Keep the
   reading order meaningful for keyboard users. Reversing the display leaves the source order intact.
4. Select a heading and choose **Settings → Animation → Parallax → Edit parallax**. Enable
   opacity and blur. Start at 0% opacity and 12 pixels of blur, ending at 100% opacity and 0 pixels.
   Scroll the canvas down and back up to see the effect. Use **Add stop** for an intermediate value.
   Each effect has its own positions. A scale of 100% keeps the original size.

The canvas previews unsaved changes. The Content preview shows the last saved revision.
Scroll effects need room to scroll and only run at or above the chosen minimum width. Printing and
the device's reduced-motion setting show the layout at rest.

### Editing the bundled website

The documentation profile installs 28 managed pages across seven Content types. Each untouched entry
receives its own editable Studio Blueprint after the theme settings are applied. Reconciliation preserves
a customized record or an existing layout. The App resolves the exact item and its permissions on every
launch, including launches from **Edit Page** on the public website. A browser hint after administrator
sign-in lets ordinary visitors skip the private lookup. The server rechecks the current session, site,
published path, language and Content update permission. Public HTML remains cacheable.

**Blueprint** edits the individual page design. **Content** edits the underlying entry, including nested
questions, answers, guide steps and button destinations. **Save item** writes the authorized revision.
A layout change on a published page asks for confirmation. Return to Content for the saved PHP preview
and the existing publication workflow. Content type design stays separate on these pages because the
named fields for repeated rows belong to one entry. Reusable and extension types retain their own
authorized Studio modes and save outcomes.

Native page layouts use Studio's production catalog. Hosted field layouts use the separate section,
stack, grid and columns revisions that accept Kumwe fields alongside Studio blocks and patterns.
The rich-text input preserves existing Markdown. The canvas shows formatted links with
the site's styling. Selecting a link edits its block and keeps the editor on the page. Formatting without a lossless Content representation is refused on save.

On an installed documentation profile, set `KUMWE_BROWSER_BASE_URL`, `KUMWE_BROWSER_ADMIN_EMAIL` and
`KUMWE_BROWSER_ADMIN_PASSWORD`. Run `node tools/verify-studio-pages.mjs` to check every front-end link and
compare the public layout, styles, links and ordered blocks with the Studio canvas. Add `--edit-disposable` only on a disposable
loopback installation. This option changes and saves the homepage and FAQ.

### Host operations

Content New and Content Edit mount the pinned, compiled Studio browser module in place for the exact PHP-resolved
target. PHP opens an opaque authoring context and a hybrid host session per mount, emits one Producer-proven
`studio-deployment` document with the exact operation routes, same-origin credentials, CSRF header, locale,
closed capability projection and return context, and answers every operation through
`ContentStudioAuthoringService`, `StudioAuthoringHostPort` and the other App host ports:

- blank and reusable-type starts on Content New, and an exact existing-item start on Content Edit that hydrates
  the item's accepted type, Model, Blueprint and Entry revisions and values;
- typed fields through Studio's Model control, Entry values through its Content mode, and Blueprint layout with
  the host allocating node identities for palette and keyboard insertion;
- `save-item`, `save-as-new-type` and `save-new-type-version` as separately planned PHP transactions with
  visible consequences, value exclusion, an immutable successor type/Model/Blueprint, expected-revision
  conflicts, idempotent replay and audit through the Producer mutation boundary; the session records the start
  it opened with and declares a constant set of save outcomes, so Studio reconciles every accepted save. A
  session without a recorded start (a context opened before migration `20260924060000_studio_content_authoring_start`)
  is refused with `studio.authoring/start-required` before any plan or write; starting it again, or reopening the
  editor, records the start. Contexts expire with the administrator session, so no data migration is needed;
- a successor type version keeps its reusable type's Blueprint identity with a new revision, and a stored
  reusable Blueprint locks exactly the blocks it composes, each of which must have a live renderer;
- inline, minimized, maximized and fullscreen presentation of the same session. The Content editor
  opens first. **Open Studio** uses the wider workspace on desktop and a responsive layout on
  smaller screens. Returning keeps the current Studio draft.
- a clean create canvas at the type's exact stored coordinates when the type has no authored
  layout. Both empty drafts and untouched, initially generated sections open empty. Preview and
  preflight apply the same rule. A persisted structured item with no authored layout still
  presents its derived field section so authors can see its current values. Saving the type
  without changing that generated section preserves structured rendering.
- a validated item design or a published reusable template determines which top-level structured
  fields the visual layout needs. Required fields bound anywhere in the layout stay required.
  Saving a design made entirely of static Studio blocks needs no placeholder data. Supplied
  values, nested constraints and structured form submissions still use their declared rules.
  Missing layouts, mismatched model revisions and empty drafts never authorize a visual-only save.
- publication dates can travel on both the plan and save in
  `draft.entry.extensions["kumwe.app/publication"]`. Both `publish_at` and `unpublish_at` are
  datetime-local minutes. An empty string clears an endpoint. Omitting the extension preserves
  the stored schedule. The host verifies the reviewed draft and saves dates, identity, field
  values and layout in the existing item transaction. Workflow changes retain their independent
  capability checks.
- explicit insertion before, after or inside an existing block. Contextual Studio assigns node identities
  and applies each block's initial properties. The standalone composition editor assigns its own identities.
  Selecting a columns preset creates the columns and their child stacks in one undo step.
  An unavailable destination cannot redirect an insertion to a different parent.
- shared host layout definitions generated by `@kumwe/studio-core` for sections, stacks, grids and columns.
  The target enables production content and presentation, and declares nine Content-field child types
  alongside the web and preview renderer requirements.
  Studio derives the hosted layout revisions from that declaration. PHP checks the exact catalogue and
  [migrates known legacy layout locks](studio-artifact-persistence.md). A standalone pattern with the
  old layout coordinates cannot be used as a hosted pattern without matching dependencies.
- Content-field blocks at revision `core-block-r2`. The text, integer and yes-or-no value ports name the
  inspector control that edits the bound entry value; text uses the multi-line control so bodies keep their line
  breaks. Decimal, rich-text, date, date-time, media and resource ports have no inspector control on the pinned
  shell and are edited in Content mode. Migration `20261007120000_studio_field_block_revision` moved stored
  `core-block-r1` field locks to r2 in place, keeping revision identities;
- per-item layouts ([ADR 0025](roadmap/decisions/0025-item-layout-overrides.md), proposed). Every type declares
  `itemComposition: 'overrides'`, so an author can move blocks on one item, or insert catalogue blocks there
  (covered by the browser and integration journeys), and keep that layout with
  **Save item** without changing the reusable type or its other items. The plan lists the item's entry and its item
  Blueprint as affected, and its consequences say so; a layout save needs confirmation when the item does not yet
  use its own layout, and for every layout change of a published item, including a return to the type's layout,
  which also warns that the public page changes. PHP builds the layout from the sent roots as an immutable
  `content-item-blueprint:<entry UUID>` Blueprint revision, validates it against the session's entry, model, type
  Blueprint, block catalogue, artifact admission and the publication guard, pins it from the entry's composition
  override record and audits it, all in the save's transaction. A layout equal to the type's is not stored, and
  saving one returns an item that used its own layout to the type's. The editor is handed the pinned layout as
  stored, and the accepted-revision preview and the public page render it; a published item's new layout goes live
  on save. An item save is refused with `studio.authoring/type-changed` when the type changed after it was handed,
  or when a create would pin a type version published after its session opened.
  Saving a new type version or a new type from an item's own layout makes it the type's layout and clears the pin;
  an item re-pinned to another type version by any other path, or whose layout is locked to a theme that is no
  longer published, keeps its layout unused, with the diagnostic `kumwe.app/item-layout-detached`. One shared
  `StudioItemCompositionPolicy` carries the policy to the editor, preview and public renderer; sharing it with
  `denied` is the rollback. Blueprint sessions and the generic artifact port refuse item layout ids.
  Migration `20261008120000_studio_item_composition` adds the pointer and the type fence as two nullable columns;
- the interface-locale Studio message catalogue served by the localization port, requested after the deployment has been validated so
  the shell never shows source-language labels first, and the host's own return label, save consequences and
  palette entries (the App's Content field blocks and its empty-section pattern) resolved in the same interface
  locale;
- keyboard-only operation from the Content editor's skip link through the start chooser, the start, the
  presentations, the mode tabs, field definition and non-drag block insertion, with focus returned to the Studio
  region's heading when the shell replaces the chooser;
- an authenticated draft canvas inside the shell and a separate saved preview in Content. Both
  use the same session, ordered preview port and one-use document grants. The host checks the
  model, entry, Blueprint, site permissions and released dependencies before rendering the draft
  with PHP and Twig. Neither operation writes an entry, changes the website or publishes content.
- the structured form as the explicitly labelled `STUDIO-PROD-014` fallback when the runtime or configuration
  is unavailable, when the author requests `?surface=form`, or when a rejected form submission needs correction.

The Content launcher uses Studio's public `parseStudioDeploymentConfiguration()` and
`mountStudio(target, configuration)` APIs for its exact element. It requires an HTTP deployment and scopes selector
resolution to its Content region. It does not discover, claim, or use the handle of a neighboring standalone or
hosted instance. Missing, standalone, or differently targeted configuration leaves the labelled Content fallback;
a configured host refusal remains a refusal. `tests/Browser/studio-mount-isolation.spec.ts` runs the committed App
bundle and pinned official Studio browser module in ordinary HTML, verifies 401 and 403 isolation, and exercises local
canonical project and save-intent downloads plus lossless import into a fresh instance without host requests.

The same spec's `@packaged-studio` journey opens a PHP-issued Content session beside the local editor.
An omitted preview operation leaves the control unavailable. The author creates a field and layout,
saves a type and item, returns to the saved item, checks the values, previews the accepted revision,
moves it through Review and Published, then verifies the anonymous response. The two editors retain
independent state. The [distribution workflow](../.github/workflows/deployment-acceptance.yml)
runs the browser driver from the checkout against the installed ZIP on a separate blank database.
It uses PHP's loopback server with testing configuration. The package contains production dependencies
and compiled assets. Production bootstrap and the three-engine deployment checks remain separate.

Once that blank-site test succeeds, the external driver installs signed extensions through the ZIP's
own PHP services. The external driver runs the full authoring spec on this installation, including
keyboard operation, revision conflicts, type reuse and a successor type version. The
`@packaged-signed-target` journey saves a multiline summary and a two-column
pattern, reopens the mapped item, then verifies both in the authenticated preview and on the published
page. On this isolated installation it then disables the owner, rejects a signed incompatible package,
reactivates the original and upgrades the grid. It checks the public response during each interruption
and compares the stored layout before and after confirmation, including its historical bytes.
The installed ZIP also runs the keyboard and accessibility checks in Hebrew and Arabic on desktop and
mobile. The application runs without the checkout's dependencies or test files.

The journey is automated in `tests/Browser/studio-authoring.spec.ts` on Chromium desktop and mobile, with its
interface locale as a parameter, and in `tests/Integration/Studio/ContentStudioAuthoringJourneyIntegrationTest.php`
on every engine. The same spec proves keyboard-only operation, an accessible name and reading order for every
focus stop, touch on the mobile project, reflow at 320 CSS pixels and the WCAG 2.2 AA scan on every state;
`tests/Browser/studio-authoring-right-to-left.spec.ts` repeats the keyboard walk in Hebrew and Arabic on desktop
and mobile with localized names, right-to-left order and no overflow. `tests/Architecture/StudioProductionRuntimeTest.php`
refuses any production Node.js, npm or Vite requirement.
[`tests/Fixtures/Studio/composition-acceptance-journey.json`](../tests/Fixtures/Studio/composition-acceptance-journey.json)
records the historical beta.3 assessment. The existing behavioral tests above establish current integration
results; the inventory is not an additional release gate. Acceptance follows
[ADR 0021](roadmap/decisions/0021-automated-acceptance-and-sampled-capacity.md): the maintainer's merge after every
automated check is green is the acceptance, and no separate human qualification run exists.

### Editing from the website

Sign in to Administrator, then open a published page in the same browser. **Edit Page** in the
site header opens the editor for that item. Select **Open Studio** to work on its design. On a translated homepage it opens the language being viewed.
The link needs JavaScript and permission to read and update the item. A private request under
`/administrator` checks those permissions, so the administrator cookie stays on its existing path
and cached public HTML contains no editor links.

To check a running installation of the `documentation` profile, set `KUMWE_BROWSER_ADMIN_EMAIL`
and `KUMWE_BROWSER_ADMIN_PASSWORD`. Set `KUMWE_BROWSER_BASE_URL` if the site is served somewhere
other than `http://127.0.0.1:8080`. Run `node tools/verify-studio-pages.mjs` with Playwright
Chromium installed. It opens every published fixture through **Edit Page** and checks the item
and ordered canvas blocks against the public page without saving any changes.

On a **fresh disposable local database only**, `node tools/verify-studio-pages.mjs --edit-disposable`
also changes the homepage heading and block order, then edits the first FAQ question and rich-text
answer. It checks both saves in the authenticated preview, in Studio after reloading and on the
published site. These two edits stay in that database. This option requires a loopback URL.

### Editing on the canvas and returning to the form

Open Studio to see the current design inside the website template. A new item can start
with an empty design. The canvas renders unsaved block changes, linked values and authorized
style changes without replacing the public page. Select a block directly on the page or in the
outline. Its highlight and drag controls sit above the rendered content without adding spacing.
Desktop, Tablet and Mobile use the configured viewport widths. A wide page scales down to fit
beside the inspector while keeping its line breaks and responsive layout.

The website frame runs without scripts. Navigation and form submission are disabled so that
selecting a button keeps the draft open. Blocks with entrance effects are shown in their final
position. The public administrator shortcut stays outside this visitor view. If a render fails,
Studio marks the preview stale. Correct the draft using the outline and inspector.

Return to the content editor for title, alias, publishing and the last saved preview. Save the
item to update that preview. Document authors can print the accepted design from there without
website navigation. Saving a reusable design is a separate action from saving the item.

Refreshing the saved preview opens a new sandboxed frame. The browser sends the administrator's
origin for each single-use document request, while the preview itself keeps its no-referrer
policy. The editor checks the requested revision and the complete set of block markers before
showing the result. The print action follows the latest verified preview.

### When a saved layout depends on an unavailable block

The Content editor checks the authorized layout before mounting Studio. If a stored block is missing,
its version, revision or integrity differs, or its renderer is unavailable, the editor lists its saved
identity and the reason. The notice stays visible beside the structured form even when Studio cannot
open. Use the form to work on fields. Restore the matching trusted block and renderer before editing
the layout, then reopen the item. The check never changes a saved layout, authorizes a renderer or
replaces the checks on save, preview and publication.

### Remaining work

- **Extension target scope.** The [supported profile](#extension-reuse) binds a managed Content type to
  a signed declaration. Other resource stores, custom save operations and new field kinds need their own
  host implementation before admission.
- **Per-item layout.** The pinned shell has no "use the type's layout" action, so an author restores
  inheritance by moving the blocks back to the type's arrangement. Its save confirmation lists consequences, not
  affected artifacts, so the consequence text names the item's entry and item Blueprint. In the Hybrid session
  the default section's field blocks can be reordered inside the section, while root nodes stay fixed. A
  per-type switch, staging a published item's layout and purging the layouts of removed entries are left to
  later decisions (ADR 0025).
- **Draft scope.** The hosted item canvas sends the new model, values and design with
  each render. The separate Content preview and print view read accepted revisions only.
  A detached shared-region editor uses Studio's local renderer while editing that region.
- **Extension field adapters and block migration.** An admitted extension block
  is used, saved, previewed and rendered, and on every engine a disabled extension withdraws its block from the
  contextual catalogue while an item composing it still opens with the unresolved block preserved, its values
  still save, a type save that could no longer lock the block is refused, and an upgrade keeping the block's exact
  coordinates restores it. The signed App fixture contributes a reusable grid pattern. Every nested block
  must match an admitted dependency and its lock. The browser journey checks the expanded grid on save,
  reopen, preview and publication. A signed adapter can select the App's multiline control for a plain
  string. Content models still lack extension field kinds. The [signed item upgrade](#signed-item-block-upgrades)
  supports exact, lossless changes to the block coordinates of an individual layout.

The model-version composition route,
`/administrator/content-models/{id}/versions/{version}/composition`, remains a transitional Blueprint-only
surface and is not the authoring entry point.

## Product-contract mapping

| Requirement | App status | Required App outcome |
|---|---|---|
| `STUDIO-PROD-001` | Implemented, automated | Launch from Content create/edit with the exact trusted resource context. |
| `STUDIO-PROD-002` | Implemented, automated | Offer blank and reusable-type starts without copying entry values. |
| `STUDIO-PROD-003` | Implemented with pinned-release limits | Compose layout, fields, bindings, and values without a manual screen hand-off. |
| `STUDIO-PROD-004` | Implemented, automated | Present one reusable type while preserving exact Model, Blueprint, policy, and revision identities. |
| `STUDIO-PROD-005` | Implemented, automated | Hydrate the item's exact accepted type, Model, Blueprint, Entry revisions, and values. |
| `STUDIO-PROD-006` | Implemented, automated | Implement separately confirmed item-save, new-type-version, and new-type outcomes. |
| `STUDIO-PROD-007` | Implemented with pinned-release limits | Preserve full session state across inline/minimized/maximized/fullscreen presentation and return. |
| `STUDIO-PROD-008` | Implemented for mapped Content types | Resolve core and extension content areas through one generic Studio target declaration. |
| `STUDIO-PROD-009` | Partial | Apply the canonical contribution lifecycle to blocks, field adapters, and patterns on admitted targets. |
| `STUDIO-PROD-010` | Implemented, automated | Route every durable effect through declared host APIs and PHP App authority. |
| `STUDIO-PROD-011` | Implemented, automated refusal | Ship compiled assets; require no Node.js, npm, Vite, or JavaScript server in production. |
| `STUDIO-PROD-012` | Implemented, automated | Remove pre-creation, copy/paste, catalogue-first, and manual revision reconciliation. |
| `STUDIO-PROD-013` | Implemented with pinned-release limits | Prove keyboard, explicit-control, touch, assistive-technology, zoom, directionality, and reflow parity. |
| `STUDIO-PROD-014` | Enforced | Keep target, primitive, integration, package, conformance, gate, and fallback claims distinct. |
| `STUDIO-PROD-015` | Automated in part; not accepted | Prove the complete integrated acceptance journey exactly as specified by Studio. |

`Partial` and `Implemented with pinned-release limits` never mean the end-to-end requirement is accepted.

### Historical dependency and ownership assessment — 2026-09-28

This assessment describes the beta.3 integration before the beta.7 adoption. Its package versions and findings
about field identities, repeated saves and localization are historical; they do not describe the current pins or
add release prerequisites. The current preview limitation and extension boundaries are described above.

The GitHub release collections, exact npm packages, Composer lock and corresponding tag sources were inspected.
The latest published SDK is `v0.3.3` (`3d91050261bc26a5d89966250f88b11705b4923b`), already locked by App;
Producer is `v0.3.0` (`65d0a10ce39954738f091ec4b5e2626768053c8d`), also already locked. Studio's latest coordinated
release is `studio-v0.1.0-beta.6` (publication source `e0ca7a39b0ebf1e874d4b7e6d7df35591b4fa6a6`). App and Producer
remain on beta.3, source `42b149251a9f17a2ef8f32db0d9dd1ac2fcfec8a`, release-record SHA-256
`c1860c64d1a4ce1e6d9b96ea94a2d63df42e8ebaaf423ed5b4fa4dd841ed39a4`. No pin or vendor bytes changed.

| Requirement and remaining behavior | Exact evidence and owner | Concrete prerequisite and App follow-through |
|---|---|---|
| `STUDIO-PROD-008`, `015` step 4: extension-owned target | SDK 0.3.3 `src/Spi/Contribution/CanonicalCompositionKind.php` admits six composition kinds, not `authoring-target`; its public Studio SPI supplies preview rendering, not authoring-resource authority. Studio beta.3 already publishes `authoring-target.schema.json`. | SDK must publish a successor manifest generation carrying the existing canonical target document and a manifest-bound, host-neutral resource-authority SPI, with a runnable extension target fixture. App then admits it under the same trust/generation and capability checks as the core declaration and binds its PHP operations. An App-only manifest kind or a private extension editor is not closure. |
| `STUDIO-PROD-009`, `015` step 12: usable field adapter, pattern and migration | SDK `resources/fixtures/generations/manifest-6/kumwe.json` names `money`/`decimal` extension field kinds; App Content projects built-in kinds. Its pattern names `section`/`text` dependencies absent from its declarations. Its migration lacks a runnable predecessor/successor fixture. | SDK supplies a self-contained pattern and versioned migration fixture; extension field support must be declared through the owning Content/SDK contract. App still owns target-filtered admission and persistence of accepted migration results, plus disable/unresolved/upgrade browser and database proof. A fixture correction alone cannot close that runtime work. |
| `STUDIO-PROD-003`, `007`: unsaved Entry and presentation across saves | Beta.3 `packages/core/src/contextual-session.ts`, `assertSaveResult()` and `reconcileExcludedDrafts()`, accepts prior accepted state and preserves excluded local values and presentation; the published core and compiled browser bytes contain this behavior. Upstream tests include “saves a distinct new type without sending Entry values” and “preserves local presentation and adopts the exact planned host successor context”. | No Studio release is needed for that reconciliation. App must preserve exact authored field identities across its `schemaFromModel()` / `ContentStudioProjector` boundary and prove values/bindings before the first type save. App reports the recorded start presentation as the accepted base of every save result (`ContentStudioAuthoringService::saveResult()`); the Content editor starts maximized (ADR 0024). Do not add Entry values to reusable-type requests or relax Studio's result guard. |
| `STUDIO-PROD-003`, `010`: live draft in hosted in-shell preview | Beta.3 `packages/studio-lit/src/hosted-services.ts::assertConfiguredPreviewSupport()` explicitly refuses enabled HTTP preview until a complete draft can be staged. That guard is unchanged in beta.6. | Studio must publish canonical complete-draft staging and its authenticated HTTP binding, with mismatch/cancellation/teardown vectors. Producer must implement and release that exact pin. App can then connect its existing preview authority to the published operation; accepted-revision preview remains the current bounded capability. |
| `STUDIO-PROD-013`: localized chooser and save confirmation | Beta.3 `hosted-start.ts` calls `messageText()` without per-mount overrides; `hosted-runtime.ts::createSaveConfirmationSurface()` writes fixed English labels. These paths are unchanged in beta.6. | Studio must expose per-mount catalogue input for both surfaces, localize confirmation labels, and publish it. Producer and App adopt the same family and App proves all shipped locales. An App DOM rewrite would duplicate Studio ownership. |
| `STUDIO-PROD-015`: clean packaged authoring | Existing App source/browser and database evidence does not drive Studio from the production-topology artifact. | App's deployment-acceptance lane must drive the real PHP-hosted journey from the built artifact, without production Node/npm. This is App qualification work, not an upstream release dependency. |

The reuse review used capability-index digest
`ea1e5091c8c846ec8434e6e45cc04a384e43187b1f5aae9d147b9c0814783826`, Producer's charter, public API/capability/service
manifests and host agreement, the SDK manifests and Studio SPI, and Studio's public mount documentation, installed
types, source and browser tests. The implemented App change owns only its Content mount selection and configured
host requirement. Portable mounting, local export/import, contract validation and reconciliation remain upstream.

## Configuration-first deployment boundary

Studio owns a portable mount contract; App supplies one instance of that contract for each eligible Content target.
The exact serialized member names and validators belong to Studio's published schemas and packages. App must consume
that contract after coordinated publication and must not create an App-private replacement while the upstream shape
is still changing.

For a hosted Kumwe instance, PHP emits HTML-safe JSON adjacent to the target element. The canonical configuration
must name the exact resolved operation endpoints, credential mode and CSRF transport, opaque context/session seed,
locale, authorized Studio capabilities, content and field inputs, reusable-type choices, admitted blocks and
patterns, media and preview services, explicit save outcomes, and return context. It may map several logical
operations to one physical dispatcher, but browser code receives the resolved URLs and never constructs them from a
base-route convention. Raw App capability maps remain server-side; only the closed Studio projection crosses the
boundary.

The administrator session cookie remains `HttpOnly`. Configuration tells Studio to use same-origin browser
credentials and supplies the scoped CSRF header name/value required by App; it never exposes a session cookie or
turns a bootstrap value into durable authority. PHP authenticates and authorizes every request again, re-resolves the
target and active contribution generation, validates the canonical request, and applies revision, transaction,
idempotency, audit, and outbox rules before accepting an effect.

Absence has two deliberately different meanings:

- An intentionally backendless Studio mount with no configured host route is Studio's standalone mode. Studio owns
  its built-in static catalogue, blank local canvas, canonical JSON import, and JSON download behavior.
- Kumwe Content is a hosted integration. If its complete canonical configuration or qualified runtime is absent or
  incompatible, App renders the named structured-editor fallback. Once a route is configured, an authentication,
  authorization, validation, conflict, rate-limit, or server response remains authoritative and must never be
  converted into standalone/offline success.

Each mount owns its DOM root, configuration, lifecycle, unsaved state, and opaque context. No singleton element ID,
global mutable adapter, shared sequence, or page-wide unload listener may couple otherwise independent instances.

## Host boundary: PHP is always authoritative

The production request path is browser Studio -> same-origin App endpoint -> PHP application service -> existing
authorization/domain/persistence/audit services. JavaScript can present state and request an operation; it cannot
be the server authority.

Node.js and npm are contributor, build, test, and release tools only. Official browser assets are compiled and
committed or packaged before deployment. Starting, operating, saving, previewing, publishing, and publicly rendering
Kumwe must never require `node`, `npm`, a development server, or a server-side JavaScript process.

The integrated journey needs these PHP-owned application operations. Existing Studio port names and schemas are
used where they already cover the outcome; any missing public protocol operation must first be defined in the
Studio repository and then consumed by App, never invented as a private parallel contract.

| Operation | PHP responsibility |
|---|---|
| Resolve authoring context | Authenticate the actor; resolve site, item or create intent, type/version, locale, workflow, capabilities, contribution generation, and return location. |
| Load blank or reusable start | List only authorized types; load the exact model/Blueprint/policy revision; initialize empty values; preserve all artifact identities. |
| Create a draft item | Call the existing Content application service under transaction, policy, validation, revision, audit, and idempotency rules. |
| Save an item | Validate the Studio result against the pinned type and workflow; compare the expected revision; persist through Content services; return the accepted revision. |
| Save as a new content type | Validate and atomically create the model, reusable Blueprint, policy/bindings, and initial type version without current entry values. |
| Create a content-type version | Show migration and dependent-entry effects; require explicit confirmation; create immutable successor revisions; never rewrite a published version. |
| Save and lifecycle Studio artifacts | Reuse the authenticated generation fence, expected revisions, audit, and replay-safe artifact operations. |
| Media, resources, preview, and publication | Reuse the existing typed host ports and trusted PHP/Twig delivery; reapply policy at every resolution. |
| Dispatch integrations or webhooks | Emit only after an accepted PHP transaction through App's durable outbox/integration services; sign, retry, and audit under host policy. |
| Resolve extension contributions | Admit only the active immutable generation for the exact target/surface/mode and require host-renderable, authorized definitions. |

## Extension reuse

Extensions do not embed or fork Studio. A schema-6 extension declares canonical Studio
`block-definition`, `pattern`, `field-adapter`, `inspector`, `design-vocabulary`, and `migration` documents plus
bounded App host bindings. The App resolves them into the same Studio generation as first-party tools. An
extension surface must not create a new editor, expose Editor.js, or bypass the PHP host operations above.

Schema 7 adds signed Studio targets under `contributions.composition.authoring_targets`.
[Configure a binding](configuration.md) with the site identifier, the exact Content type UUID and the
qualified target ID. An empty list keeps all existing authoring behavior. PHP selects the owner from
the authorized Content model and checks the installed release and active trust generation. The host
supplies the same renderer requirements, field dependencies and revision checks as the core session.

The admitted extension profile has one resource type. It supports create from the selected reusable
type and edit of an existing entry. Authors can use Model, Blueprint and Content in all four presentation
states. Only **Save item** is admitted. Publishing and review still use the ordinary Content workflow.
The host rejects attempts to create or version a type through this session. The general blank chooser
excludes mapped types. A client-supplied target ID or a resource of another owner cannot override that
selection. A change to the extension runtime generation invalidates open extension sessions, including
pending saves and retries of earlier requests. Even if the same signed package is reactivated, reopen
the item to start a new session. Stored entries and revisions remain intact.

For a multiline editor, map the field's data key to a signed adapter in
[`KUMWE_STUDIO_CONTENT_TARGETS`](configuration.md). PHP resolves the target and adapter from the same
active package and grants the compiled control only for Content editing. The control applies to
disclosed, unformatted strings at the top level. Focus alone leaves the item clean. Saving preserves
line breaks. Removing the mapping restores the ordinary string editor after reopening the item.
The portable document contains no executable extension code.

### Planned block upgrades

Rehearse installation on a staging copy. Keep the trusted release active during a planned change.
The installer refuses a candidate that would invalidate a published block lock. It checks item
pointers, shared layouts that follow a head and those pinned to an exact revision across all sites.
The refusal reports an affected layout count and block names without disclosing other sites' entries.
Drafts and unreferenced revisions remain in storage.

1. For a compatible update, preserve the block definition and renderer binding. The package version
   can advance independently. An integrity pin still requires the exact signed block bytes.
2. For a breaking change, use a transitional release that keeps the old block and adds the new one
   under a distinct type. Alternatively, replace the affected blocks with built-in blocks while the
   old release is active. An editor with Blueprint permission previews the result, uses **Save item**
   and checks the public page.
3. For shared layouts, use **Save new type version** and verify the result. Entries left on older
   versions still need their original block. Keep the transitional release until those entries have
   moved to compatible layouts and type versions.
4. Retry the signed install and reopen Studio. A save racing the switch may need to be repeated in
   a fresh session. Verify the public pages before retiring the transitional release.

### Signed item block upgrades

When recovering an already withdrawn owner, ship a canonical `migration` document and a matching
`contributions.composition.host_bindings` entry in the signed successor package. The active
package must own the mapped target, migration and live block definition. The following members of
the migration document select the Content profile for the product fixture.

```json
{
  "artifactKinds": ["block-definition"],
  "sourceVersions": "1.0.0",
  "targetVersion": "1.1.0",
  "lossClassification": "lossless",
  "extensions": {
    "kumwe.app/content-block": {
      "targetId": "kumwe.contract-manifest-seven/product-content",
      "type": "kumwe.contract-manifest-seven/grid",
      "fromRevision": "grid-block-r1",
      "toRevision": "grid-block-r2"
    }
  }
}
```

An emergency withdrawal takes effect even when a published layout depends on the owner.
The structured Content editor remains available. Studio HTML revalidates on each request.
An unavailable pinned renderer causes an uncacheable HTTP 503 until a trusted compatible release
is restored or an editor approves the replacement layout. A signed migration never authorizes an
extension installer to rewrite content on the editor's behalf.

An editor with Blueprint permission reopens the item and reviews the proposed layout. The host
requires one exact forward step for each changed lock. It updates nested node versions and checks
all existing properties, bindings, slots, model, theme and renderers against the live publication
rules. **Save item** requests explicit confirmation before storing a new layout revision. Opening
the editor leaves the old revision and its pointer untouched. The original remains in history
after confirmation. This profile excludes shared type layouts, pinned integrity changes, ambiguous
or lossy steps, version ranges and custom transformations.

When opening a generated default draft, Studio omits obsolete, unused palette entries from the
editor view while preserving the stored revision, every block in use and all integrity pins.

## Implementation sequence and outstanding work

Studio usability work continues in [Studio](https://github.com/kumwe/studio) and its
[Playground](https://studio.kumwe.net/). Keep the existing App integration working while authors
try the revised controls. Once the product owner is satisfied with the editing experience, adopt
the selected release in the [coordinated order](roadmap/STATUS.md#work-towards-stable).
An upstream beta release alone does not trigger an App update.

The earlier S-G1 through S-G7 milestones cover the contract, contextual launch, workspace state,
existing-item and existing-type flows, blank creation and the three save outcomes. The test suites
above exercise those flows. The remaining S-G8 contribution work is tracked under the extension
boundaries above. S-G9 now exercises the installed package. Full product acceptance still requires
a complete integrated run including the target and contribution lifecycle in steps 4 and 12 of `STUDIO-PROD-015`.

## Focused references

- Product intent and acceptance: Studio
  [`docs/product-contract.md`](https://github.com/kumwe/studio/blob/main/docs/product-contract.md)
- Protocol semantics: Studio
  [`docs/contracts/`](https://github.com/kumwe/studio/tree/main/docs/contracts)
- Current Studio implementation and gate state: Studio
  [`docs/roadmap/STATUS.md`](https://github.com/kumwe/studio/blob/main/docs/roadmap/STATUS.md)
- Exact App package/corpus pin: [`resources/studio-contract/PIN.json`](../resources/studio-contract/PIN.json)
- App implementation ledger: [`docs/roadmap/STATUS.md`](roadmap/STATUS.md)
- Detailed phase-S evidence and component map: [`docs/roadmap/studio-integration.md`](roadmap/studio-integration.md)
