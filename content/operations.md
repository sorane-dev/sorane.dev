---
type: article
title: Sorane Security Operations & Assurance Runbooks
description: Operational runbooks (SORANE-OPS) subordinate to SORANE-SEC-GL covering 42-minute incident response, PQC/trust-anchor drills, SLSA L3 release signing, access recertification, restore drills, and Crypto-Shredding (DLV-14..23).
profile: sorane-okf/0.1
publication:
  code: SORANE-OPS
  version: 0.1.0-draft
  status: draft
  tlp: CLEAR
  scope: Subordinate to SORANE-SEC-GL · Deliverables DLV-14..23
  subtitle: Incident Response, Crypto Drills, SLSA L3 Releases & Erasure Runbooks
  summary: >-
    Actionable operational runbooks subordinate to SORANE-SEC-GL fulfilling deliverables DLV-14 through DLV-23: 42-minute AI-assisted incident response and EU CRA reporting, CBOM drift and Japanese/EU trust-anchor verification, Passkey AAL3 SLSA L3 release approval, quarterly recertification, Break-Glass audits, annual clean restore drills, and Crypto-Shredding receipts.
  primary_cta:
    label: Read Online (HTML)
    href: /operations/toc.html
    format: WebPub
  secondary_ctas:
    - label: Download PDF
      href: /operations/sorane-operations.pdf
      format: PDF/A-3b + UA-1
    - label: Download EPUB
      href: /operations/sorane-operations.epub
      format: EPUB 3.3
    - label: Upper Guideline (SEC-GL)
      href: /security.html
      format: Parent Standard
  editions:
    - group: Runbook Editions
      title: Online HTML Runbooks & Table of Contents
      href: /operations/toc.html
      format: WebPub · English
      description: Multi-chapter WebPub HTML operational runbooks with step-by-step checklists and D2 flow diagrams.
    - group: Runbook Editions
      title: Tagged Archival PDF Edition
      href: /operations/sorane-operations.pdf
      format: PDF/A-3b + UA-1
      description: Deterministic accessible PDF with embedded spec-ir.json associated file.
    - group: Runbook Editions
      title: Deterministic Ebook Edition
      href: /operations/sorane-operations.epub
      format: EPUB 3.3
      description: Offline reflowable EPUB 3.3 edition for emergency reference.
  chapters:
    - number: "01"
      part: Incident Response
      title: 42-Minute Machine-Speed Incident Response & AI Remediation
      href: /operations/incident-response/chapters/01-incident-response-42min.html
      summary: Sigma triage, FEEL decision evaluation, isolated fork patching, 4-stage gate with unattended E2E & post-deploy smoke rollback, Kill-on-Anomaly, EU CRA 24h/72h/14d reporting, and CSAF VEX (DLV-19, DLV-22).
    - number: "02"
      part: Crypto Ops
      title: Key Rotation, CBOM Drift, PQC Failover & Trust Anchors
      href: /operations/crypto-ops/chapters/02-crypto-rotation-and-trust-anchors.html
      summary: Zero-downtime rotation, 3-stage sunset, semi-annual ML-DSA to SLH-DSA failover drill, and quarterly JP public CA / EU LOTL verification (DLV-15, DLV-19).
    - number: "03"
      part: Release Assurance
      title: Release Approval, SLSA v1.1 Build L3 & PQC Release Signing
      href: /operations/release-assurance/chapters/03-release-approval-and-slsa.html
      summary: Passkey AAL3 approval, Separation of Duties, CycloneDX 1.6 SBOM/CBOM/AI BOM, independent provenance, ML-DSA signing, and OIDC Trusted Publishing (DLV-14..18).
    - number: "04"
      part: Access & Disposal
      title: Access Recertification, Clean Restore Drills & Crypto-Shredding
      href: /operations/access-and-disposal/chapters/04-access-recertification-restore-and-shredding.html
      summary: Quarterly recertification, 90-day freeze, Break-Glass audits, annual immutable backup restore drills, and non-PII Crypto-Shredding receipts (DLV-20, DLV-21, DLV-23).
  artifacts:
    - label: Specification IR
      href: /operations/spec-ir.json
      format: JSON
      description: Structured operational requirements (19 OPS-* IDs) and parent traceability.
    - label: Dependency Graph
      href: /operations/spec-graph.svg
      format: SVG
      description: Visual dependency map of operational requirements.
    - label: Accessibility & Spec Lint
      href: /operations/lint.sarif
      format: SARIF 2.1.0
      description: Zero-warning gov-accessible lint report.
    - label: llms-full.txt
      href: /operations/llms-full.txt
      format: Text
      description: Consolidated plain-text operational runbooks for incident response tooling.
---

## Source & Rebuild

Sources live in [sorane-dev/sorane (`docs/operations/`)](https://github.com/sorane-dev/sorane/tree/main/docs/operations). Run `./scripts/build-operations.sh dist/operations` in `sorane-dev/sorane` to regenerate all HTML, PDF/A-3b + UA-1, EPUB 3.3, SARIF, and IR outputs.
