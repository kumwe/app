# Extension contract authority

The public extension contract belongs to [`kumwe/extension-sdk`](https://github.com/kumwe/extension-sdk),
not to the App. The installed dependency is the sole authority for manifest generations, author-facing
SPI classifications, signed compatibility fixtures, scaffold templates, package inspection, and build
and signing tools.

An installed App reads those artifacts directly from:

- `vendor/kumwe/extension-sdk/resources/contract/`
- `vendor/kumwe/extension-sdk/resources/fixtures/`
- `vendor/kumwe/extension-sdk/resources/extension-scaffold/`

`composer extension:contract` verifies every installed SDK resource against the package-owned
`resources/PIN.json`. App releases then pin one immutable SDK release through Composer. The App does not
copy class-shape fixtures, translate historical `Kumwe\\App` names, maintain aliases, or accept a legacy
contract ledger.

Host admission policy, authorization, persistence, trust enforcement, lifecycle coordination, and the
interpretation of structurally validated manifest declarations remain App responsibilities. Extensions
implement and call only the canonical `Kumwe\\Extension` contracts.

## Pre-stable reset

The SDK extraction changed contract ownership before the first 2.0 alpha. Earlier development
fixtures describe App-owned types and cannot verify the SDK contracts. Installations from before
the extraction require a [fresh installation](../operations/upgrade.md#pre-stable-20-development-reset).
The [App upgrade guarantee](../operations/upgrade.md#upgrade-policy) starts with stable `2.0.0`.
The SDK retains its own versioned extension contracts.
