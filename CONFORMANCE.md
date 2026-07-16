# Mutua conformance

Conformance is **verifiable**, not rhetorical.

## Levels

| Claim | Requirements |
|-------|----------------|
| **Mutua-compatible** | Uses published pack/registry schemas; declares Standard version; does not misuse trademarks |
| **S0–S1** | Grade from official registry generation; honest UI wording; no “ready to file” claim |
| **S2** | Structured maintainer review recorded; pack hash matches registry; professional validation still recommended |
| **S3** | Local review attestation per process; still not individual legal advice |
| **SX** | Deprecated / unmaintained; hidden from Studio by default |

## Verifiable fields

- Standard version (`spec_compat` / pack `specVersion`)
- Schema version
- Pack content hash
- Grade
- `last_verified`
- Source commit of leaf
- Human attestation records for S2/S3 (when present)

Grades may be **lowered** by automation when sources go stale; **promotion** to S2/S3 requires a human and attestation.

A fork may be Mutua-compatible without being the official Mutua instance.
