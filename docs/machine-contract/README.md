# Machine-contract boundaries

Kumwe has one core and several adapters. Their contracts are related, but they are not interchangeable SDKs.
All delivery adapters call the same application services, so a capability, authorization decision, refusal,
transaction, audit event, and idempotency rule stay authoritative in core rather than being reimplemented per
transport.

## Contract map

| Contract | Audience and purpose | Authority | Version 2 position |
|---|---|---|---|
| **Extension SDK** | Trusted PHP extensions installed into the Kumwe runtime. It lets an extension declare and register capabilities that extend core. | Manifest schemas 1–7, contribution SPI revisions 1–5, classified PHP public types, compatibility fixtures, lifecycle rules, and the `kumwe/extension-sdk` package's conformance toolchain. | Gate A contract. Existing generations remain byte- and signature-compatible; incompatible change requires a new additive generation and a migration path. |
| **Client integration SDK** | External applications, including future Flutter clients, that communicate across a process boundary. It helps a client consume supported wire contracts; it does not load extension PHP or resolve core services. | Authoritative server contracts live here. The Dart proposal and client-side conformance work live in `kumwe/dart-sdk`. | Version 3 lane N. It is not the extension SDK, a Gate A deliverable, or Gate A evidence. ADR 0009 governs adoption. |
| **REST API** | HTTP integrations and external application clients. | Retained OpenAPI generation and the closed problem-details registry, produced from the live route/application declarations in this repository. | Public Version 2 wire contract. Existing operation, schema, problem type, and semantic digest bytes are protected by executable compatibility checks. |
| **CLI** | Operators, installers, automation processes, workers, and schedulers invoking the installed release. | The retained CLI generation closes command/action names, input grammar, secret transport, portable exits, output metadata, exit meanings, and action risk. The dispatcher enforces input and declared exits; the exact retained artifact and live registration parity protect the complete metadata surface. | Public Version 2 operational contract. It is an adapter over application services, not the extension bridge or the Dart SDK. |
| **MCP** | Approved AI clients and local tools using stdio or Streamable HTTP. | The retained MCP generation describing tools, resources, prompts, schemas, risk, mutation requirements, and stable error envelopes, checked against the live server. | Public Version 2 machine contract. It never bypasses application authorization, mutation, idempotency, or refusal rules. |

The extension SDK may expose a typed application-service allowlist *inside* the trusted runtime. REST, CLI, and
MCP cross a delivery boundary and expose serialized operations instead. The future Dart SDK consumes those
external contracts; it never becomes an in-process extension API. A generated REST, CLI, or MCP surface can be
declared by an extension, but that does not merge the transport contract with the extension SPI: the signed
extension declaration is admitted first, and the core adapter publishes the resulting operation under its own
machine-contract rules.

## Compatibility rule

Each retained generation is immutable. A change may add a new generation while preserving every supported
earlier generation, or it may make a compatible addition where that generation explicitly permits additions.
Removing a public member, narrowing accepted input, widening authority, changing an existing serialized meaning,
renaming a stable error, or changing a recorded digest is incompatible and requires an explicit successor plus a
migration path. Generators are deterministic and verification compares retained artifacts with the live runtime;
documentation alone cannot declare compatibility.

A REST successor must use new retained core, OpenAPI artifact, problem-registry, and compatibility-fixture
paths. A route-exclusion path may be shared only while its SHA-256 remains identical. Run
`composer openapi:accept-generation` only after compatibility review; the ledger refuses replacement bytes,
out-of-order versions, reused generation-owned paths, and a shared exclusion path whose meaning changed.

CLI actions carry one of four effect classes: `read`, `local-write`, `mutate`, or `high-impact`. They describe
the maximum direct effect of the action: observation; a local artifact/runtime-file change; a bounded ordinary
application mutation; or a credential, authorization, trust, installation/schema, recovery, broad execution, or
destructive operation. Risk is retained orchestration metadata, not an authorization substitute. The dispatcher
enforces the frozen input grammar and refuses an implementation exit absent from the generation; output format,
exit meaning, and risk remain compatibility-pinned metadata reviewed with the exact artifact.
`php tools/verify-cli-machine-contract.php --write` can establish a missing documentation mirror or confirm
byte-identical content across the three generations. The dispatcher uses generation 3, which adds protected
inputs for schema password checks and audit checkpoints, and the standalone `studio-website` command. Preserve each retained generation when introducing a successor.

