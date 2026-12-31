---
type: article
title: Sorane Ecosystem System Architecture & Trust Design
description: Subordinate ecosystem architecture specification (SORANE-ARCH) under SORANE-SEC-GL covering the four-layer topology, repository conformance tiers, licensing boundaries, trust boundaries, STRIDE threat model, IAM/PQC placement, and sorane studio.
profile: sorane-okf/0.1
publication:
  code: SORANE-ARCH
  version: 0.1.0-draft
  status: draft
  tlp: CLEAR
  scope: Subordinate to SORANE-SEC-GL · English Canonical
  subtitle: Cross-Repository Architecture, Conformance Tiers & Trust Design
  summary: >-
    Canonical English system architecture subordinate to SORANE-SEC-GL and paired with SORANE-CODE. Consolidates ADR-0001 through ADR-0004 and supplies ecosystem-wide records for DLV-04 (Trust Boundaries), DLV-05 (DFD & STRIDE Threat Model), DLV-07 (Data Classification & Retention), and DLV-08 (IAM & Crypto Placement).
  notice: >-
    Status (0.1.0-draft / TLP:CLEAR): Normative subordinate architecture specification compiled with sorane-render --spec-suite and sorane-typeset.
  primary_cta:
    label: Read Online (HTML)
    href: /architecture/toc.html
    format: WebPub
  secondary_ctas:
    - label: Download PDF
      href: /architecture/sorane-architecture.pdf
      format: PDF/A-3b + UA-1
    - label: Download EPUB
      href: /architecture/sorane-architecture.epub
      format: EPUB 3.3
    - label: Upper Guideline (SEC-GL)
      href: /security.html
      format: Parent Standard
  editions:
    - group: Specification Editions
      title: Online HTML Specification & Table of Contents
      href: /architecture/toc.html
      format: WebPub · English
      description: Multi-chapter WebPub HTML specification with D2 trust boundary diagrams and requirement traceability.
    - group: Specification Editions
      title: Tagged Archival PDF Edition
      href: /architecture/sorane-architecture.pdf
      format: PDF/A-3b + UA-1
      description: Deterministic accessible PDF with embedded spec-ir.json associated file.
    - group: Specification Editions
      title: Deterministic Ebook Edition
      href: /architecture/sorane-architecture.epub
      format: EPUB 3.3
      description: Reflowable EPUB 3.3 edition for offline reading.
  chapters:
    - number: "01"
      part: Overview
      title: Ecosystem Vision, Four-Layer Topology, and Conformance Tiers
      href: /architecture/overview/chapters/01-vision-and-layer-map.html
      summary: Four-layer repository map across 17 repositories and explicit SORANE-SEC-GL Tier 1–3 assignments.
    - number: "02"
      part: Boundaries
      title: Dependency Invariants, Licensing, and Clean-Room Boundaries
      href: /architecture/boundaries/chapters/02-licensing-and-boundaries.html
      summary: Acyclic Layer 0 crate graph, MIT/Apache-2.0 clean-room rules, and one-way AGPL docs consumption.
    - number: "03"
      part: Boundaries
      title: Cross-Repository Trust Boundaries, Data Flow, and STRIDE Threat Model
      href: /architecture/boundaries/chapters/03-trust-boundaries-and-threats.html
      summary: Five ecosystem trust zones, end-to-end data flows, and STRIDE threat matrix (DLV-04 / DLV-05).
    - number: "04"
      part: Security Foundation
      title: Identity, Cryptography, PQC Placement, and Data Architecture
      href: /architecture/security-foundation/chapters/04-identity-crypto-and-data.html
      summary: Unified mikaki Passkey/OIDC plane, PQC/CBOM placement, and data classification/TTL/Crypto-Shredding (DLV-07 / DLV-08).
    - number: "05"
      part: Platform
      title: Unified CLI, Integrated MCP, and Sorane Studio Workbench
      href: /architecture/platform/chapters/05-workbench-cli-mcp-and-studio.html
      summary: Unified sorane CLI, Sans-IO sorane-mcp, WorkspaceBackend, and three-mode sorane studio with Cloudflare Artifacts.
    - number: "06"
      part: Platform
      title: Domain Service Boundaries and Execution Roadmap
      href: /architecture/platform/chapters/06-domain-integration-and-roadmap.html
      summary: Separation across mikaki, moji, sites, send, and docs, Track 1/2 roadmap, and master parent traceability.
  artifacts:
    - label: Specification IR
      href: /architecture/spec-ir.json
      format: JSON
      description: Structured architecture requirements and cross-reference graph.
    - label: Dependency Graph
      href: /architecture/spec-graph.svg
      format: SVG
      description: Visual dependency map of architecture requirements.
    - label: Accessibility & Spec Lint
      href: /architecture/lint.sarif
      format: SARIF 2.1.0
      description: Zero-warning gov-accessible lint report.
    - label: llms.txt
      href: /architecture/llms.txt
      format: Text
      description: Concise index for AI agents and automated tooling.
    - label: llms-full.txt
      href: /architecture/llms-full.txt
      format: Text
      description: Full consolidated plain-text architecture specification for LLM ingestion.
---

## Related Specifications

- **Upper Normative Standard**: [`SORANE-SEC-GL` — AI-Driven Secure-by-Design Architecture & Engineering Guidelines](/security.html)
- **Sibling Practice Specification**: [`SORANE-CODE` — Sorane Coding & Engineering Practice](/coding-practice.html)

## Source & Rebuild

Sources live in [sorane-dev/sorane (`docs/architecture/`)](https://github.com/sorane-dev/sorane/tree/main/docs/architecture). Run `./scripts/build-architecture.sh dist/architecture` in `sorane-dev/sorane` to regenerate all HTML, PDF/A-3b + UA-1, EPUB 3.3, SARIF, and IR outputs deterministically.
