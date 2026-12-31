---
type: article
title: Sorane Coding & Engineering Practice
description: Subordinate coding, testing, CI/supply-chain, and AI-assisted engineering specification (SORANE-CODE) under SORANE-SEC-GL for all sorane-dev repositories.
profile: sorane-okf/0.1
publication:
  code: SORANE-CODE
  version: 0.1.0-draft
  status: draft
  tlp: CLEAR
  scope: Subordinate to SORANE-SEC-GL · English Canonical
  subtitle: Rust, WebAssembly, Workers, Security CI & AI-Assisted Engineering
  summary: >-
    Canonical English engineering practice subordinate to SORANE-SEC-GL and paired with SORANE-ARCH. Defines enforceable rules for pure-Rust Sans-IO cores, Strict-CSP Web/Wasm/Cloudflare Workers, adversarial fuzzing and SemVer/JSON Schema contracts, hardened security CI (Gitleaks, zizmor, OSV-Scanner, SLSA L3), and AI-assisted development via AGENTS.md.
  notice: >-
    Status (0.1.0-draft / TLP:CLEAR): Normative subordinate engineering practice compiled with sorane-render --spec-suite and sorane-typeset.
  primary_cta:
    label: Read Online (HTML)
    href: /coding-practice/toc.html
    format: WebPub
  secondary_ctas:
    - label: Download PDF
      href: /coding-practice/sorane-coding-practice.pdf
      format: PDF/A-3b + UA-1
    - label: Download EPUB
      href: /coding-practice/sorane-coding-practice.epub
      format: EPUB 3.3
    - label: Upper Guideline (SEC-GL)
      href: /security.html
      format: Parent Standard
  editions:
    - group: Specification Editions
      title: Online HTML Practice & Table of Contents
      href: /coding-practice/toc.html
      format: WebPub · English
      description: Multi-chapter WebPub HTML specification with concrete Rust/TypeScript patterns and parent traceability.
    - group: Specification Editions
      title: Tagged Archival PDF Edition
      href: /coding-practice/sorane-coding-practice.pdf
      format: PDF/A-3b + UA-1
      description: Deterministic accessible PDF with embedded spec-ir.json associated file.
    - group: Specification Editions
      title: Deterministic Ebook Edition
      href: /coding-practice/sorane-coding-practice.epub
      format: EPUB 3.3
      description: Reflowable EPUB 3.3 edition for offline reading.
  chapters:
    - number: "01"
      part: Foundations
      title: Engineering Principles, Claim-Evidence Discipline, and Tier Application
      href: /coding-practice/foundations/chapters/01-principles-and-evidence.html
      summary: Normative hierarchy, proposed/verified/deployed separation, clean-room hygiene, and Tier 1–3 developer baselines.
    - number: "02"
      part: Implementation
      title: Rust Core Implementation Practice
      href: /coding-practice/implementation/chapters/02-rust-core-practice.html
      summary: "#![forbid(unsafe_code)], panic prohibition, Sans-IO injection, wasm32 portability, bounded parsers, and #[non_exhaustive] SemVer discipline."
    - number: "03"
      part: Implementation
      title: Web, WebAssembly, TypeScript, and Cloudflare Workers Practice
      href: /coding-practice/implementation/chapters/03-web-wasm-and-workers.html
      summary: Strict-CSP, SHA-384 SRI, synchronized Wasm loaders, atomic D1/R2 authorization predicates, path confinement, and SSRF guards.
    - number: "04"
      part: Verification
      title: Testing, Adversarial Fuzzing, and Contract Verification
      href: /coding-practice/verification/chapters/04-testing-fuzzing-and-contracts.html
      summary: Adversarial fuzzing suites, test-first HITL/IdP substitutes (zero prod bypass), unattended E2E & post-deploy smoke, SemVer/JSON Schema contracts, and negative authorization matrices.
    - number: "05"
      part: Verification
      title: CI/CD Hardening, Security Scanners, and Supply-Chain Practice
      href: /coding-practice/verification/chapters/05-ci-and-supply-chain.html
      summary: 40-char SHA pinning, Gitleaks/zizmor/OSV-Scanner gates, expiring advisory exceptions, OIDC Trusted Publishing, SBOM/CBOM, and SLSA L3.
    - number: "06"
      part: AI Engineering
      title: AI-Assisted Engineering, AGENTS.md Standard, and Review Gates
      href: /coding-practice/ai-engineering/chapters/06-ai-assisted-engineering.html
      summary: Repository AGENTS.md template, isolated Git workspaces, MCP schema/hint governance, ZDR hygiene, and Passkey human merge gates.
  artifacts:
    - label: Specification IR
      href: /coding-practice/spec-ir.json
      format: JSON
      description: Structured coding practice requirements and cross-reference graph.
    - label: Dependency Graph
      href: /coding-practice/spec-graph.svg
      format: SVG
      description: Visual dependency map of coding practice requirements.
    - label: Accessibility & Spec Lint
      href: /coding-practice/lint.sarif
      format: SARIF 2.1.0
      description: Zero-warning gov-accessible lint report.
    - label: llms.txt
      href: /coding-practice/llms.txt
      format: Text
      description: Concise index for AI agents and automated tooling.
    - label: llms-full.txt
      href: /coding-practice/llms-full.txt
      format: Text
      description: Full consolidated plain-text engineering practice for LLM ingestion.
---

## Related Specifications

- **Upper Normative Standard**: [`SORANE-SEC-GL` — AI-Driven Secure-by-Design Architecture & Engineering Guidelines](/security.html)
- **Sibling Architecture Specification**: [`SORANE-ARCH` — Sorane Ecosystem System Architecture & Trust Design](/architecture.html)

## Source & Rebuild

Sources live in [sorane-dev/sorane (`docs/coding-practice/`)](https://github.com/sorane-dev/sorane/tree/main/docs/coding-practice). Run `./scripts/build-coding-practice.sh dist/coding-practice` in `sorane-dev/sorane` to regenerate all HTML, PDF/A-3b + UA-1, EPUB 3.3, SARIF, and IR outputs deterministically.
