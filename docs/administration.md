# Administrator

The graphical administrator is available at `/administrator`. It manages site content, navigation, users and access, public settings, extensions, and templates. The interface shows only actions allowed by the signed-in user's effective capabilities, and the server repeats that authorization check for every request.

Production sessions use secure, HTTP-only, same-site cookies. Every browser mutation is a POST protected by a CSRF token. Updates create audit records; content and navigation use optimistic versions so an old browser tab cannot overwrite newer work.

## Dashboard and navigation

The administrator navigation links to:

- **Dashboard:** publishing totals, recent work, and permission-aware shortcuts;
- **Content:** searchable, filterable and paginated content, graphical editing, workflow actions, trash, and restore;
- **Media:** searchable images and documents, upload, reuse, and deletion;
- **Content models:** graphical field definitions and publishing workflow controls;
- **Navigation:** menus, nested items, ordering, and the public-site menu tree;
- **Users and access:** users, groups, capability grants, assignments, and API/MCP tokens;
- **Extensions:** package upload, activation, disable, and uninstall;
- **Automation:** schedules, recent jobs, retries, and cancellation;
- **Settings:** public identity, homepage, primary menu, color schemes, interaction styles, and regional defaults;
- **Sign out:** invalidates the current administrator session.

A missing section normally means the account lacks its management capability. A direct request to that route receives `403` rather than relying on hidden navigation.

Kumwe App does not add Studio as a top-level administrator navigation destination. Studio appears in the authorized
create/edit context for core and extension-owned content resources, inline or expanded. The current App release has
not completed that integration; its only composed Studio authoring surface is a Blueprint route reached from an
existing Content-type version. The exact target and current gap are maintained in
[Studio authoring in Kumwe App](studio-composition-authoring.md).

## Content and publishing

Each edit creates an immutable revision and audit event. The built-in workflow supports these actions:

| Action | From | To | Capability |
|---|---|---|---|
| Create | — | Draft | `content.create` |
| Edit | Non-trashed record | Same state | `content.update` |
| Submit | Draft | Review | `content.submit` |
| Return for changes | Review | Draft | `content.review` |
| Publish | Draft or review | Published | `content.publish` |
| Unpublish | Published | Draft | `content.unpublish` |
| Archive | Active state | Archived | `content.archive` |
| Restore archive | Archived | Draft | `content.restore` |
| Trash | Any active state | Trashed | `content.delete` |
| Restore trash | Trashed | Draft | `content.restore` |

The editor displays only valid actions for the current state. An unlinked page uses `/{slug}`. When it is linked from the public menu, the menu hierarchy becomes its canonical URL—for example `/about-us/contact-details`. The administrator's **View page** action uses the same resolver and is shown only when the workflow state and publication window make the page public. Legacy `/pages/{slug}` requests redirect to the canonical URL.

Pages store a title, slug, workflow state, optional publication window, and schema-validated structured data. In the
current transitional editor, authors work with generated text, rich-text, number, date, choice, boolean, list,
nested-group, URL, and media fields; routine authoring does not require reading or writing JSON. The built-in
rich-text control stores a portable constrained format and renders only escaped headings, emphasis, lists, and safe
links. Extensions that store HTML must still apply an organization-approved sanitization policy. Templates decide
how named fields render.

The current fallback workflow uses **Content models** to create content types and workflows or publish a new version
of an existing definition before composing its Blueprint. Add and arrange graphical field rows, choose validation
and required-field controls, then select the workflow version. The workflow builder declares named states, the
initial state, public visibility, and capability-protected transitions. Kumwe generates the persisted JSON Schema
and workflow definition from those controls, validates every entry against the pinned schema, and shows only
transitions valid for the current state and editor. Advanced integrations may still submit the documented schema
format through REST or CLI. A definition update never changes the meaning of existing content; incompatible field
or state removal requires explicit breaking-change confirmation and still creates a new immutable version.

That separate pre-creation sequence is not the Studio target. The integrated journey will let an author start blank
or from a reusable type, compose layout and typed fields, enter values, and explicitly choose **save item**,
**save as new type**, or **save new type version** in the same resource-bound Studio session. Until that journey is
implemented and qualified, the generated forms above remain a labeled fallback rather than evidence of completed
Studio authoring.

## Media library

Open **Media** to upload JPEG, PNG, GIF, WebP, AVIF, or PDF files. Kumwe verifies the file's detected MIME type and configured request-size limit, stores it outside the public document root under the current site, and records upload and deletion audit events. Media URLs contain an immutable identifier and are delivered with a long-lived public cache policy.

