# Changelog

## Unreleased

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.9.0] - 2026-12-27

- **Added**
  - (placeholder)

- **Changed**
  - Breaking input change for the next pre-1.0 minor release (#75).
    `createStandardScreenshotPlan` now throws `RangeError` before creating a
    plan unless each supplied dimension is a positive safe integer. Convert
    measurements to whole pixels or omit dimensions for the 1600 × 1000 defaults.

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.8.6] - 2026-12-13

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-12-13). Refresh published Plasius package baselines after upstream releases.

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.8.5] - 2026-12-06

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-12-06). Refresh published Plasius package baselines after upstream releases.

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-11-29). Refresh published Plasius package baselines after upstream releases.

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.8.4] - 2026-11-22

- Refresh supported npm dependency and security tooling baselines; preserve runtime API contracts (weekly maintenance, 2026-11-22).

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.8.3] - 2026-10-26

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - Contain hostile caller exceptions in model manifest, conversion diagnostics and texture qualification; reconstruct fixed errors while preserving privately recorded validation categories.

- **Security**
  - (placeholder)

## [0.8.2] - 2026-10-25

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-10-25). Refresh published Plasius package baselines after upstream releases.

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.8.1] - 2026-10-24

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - Model promotion now rejects conversion diagnostics evaluated under a
    different canonical source-format policy, including empty success reports.
  - (placeholder)

- **Security**
  - (placeholder)

## [0.8.0] - 2026-10-24

- **Added**
  - Opt-in model promotion composition binds complete source/output resource
    bytes, conversion diagnostics and existing approval gates, with exact prior
    package rollback and immutable source/derived lineage.
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.7.0] - 2026-10-24

- **Added**
  - Opt-in reloadable canonical texture/material resource qualification, exact
    storage role/MIME mapping and separate GPU upload/atlas source bindings.
    Preserves authored metadata and original resource identity through JSON reload.
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.6.0] - 2026-10-24

- **Added**
  - Opt-in public-safe canonical conversion diagnostics with fixed codes/text,
    resource/source identity, explicit loss/fallback evidence and legacy converter
    projections. Reuses lazy model-core evaluation; independent approval and
    promotion gates remain required.
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.5.0] - 2026-10-24

- **Added**
  - Opt-in canonical model resource manifest qualification with deterministic
    file order, complete inventory/entrypoint checks, exact byte/hash/MIME
    binding, bounded snapshots and cancellation/deadline handling. Existing
    manifest factories remain compatible.
  - (placeholder)

- **Changed**
  - Add exact published `@plasius/gpu-model-core@0.7.0` for canonical public
    inventory types; no runtime model parser import or other dependency update.
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - Update development-only fast-uri from 3.1.8 to fixed 3.1.9 after the full
    qualification audit reported URI-normalization advisories; retain major 3.
  - (placeholder)

## [0.4.6] - 2026-10-23

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - Route npm support links and README guidance to the enabled package issue
    tracker, with a Feature-linked model resource contract task map.
  - (placeholder)

- **Security**
  - (placeholder)

## [0.4.5] - 2026-10-18

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-10-18). Refresh published Plasius package baselines after upstream releases.

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.4.4] - 2026-10-11

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-10-11). Refresh published Plasius package baselines after upstream releases.

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.4.3] - 2026-10-04

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-10-04). Refresh published Plasius package baselines after upstream releases.

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.4.2] - 2026-09-28

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-09-28). Refresh published Plasius package baselines after upstream releases.

- **Added**
  - (placeholder)