For MCP, `php tools/generate-mcp-machine-contract.php --write` only establishes a missing generation artifact or
confirms that an existing artifact already has identical bytes. It refuses to overwrite a retained generation.
Change `McpMachineContract::GENERATION`, introduce the corresponding successor artifact and migration guidance,
and continue serving every supported earlier generation when an incompatible MCP change is intentional.
The generated `tool_error.registry` is the finite vocabulary the runtime mapper uses: every retained code, safe
message, retry decision and feasible exception/stable-code classification is included in both its own digest and
the generation's primary `contract_sha256`.

## Studio authoring for machine callers

Studio's contextual Content authoring was browser-only: the administrator mount opened an opaque authoring context
and a host session, and the Studio shell dispatched the seven authoring operations at
`POST /administrator/studio/ports/authoring/{operation}`. Machine callers now reach the same host through REST,
CLI and MCP without a second implementation of any rule.

**Authority binding.** A machine caller never asserts an actor, grant, site, target or generation. `open`
(`POST /api/v1/studio/authoring/sessions`, `studio-authoring open`, `kumwe_studio_authoring_open`) resolves the
create or edit target through the authorized Content services exactly as the editor page does, then opens the
opaque authoring context and a hybrid Content-authoring host session. Both bind to the verified credential's actor,
site, organization, workspace and surface, and — where the browser binds to its rotated session — to a one-way
digest of the exact credential (`StudioSessionSurfaceBinding`). Only the REST, CLI and MCP surfaces may hold such a
binding, and they may open only Content-authoring and Blueprint-composition sessions; a binding opened on one surface
or credential is refused on every other. The session generation is recomputed from live grants, epoch, membership and policy on every call,
and the caller must echo the generation `open` returned, so a stale generation meets the same
`studio.host/stale-session-generation` fence the browser meets.

**Operations.** `resolve-target`, `list-types`, `start`, `plan-save`, `save-item`, `save-as-new-type` and
`save-new-type-version` are all exposed; none is withheld from machines. `StudioMachineAuthoringGateway` builds the
canonical Producer envelope server-side and dispatches it through the same request-scoped `StudioProducerHostFactory`
and Producer `Dispatcher` the browser route uses, so authorization, the pinned Studio schemas, the transaction,
the audit event and every refusal are the browser's. The argument and result documents are the pinned Studio
documents unchanged. `start` and the three saves are mutations: the REST `Idempotency-Key`, the CLI
`--operation-id` and the MCP `operationId` become the Studio host's own replay key, so a retry replays the stored
result, a reused key with changed intent is refused, and no second ledger decides replay.

**Refusals.** Every refusal is Producer's canonical `host-error` category plus diagnostics and safe revision. REST
publishes them as twelve registered `urn:kumwe:problem:studio-authoring-*` types carrying `studio_category`,
`studio_diagnostics` and `studio_revision`; the CLI prints them in its JSON failure envelope with a portable exit;
MCP maps each category to a closed `studio_authoring.*` code (its envelope carries no diagnostics by design).

**Human-approval gates.** The browser authoring journey has no step-up or maker-checker step. The one confirmation it
has — accepting every consequence a save plan discloses before a `save-as-new-type` or `save-new-type-version` is
committed — is enforced by the application service for every caller: the save request must carry the plan's exact
identity and accept each disclosed consequence code. Machine surfaces gain no path to any step-up-gated operation.

## Blueprint composition for machine callers

The administrator composition screen reads or provisions a Content type version's Blueprint composition, opens a
Blueprint host session for its artifact, and edits it through Producer's `artifact` port. Machine callers do the
same through `StudioContentCompositionService` and `StudioMachineCompositionGateway`:

- **Read and provision.** `GET` and `POST /api/v1/content-types/{id}/versions/{version}/composition`,
  `studio-composition get|provision` and `kumwe_studio_composition_get|provision` answer one machine document: the
  authorized model, the host binding and the exact Blueprint head with its canonical document and locked
  dependencies. The screen's `content.read` and `studio.mode.blueprint` are required, and provisioning records
  `studio.composition.provision`.