The clean installation also exposes checksum-verified Kumwe symbol and wordmark SVGs as read-only media. SVG uploads remain disabled; bundled vectors contain no scripts, external references, or embedded raster data and are served with an isolated content-security policy.

Search and filter the library, copy a public URL, or choose a media item directly from a generated URL/media field in the content editor. Deleting an asset requires `content.delete`; it does not rewrite existing content, so confirm that an asset is unused before removal. Media directories are included in the standard backup and restore contract.

## Menus and navigation

Open **Navigation** to create a named menu, change its handle or title, and create nested items. Each item has an explicit target type: **Page** selects managed content by stable ID, **Page section** stores a safe fragment such as `#platform`, and **Custom URL** accepts a validated root-relative, HTTP(S), or mail link. Selecting a page suggests its label and URL segment. The live calculated path combines the item's segment with its parents.

Drag items to change their order, or use the graphical parent and position controls when JavaScript is unavailable. Kumwe rejects cycles, reserved system prefixes, unsafe targets, and paths beyond the portable database limit; moving a parent rebuilds descendant paths in the same transaction. The built-in public presentation renders the primary menu selected under **Settings** (falling back to the first available menu when that handle is unavailable) recursively. Deleting a menu deletes its contained items only after explicit confirmation.

Menu management requires `navigation.manage`. Template or module code reads navigation through the navigation application service; it must not query navigation tables directly.

## Generated business workspaces

Every published, actively installed definition with administrator exposure appears under **Business** only when
the current administrator may browse it. Generated lists provide bounded search/filter/sort and opaque cursor
continuation; detail pages provide authorized fields, relations/ordered lines, actions and approval requests,
history, report/export links, and operation status. Create/update forms are compiled from the exact field-use plan,
retain submitted values after validation, link the error summary to controls, and exclude server, computed,
read-only, encrypted, and policy-denied input.

Exact decimals, money, and quantities remain strings through display and submission. Secrets are never prefilled.
Conditional visibility/editability is re-evaluated in the application service against the full normalized record,
so hiding a control in the browser is not the enforcement. Relation choices and includes are cursor/batch bounded;
the UI never loads an entire target table or media library as options.

Archive and delete use explicit confirmation pages. Existing-record writes carry the displayed version and a
stable operation ID; a concurrent edit fails rather than overwriting. Bounded bulk work uses the same per-record
policy, version, transaction, revision, audit, and idempotency rules, and larger work exposes caller-bound operation
status. Native links/forms provide the essential lifecycle without JavaScript; focused Lit enhancement supplies
loading feedback, structured collection/ordered-line controls, and keyboard-friendly interaction. See
[Generated business surfaces](architecture/generated-business-surfaces.md).

## Users, groups, and permissions

Open **Users and access** to:

- create users with an initial password and status;
- update display name, email, and status;
- create groups (roles);
- assign or remove a user from a group;
- apply one global-capability change set to a group, or manage an individual scoped grant;
- issue a capability-scoped REST, CLI or MCP token for an existing user;
- inspect token metadata and revoke active credentials immediately.

Grants can be global or scoped to a component or content type. Prefer task-specific groups such as Editors, Reviewers, Publishers, Extension managers, and Operators instead of sharing an all-powerful account.

The group review screen presents global capabilities as one compact change set. One authenticator or recovery code
confirms that exact submitted set, including the role's current grant snapshot; the service then locks the role,
rejects concurrent edits, rechecks every delegation, and commits the whole set atomically. Scoped grants are
preserved by that editor and retain their own target-specific review flow. Verification is never a reusable global
permission bypass: its proof is bound to the actor, replacement session, authority context, and canonical payload,
and is consumed once.

Kumwe prevents an administrator from disabling their own account or removing their own administrator role through the same request. Keep at least two separately controlled owner accounts for production recovery.

Tokens are shown once and stored only as a digest. Copy a new token directly into its destination secret manager. Give it the smallest capability set and an expiry; never paste tokens into issue trackers, templates, or content fields.