- **Changed**
  - Refreshed compatible @plasius/* lockfile resolutions to the latest published releases.
 - (placeholder)

- **Fixed**
  - Preserved hosted pull-request isolation and the quarantined main runner
    group while disabling self-hosted package-cache finalization and bounding
    validation runtime.
  - (placeholder)

- **Security**
  - Added a `fast-uri` `^3.1.6` override to clear the four high-severity
    host-confusion and SSRF advisories reported for versions below 3.1.6.
  - (placeholder)

## [0.4.1] - 2026-08-31

- **Added**
  - (placeholder)

- **Changed**
  - Routed reviewed CI through the organisation's quarantined public runner group while retaining explicit platform labels.
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.4.0] - 2026-08-24

- **Added**
  - Added the additive PVOX v2 model-resolution contract family for Task #25:
    source-ingestion and texture-free runtime request profiles, authenticated
    PVOX manifests, voxel technical/capability/physical/fidelity evidence,
    compound-addressed edit journals, native-render confirmation binding,
    diagnostic/confirmable candidate results, pointer-last promotion receipts,
    durable lifecycle states, and strict self-contained JSON Schema descriptors.
  - Added executable, little-endian PVOX hash-preimage encoders with an exact
    normalized root-header layout and real SHA-256 golden vectors.
  - (placeholder)

- **Changed**
  - Preserved v1 GLB model-resolution APIs and immutable `ModelAssetRef` values
    while providing deterministic v2-to-v1 state projections for compatibility
    wrappers.
  - Fixed PVOX 1.0 to a major/minor version, whole uncompressed 64-KiB pages,
    scoped metadata/LOD/render/collision page kinds, bounded codec/layout
    constants, and feasible brick/logical-voxel/encoded-sample ceilings.
  - Bound npm publication to the exact prepared `main` commit after successful
    push-triggered CI.
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - Added fail-closed validation for authenticated PVOX resource namespaces,
    fixed format/page/limit invariants, binary/processing/assembly closure
    separation, exact hash-domain bindings, localized physical and governed
    fidelity admission, non-overridable hard gates, and confirmation tokens
    bound to the complete candidate evidence subject.
  - Bound confirmation and pointer-last publication to the complete semantic,
    provenance, rights, binary/processing/assembly/evaluation, capability,
    native-render, and confirmation-binding evidence closures.
  - Required typed physical-inventory/render/evaluation/assembly attestations,
    canonical physical evidence order, base-root-bound edit genesis, complete
    current-state CAS for later edits, and non-empty edit transitions.
  - Made render brick/sample budgets artifact-wide across all retained LODs,
    required an exact closed section registry and non-empty destruction bond
    graph, and bound confirmation chronology to durable snapshot timestamps.
  - Rejected unknown fixed-preimage fields, malformed fixed tuples, byte-view
    type confusion, shared mutable byte storage, and inputs beyond governed
    assembly/hash-work limits; aligned strict JSON Schema lifecycle branches
    with the authoritative runtime factories.
  - Pinned audited transitive `brace-expansion`, `nanoid`, and `postcss`
    versions so the complete development and production dependency trees are
    free of known npm advisories at the configured severity gate.
  - Added fail-closed source and npm-package admission for the administrative contributor registry and pinned the CI/CD runtime to Node.js 24.18.0 LTS.
  - Added zero-dependency, path-only Git-index, working-tree, and final npm-pack
    gates that prevent CSV files, contributor registries, signed CLA artifacts,
    and privacy-marked registries from entering source or release artifacts.
  - Replaced the broad `legal/` package entry with the three exact public CLA
    Markdown documents and an extension-constrained final package allowlist.
  - Removed the legacy npm write-token path and added a fail-closed npm
    11.5.1-or-newer OIDC runtime check.
  - Enabled same-repository pull-request CI while preventing external forks and
    `pull_request_target` from executing repository code on self-hosted runners.
  - Isolated repository release-admission scripts from the write-capable
    release-preparation job, disabled Git hooks in that privileged workspace,
    made the final-package privacy gate unconditional, and added fail-closed
    recovery for partially completed npm/GitHub releases.
  - (placeholder)

## [0.3.1] - 2026-07-13

- **Added**
  - Added the canonical `assertImmutableAssetVersion` validator for immutable
    catalog identities while retaining the legacy `assertAssetVersion` helper
    for intentionally mutable workflow labels.

- **Changed**
  - Applied exact-version validation to model, GPU-interface, shader,
    style-profile, validation-evidence, post-storage reference, immutable
    rollback, and model-resolution `ModelAssetRef` contracts.
  - Aligned the GPU contract dependency to `@plasius/gpu-shader` 0.1.1 so
    validation uses the canonical stable-WebGPU matrix policy artifact.

- **Fixed**
  - Fixed immutable shader, profile, interface, evidence, model, and rollback
    references accepting moving catalog labels such as `latest`.

- **Security**
  - Rejected case-insensitive mutable aliases, ranges, wildcards, and
    URL-shaped values at immutable GPU asset boundaries with a stable bounded
    error that never includes untrusted input.

## [0.3.0] - 2026-07-13

- **Added**
  - Added typed model, reflected GPU-interface, WGSL shader, rendering-style
    profile, and shader-validation-evidence asset manifests and immutable
    factories for Story #1027 and Task #15.
  - Added GPU model ABI, provided-semantics, optional exact default-style,
    shader module, stable-WebGPU matrix evidence, and attestation contracts by
    reusing `@plasius/gpu-shader` as the canonical domain source.
  - Added complete-file byte validation, typed GPU promotion, one-to-one WGSL
    module-path binding, and post-storage exact interface/shader/profile refs.

- **Changed**
  - Kept legacy manifests source-compatible while making generic manifest and
    promotion factories preserve specialized caller fields and manifest types.
  - Added canonical GPU asset kinds, file roles, and WGSL/JSON content types.

- **Fixed**
  - (placeholder)

- **Security**
  - Added fail-closed typed-envelope validation for undeclared fields, lifecycle
    identity/version drift, ABI hash drift, WGSL digest/size/content-type drift,
    unsupported matrix policies, credential-bearing artifact URIs, and missing
    evidence attestations.
  - Rejected absolute, scheme-bearing, traversing, duplicate, and non-POSIX Blob
    paths; typed assets cannot bypass byte verification through legacy promotion.

## [0.2.0] - 2026-07-13

- **Added**
  - Added versioned model request, assessment, candidate, rights/provenance,
    processing manifest, resolution, immutable asset reference, and
    forward-compatible generator-port/result contracts with a disabled Phase 1
    implementation for Story #1484 and Task #1485.
  - Added deterministic render, collision/fidelity policy, independent hard-gate,
    confirmation, staged-child closure, and atomic promotion receipt evidence.

- **Changed**
  - Refreshed compatible test, lint, build, and type-definition dependencies as
    part of the Epic dependency review; TypeScript 7 remains deferred as a
    separate major compatibility upgrade.

- **Fixed**
  - (placeholder)

- **Security**
  - Bound assurance, rights, conversion, render, validation, confirmation, and
    promotion evidence to the exact request, source package, resolution,
    candidate, processing manifest, and staged closure.
  - Added fail-closed public request ceilings, deterministic hard-constraint
    evaluation for pre-candidate profiles and at candidate/resolution boundaries,
    resolution-bound confirmation chronology, canonical MCP resource namespaces,
    and query-free public-page references.

## [0.1.5] - 2026-06-28

- **Added**
  - (placeholder)

- **Changed**
  - Refreshed `@typescript-eslint/eslint-plugin` to `8.62.0` to align the linting baseline with the current latest-stable template packages.

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.1.4] - 2026-06-22

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.1.3] - 2026-06-21

- Scaffolded @plasius/asset-contracts for the unified AI asset pipeline.
- Added canonical asset job and promotion record contracts to complete the initial public asset lifecycle surface.
- Pointed package support metadata at the active `plasius-ltd-site` issue tracker.
- Corrected repo-local guidance so the scaffold documentation identifies the asset-contracts package accurately.


[0.1.3]: https://github.com/Plasius-LTD/asset-contracts/releases/tag/v0.1.3
[0.1.4]: https://github.com/Plasius-LTD/asset-contracts/releases/tag/v0.1.4
[0.1.5]: https://github.com/Plasius-LTD/asset-contracts/releases/tag/v0.1.5
[0.2.0]: https://github.com/Plasius-LTD/asset-contracts/releases/tag/v0.2.0
[0.3.0]: https://github.com/Plasius-LTD/asset-contracts/releases/tag/v0.3.0
[0.3.1]: https://github.com/Plasius-LTD/asset-contracts/releases/tag/v0.3.1
[0.4.0]: https://github.com/Plasius-LTD/asset-contracts/releases/tag/v0.4.0
[0.4.1]: https://github.com/Plasius-LTD/asset-contracts/releases/tag/v0.4.1
[0.4.2]: https://github.com/Plasius-LTD/asset-contracts/releases/tag/v0.4.2
[0.4.3]: https://github.com/Plasius-LTD/asset-contracts/releases/tag/v0.4.3
[0.4.4]: https://github.com/Plasius-LTD/asset-contracts/releases/tag/v0.4.4
[0.4.5]: https://github.com/Plasius-LTD/asset-contracts/releases/tag/v0.4.5
[0.4.6]: https://github.com/Plasius-LTD/asset-contracts/releases/tag/v0.4.6
[0.5.0]: https://github.com/Plasius-LTD/asset-contracts/releases/tag/v0.5.0
[0.6.0]: https://github.com/Plasius-LTD/asset-contracts/releases/tag/v0.6.0
[0.7.0]: https://github.com/Plasius-LTD/asset-contracts/releases/tag/v0.7.0
[0.8.0]: https://github.com/Plasius-LTD/asset-contracts/releases/tag/v0.8.0
[0.8.1]: https://github.com/Plasius-LTD/asset-contracts/releases/tag/v0.8.1
[0.8.2]: https://github.com/Plasius-LTD/asset-contracts/releases/tag/v0.8.2
[0.8.3]: https://github.com/Plasius-LTD/asset-contracts/releases/tag/v0.8.3
[0.8.4]: https://github.com/Plasius-LTD/asset-contracts/releases/tag/v0.8.4
[0.8.5]: https://github.com/Plasius-LTD/asset-contracts/releases/tag/v0.8.5
[0.8.6]: https://github.com/Plasius-LTD/asset-contracts/releases/tag/v0.8.6
[0.9.0]: https://github.com/Plasius-LTD/asset-contracts/releases/tag/v0.9.0