- **Edit.** `POST /api/v1/studio/composition/sessions`, `studio-blueprint open` and `kumwe_studio_blueprint_open`
  open a Blueprint (or read-only) session bound to the credential. `load`, `dependencies`, `save`, `publish` and
  `unpublish` then dispatch the artifact operation through the browser's own request-scoped Producer host. Each
  mutation carries the expected revision it replaces and a replay key (the REST `Idempotency-Key`, the CLI
  `--operation-id`, the MCP `operationId`), so the Blueprint lock and draft-continuity checks, the stale-revision
  conflict, keyed replay and the separate `content.publish` and `content.unpublish` decisions are the browser's.
  Refusals use the Studio authoring problem types, exits and codes.

## Studio Website design

The Website panel stores a single design for the configured public site. Its styles, menu, modules and shared
blocks take effect together. A site's content editors can load the public styling and open only entries they
can read and update. Publishing a design requires `settings.manage` on that public site.

REST 1.2.0, CLI 3 and MCP 3 add the following operations. Existing settings and authoring calls keep their
original inputs and results. Clients that only update ordinary settings need no migration.

| Action | REST | CLI | MCP |
|---|---|---|---|
| Read | `GET /api/v1/settings/website` | `studio-website get` | `kumwe_website_get` |
| Publish | `PUT /api/v1/settings/website` | `studio-website update` | `kumwe_website_update` |

All three machine adapters require `settings.manage`. Start with a read and keep its integer `revision`.
Parse `styleJson` as the Studio `siteStyle` object, edit it, then serialize the whole design back into
`styleJson`. The string preserves the distinction between empty objects and empty arrays. The design is
limited to 512 KiB in UTF-8. The first save uses revision zero. A successful response carries the new
revision and canonical design. A stale write cannot overwrite another editor's work. Reload the latest
profile and reapply the intended change before retrying.

**Machine inventory.** The runtime uses the current contracts below. Compatibility checks use the retained artifacts.

| Contract | Current generation | Retained predecessors | Verify with |
|---|---|---|---|
| CLI | `cli-v3` with 56 commands in `src/Delivery/Console/Contract/cli-v3.json`, mirrored in `docs/machine-contract/cli-v3.json` | `cli-v1` with 44 commands and `cli-v2` with 54 | `composer cli:contract` |
| MCP | `mcp-v3` with 127 tools in `docs/machine-contract/mcp-v3.json` | `mcp-v1` with 75 tools and `mcp-v2` with 125 | `composer mcp:contract` |
| REST | `1.3.0` with 145 operations in `api/openapi/generations/1.3.0/` | `1.0.0` in `api/openapi/kumwe-v1.json` and `1.1.0`–`1.2.0` in `api/openapi/generations/` | `composer openapi:check` |