When issuing `users.manage` for identity changes, use the intended delivery surface, set expiry within
15 minutes and complete the step-up challenge. This creates an [identity write delegation](machine-contract/README.md#identity-write-delegation).
It can authorize multiple changes within that window. Longer-lived management tokens can still read
authorized identity data. To renew write access, repeat human authorization.

## Credential rotation and recovery

Every credential in an installation can be retired, and retiring one retires everything issued under it. The
instrument is the account's security epoch: a single number that API tokens, portal sessions, administrator
sessions and outstanding step-up verifications all compare themselves against, so one advance ends all four on the
next request rather than at their own expiry.

**Change your own password.** Open **Users and access → Security events → Set up my verification → Rotate my
credentials**. You must type the password you are replacing and pass a verification for the change itself. Wrong
current passwords are counted against the same throttle that guards sign-in, so repeated guesses lock the attempt
budget rather than probing the credential. A replacement must be at least twelve characters and must differ from
the one it replaces. Changing it signs you out of every browser you are signed in on and retires your tokens,
portal sessions and outstanding verifications, so you are returned to sign-in and continue with the new password.

**Reissue your recovery codes.** From the same screen. Ten fresh codes replace the whole previous set, which stops
working immediately, so copy them into your offline secret store before leaving the page. Only a current
authenticator code authorizes a reissue — a recovery code cannot, because one leaked code must not be able to mint
ten replacements.

**Reset somebody else's password.** Open **Users and access → Users → Review access → Reset password**. This asks
for no current password, because the point is that the account holder cannot supply one; everything that replaces
that proof is accountability instead. It needs `users.manage` over that exact account, a verification of your own,
and a written reason, and it records an audit event naming you as the actor and them as the subject. That trail is
what makes an administrative reset something other than a silent account takeover, so treat it as an exceptional
act rather than a routine one: deliver the replacement through an approved private channel and have the person
change it themselves immediately. You cannot reset your own password this way; use the self-service change, which
proves the current one.

**Retire somebody's second factor.** **Users and access → Users → Review access → Retire second factors**, for a
lost authenticator whose recovery codes are spent. It retires every enrolled credential, destroys the unspent
recovery codes, records your reason beside the retired credential as well as in the audit trail, and advances the
account's security epoch. Retiring is also what unblocks re-enrollment, because enrollment refuses while an active
credential exists; the person then enrolls a replacement themselves from their own security panel.

**End somebody's sessions.** **Users and access → Users → Review access → End every session**, for a shared
workstation, a departed contractor's laptop or a reported stolen phone. It signs the account out everywhere
without changing its password, roles or status.

### When nobody can pass a verification at all

Each operation above is itself protected by a step-up verification, which is the correct design and has one honest
consequence: if every operator has between them lost every authenticator and spent every recovery code, no
in-application path remains — including the reset that would repair them. That is a genuine total lockout, and the
answer is the console, where reaching the host is the authorization:

```bash
bin/kumwe user:recover-credentials reset-password --email=… --password-file=… --reason=…
bin/kumwe user:recover-credentials revoke-step-up  --email=… --reason=…
bin/kumwe user:recover-credentials terminate-sessions --email=… --reason=…
```

Anyone who can run this already owns the host, the database and the application secret, and could rewrite the
credential tables by hand; what the command adds is that the repair takes the same locks, advances the same epoch,
ends the same sessions and writes the same audit events as the screen, so it is reconstructable afterwards. It runs
under a dedicated `system:credential-recovery` identity rather than the narrower bootstrap one, so reviewing
whether host authority was ever used to reach an account is a search for that one actor string in **Security
events**. Hold host access more narrowly than administrator access, and keep at least two separately controlled
owner accounts with separately stored recovery codes so the lockout stays hypothetical.

The dedicated, provenance-verified recovery identity can repair an account that already holds grants;
it does not need a human delegation ceiling to restore those existing credentials. This is confined to
credential repair and does not authorize system actors to grant roles or issue new authority. Human
recovery still requires step-up and the caller's delegation ceiling. See [ADR 0023](roadmap/decisions/0023-host-local-credential-recovery.md).

The retained console actions `bin/kumwe access reset-password`, `revoke-step-up` and `terminate-sessions` are
refused to every token: the screen performs these acts only behind a payload-bound step-up proof of the operator's
own second factor, and no bearer credential can carry one. REST and MCP publish no form of them. Use the screen,
and `user:recover-credentials` only in the lockout.

## Business security and second factor

The security administration screen manages organizations, workspaces, memberships and membership roles,
conditional record/field policies, separation-of-duty rules, approval requests, step-up status, and scoped token
diagnostics. Forms expose only typed, allowlisted choices. Policy conditions are assembled from field, attribute,
operator, and typed-value controls; there is no raw JSON, SQL, or expression editor.

Security changes require `business.security.manage`. Approval requests, votes, and lifecycle operations use the
separate `business.approval.request`, `business.approval.approve`, and `business.approval.manage` capabilities.
Step-up credential administration requires `business.step_up.manage`. The server blocks self-assignment,
self-revocation that changes the actor's effective membership authority, maker-approver collapse, stale form
versions, and changes outside the selected organization/workspace.

Enroll an authenticator from **Account security**, confirm it with a current TOTP code, and copy the ten recovery
codes into an offline secret store. High-impact forms request a new TOTP or unused recovery code and rotate the
administrator session and CSRF secret on success. A password-only session cannot approve or execute a protected
operation. See [Business security](business-security.md) for policy evaluation and proof binding.

## Capability catalog

| Area | Capabilities |
|---|---|
| Administrator | `administrator.access` |
| Content reads and edits | `content.read`, `content.create`, `content.update`, `content.delete` |
| Workflow | `content.submit`, `content.review`, `content.publish`, `content.unpublish`, `content.archive`, `content.restore` |
| Site structure | `navigation.manage` |
| Identity | `users.manage` |
| Business records | `business.record.create`, `business.record.read`, `business.record.update`, `business.record.archive`, `business.record.delete`, `business.record.restore`, `business.record.transition`, `business.record.export`, `business.record.report` |
| Business control | `business.approval.request`, `business.approval.approve`, `business.approval.manage`, `business.security.manage`, `business.step_up.manage` |
| Ordinary portal | `portal.access` |
| Configuration | `settings.manage` |
| Extension lifecycle | `extensions.manage` |
| Jobs and schedules | `automation.manage` |

Capabilities are independent. For example, a reviewer may read and return content without publishing it, while a publisher may publish but not manage users or extensions.

## Site settings

Users with `settings.manage` can change the site name, global logo, footer, homepage, primary menu, reusable color schemes, active scheme, button treatment and shape, header treatment, default locale, timezone, and search-indexing policy under **Settings**. The logo picker uses managed Media assets, and the scheme builder exposes graphical color controls rather than JSON or CSS. The homepage must identify a published, non-trashed page inside its publication window; until it is available, the public site renders a setup-safe placeholder. Disabling indexing changes the dynamic `/robots.txt` response and adds a no-index header to public pages; it does not make published content private.

The built-in corporate presentation is a normal database-backed configuration, not a separate hard-coded welcome page. REST, CLI, MCP, and the administrator all update the same validated setting record. Site-template activation remains under **Extensions**, uses the same site context and authorization policy across every management adapter, and does not overwrite content or presentation data.

Database credentials, Redis credentials, trusted proxies, application secrets, release identity, and container images remain deployment configuration. They are intentionally not editable in the browser. See [Configuration](configuration.md).

## Extensions and templates

Open **Extensions** to upload an extension ZIP, inspect installed versions, activate or disable an extension, or uninstall it. Production accepts packages signed by an enabled trusted key. Development may allow unsigned local packages with `EXTENSIONS_ALLOW_UNSIGNED_LOCAL=true`.

Each installed release exposes a read-only **Declared contributions** diagnostic. It lists the manifest schema, package-owned capabilities, administrator workspaces/navigation, guarded routes, and templates/views, marking every declaration active or inactive. These records help operators review a package and diagnose lifecycle state; they do not edit provider-owned code. A capability declaration does not grant access. Assign it to the intended role under **Users and access** before its navigation or route becomes available.

Installation stages files outside the public root, applies checksum-bound declared migrations, records the disabled release, and publishes an immutable runtime generation. Activation is a separate operation. Site theme selection is owned by the selected site; the administrator theme is installation-wide. Replacing one assignment disables the previous theme only when no other site or surface still uses it. Administrator-theme activation, disablement, and uninstall require current-password step-up authentication. Active themes must be disabled for every assigned site or surface before upgrade. Replicas reconcile the authoritative database publication at startup and remain unready until the locally loaded generation is trusted and current. Restart long-running workers after any activation or removal.

See [Extension development](extensions.md) and [Template development](templates.md).

## Automation

Users with `automation.manage` can create, enable, disable, or delete recurring schedules and inspect recent jobs. Dead jobs may be retried after correcting the cause; pending jobs may be cancelled. Job types and their graphical fields come from the registered handler catalog; submitted values are converted to the validated internal payload without JSON authoring.

The browser manages durable records only. Use the deployment platform to start, stop, or scale workers and schedulers. See [Workers and scheduler](automation.md).

## Operational tasks

The administrator manages site state; host-level operations remain deliberately outside the browser. Operators use the CLI or deployment platform for migrations, worker process lifecycle, backup and restore, secret rotation, image replacement, and first-owner creation. This keeps server authority out of ordinary browser sessions.

Use [Workers and scheduler](automation.md) for durable automation and [Operations](operations/README.md) for production procedures.