Keep generation-owned artifacts and ledger rows intact. Follow the [compatibility rule](#compatibility-rule)
when adding a successor and document the migration path.
`StudioAuthoringMachineParityTest` enumerates the browser's authoring operations and fails when one lacks a REST
route, CLI action or MCP tool.

## Browser-to-machine parity inventory

`docs/machine-contract/browser-machine-parity.json` (schema `browser-machine-parity.schema.json`) records every
administrator and portal browser route, the application operations it performs, and how an agent performs the same
work. Each operation is classified:

- **`equivalent`** names the application service method the browser handler calls and the REST operation ids, CLI
  command actions and MCP tools that call the same method with the same authorization, revisions, idempotency,
  audit and refusals. A surface that deliberately withholds the operation carries a reason from the closed
  `surface_exemption_reasons` vocabulary: `mcp-credential-boundary` (MCP never accepts or returns a secret),
  `mcp-authority-boundary` (MCP never widens authority), `mcp-password-reproof` (MCP cannot re-prove a password)
  and `mcp-human-step-up`.
- **`browser-only`** carries a reason from the closed `browser_only_reasons` vocabulary: the browser's own sign-in,
  second factor and session context; `human-decision` (a maker-checker decision a machine may request or cancel but
  never make); `human-step-up` (requires an interactive human step-up proof, which no machine credential can carry);
  presentation preferences, navigation and HTML-only steps over data machines read through the named
  `machine_readable_via` operations; and the Studio shell, preview and direct-upload transfer legs.
- **`gap`** is always a violation.

Every operation of the Studio host dispatch route (`administrator.studio.host`) is classified individually. The
current record has 110 browser routes and 224 operations, with 147 equivalent, 77 browser-only and none recorded as a
gap. Password reset, second-factor revocation and session termination of another account are `human-step-up`: no
machine surface publishes them, and `AccessControlService` refuses them to any human context without a consumed
step-up proof.

The twelve access-control changes carry `assurance_policy` set to `identity-write-delegation-v1`.
The browser consumes a single-use proof bound to the requested change. Machine callers use a short
[identity write delegation](#identity-write-delegation) that can cover multiple authorized changes.
`BrowserMachineParityGateTest` pins the twelve operations and rejects any unresolved `assurance_gap`.
Schema purge planning and high-impact approval require the current password in the shared service.
CLI generation 3 accepts it through a protected password file and MCP withholds these operations.

`composer machine:parity` (`tools/verify-browser-machine-parity.php`, part of `composer qa` and the CI quality job)
fails on an unrecorded browser route, a stale entry, a gap, a REST operation, CLI action, MCP tool or service method
the live contracts do not declare, or a missing reason. `--summary` prints the counts. `BrowserMachineParityGateTest`
also proves that the literal route table the gate reads is the booted router's, that each refusal fires, and that
the gate is wired into the quality lane. A new browser route therefore lands with its entry: its REST, CLI and MCP
equivalents, or a reasoned exemption.

## Identity write delegation

The policy identifier `identity-write-delegation-v1` versions the authorization decision shared by REST 1.1.0,
CLI generation 3 and MCP generation 2. It keeps `users.manage` as the required capability and uses the
existing opaque token, expiry input and authorization refusals. Clients must treat the full token as opaque.

When [testing an upgrade](../operations/upgrade.md#upgrade-policy) from RC1 or RC2, replace ordinary
tokens used for user, role, grant or token changes.
An existing token retains its authorized reads and unrelated capabilities. A client with `users.manage`
and an ordinary credential receives an authorization refusal on identity writes.

1. Have an operator issue a fresh `users.manage` token for the correct site and surface through the access
   screen with step-up, or [the CLI with a protected password file](../cli.md#users-groups-and-grants).
   Request only the additional capabilities the job must delegate.
2. Set expiry within 15 minutes of issuance. The issuer marks the credential at creation and the stored
   digest covers the complete opaque token. A longer-lived or legacy token cannot gain write authority
   by waiting until its final minutes.
3. Run the job before expiry. Scope, live grants, epoch and membership checks still apply. Keep the credential
   out of logs. For a longer job, complete identity changes first and use separate ordinary credentials
   for subsequent work.
4. Repeat human authorization for a new delegation. A bearer may issue or rotate ordinary credentials
   within its delegation ceiling, but cannot create another short `users.manage` credential, even by rotation.

A delegation cannot reset another account's password, revoke its second factors or end its sessions.
These operations still require interactive step-up or the host's credential recovery procedure.

## Production `app` and `web`

`compose.production.yaml` separates two runtime responsibilities built from this repository and its one source
tree:

| Service | Image stage | Responsibility | Code location |
|---|---|---|---|
| `app` | `runtime` in `docker/php/Dockerfile` | PHP-FPM, domain and application services, persistence, extension runtime, and every dynamic delivery handler. | `src/`, `config/`, `templates/`, `resources/`, and the installed dependencies in this repository. |
| `web` | `web` in `docker/php/Dockerfile` | Nginx public edge: serves the built public assets and forwards dynamic requests to `app` over FastCGI. | `public/` plus `docker/nginx/default.conf`, copied from the same build. |

The two services share a codebase. The `worker`, `exports`, `scheduler`, optional `integration`, and
`migrate` reuse the `app` runtime image with different commands. The split keeps the public edge small while PHP,
database credentials, private storage, and trusted extension execution remain on the backend network.

## References

- [Extension development](../extensions.md) and [business integrations and extension SDK](../business-integrations.md)
- [Delivery surfaces](../architecture/delivery.md), [REST](../rest-api.md), [CLI](../cli.md), and [MCP](../mcp.md)
- [ADR 0009: native client platform and authentication link](../roadmap/decisions/0009-native-client-platform-and-the-authentication-link.md)
- [`compose.production.yaml`](../../compose.production.yaml) and [`docker/php/Dockerfile`](../../docker/php/Dockerfile)
