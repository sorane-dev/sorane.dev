---
type: article
title: AI-Driven Secure-by-Design Architecture & Engineering Guidelines
description: Canonical English internal normative secure-by-design architecture and engineering guidelines (SORANE-SEC-GL) with synchronized Japanese edition, interactive 25-slide visual decks, and subordinate architecture and coding practice specifications.
profile: sorane-okf/0.1
publication:
  code: SORANE-SEC-GL
  version: 0.1.0-draft
  status: draft
  tlp: CLEAR
  scope: Internal Normative · External Informative
  subtitle: AI駆動型セキュア設計・開発ガイドライン
  subtitle_lang: ja
  summary: >-
    Canonical English normative secure-by-design architecture and engineering guidelines for the Sorane project (sorane-dev repositories), with a machine-verified synchronized Japanese edition. References Japan's Digital Agency DS series (DS-200–DS-222, DS-310, DS-511/DS-512, DS-920) alongside US, UK, and EU standards (NIST, CISA, NCSC, ENISA, EU CRA, OWASP, SLSA). Published externally as an informative reference guideline.
  notice: >-
    Status (0.1.0-draft / TLP:CLEAR): Pre-publication review draft with DRAFT watermark. It is not an official government standard.
  primary_cta:
    label: Read Online (English)
    href: /security/toc.html
    format: WebPub
  secondary_ctas:
    - label: Interactive Slides (EN)
      href: /security/slides/
      format: 25 slides
    - label: Japanese Edition (日本語版)
      href: /security/ja/toc.html
      format: Synchronized JA
    - label: Download PDF (EN)
      href: /security/sorane-security-standard.pdf
      format: PDF/A-3b + UA-1
  editions:
    - group: Visual Summary
      title: Interactive Web Slide Deck (English)
      href: /security/slides/
      format: HTML · 25 slides
      badge: Strict-CSP
      description: 16:9 DADS-styled executive visual deck with keyboard navigation, overview grid (G), and fullscreen mode (F).
    - group: Visual Summary
      title: 16:9 Widescreen PDF Slide Deck (English)
      href: /security/slides/sorane-security-slides.pdf
      format: PDF/A-3b + UA-1
      description: Print-ready archival widescreen slide deck compiled deterministically via sorane-typeset.
    - group: Full Guideline (English Canonical)
      title: Online HTML Guideline & Table of Contents
      href: /security/toc.html
      format: WebPub · English
      description: Canonical English multi-chapter WebPub HTML edition compiled with sorane-render --spec-suite and DADS v2.1 design tokens.
    - group: Full Guideline (English Canonical)
      title: Tagged Archival PDF Edition
      href: /security/sorane-security-standard.pdf
      format: PDF/A-3b + UA-1
      description: Deterministic accessible PDF with embedded spec-ir.json associated file.
    - group: Full Guideline (English Canonical)
      title: Deterministic Ebook Edition
      href: /security/sorane-security-standard.epub
      format: EPUB 3.3
      description: Reflowable EPUB 3.3 edition for offline reading on tablets and e-readers.
    - group: Japanese Synchronized Edition (日本語同期版)
      title: オンライン HTML 版・目次 (Japanese)
      href: /security/ja/toc.html
      format: WebPub · Japanese
      badge: Parity Verified
      description: Synchronized Japanese edition sharing identical requirement IDs (SEC-*), policies (POL-*), deliverables (DLV-01..23), and parameter baselines.
    - group: Japanese Synchronized Edition (日本語同期版)
      title: インタラクティブ Web スライド・PDF (Japanese)
      href: /security/ja/slides/
      format: HTML · 25 slides
      badge: Strict-CSP
      description: Japanese 25-slide visual deck synchronized with the English canonical edition.
    - group: Japanese Synchronized Edition (日本語同期版)
      title: PDF/A-3b + UA-1 Edition (Japanese)
      href: /security/ja/sorane-security-standard.pdf
      format: PDF/A-3b + UA-1
      description: Deterministic accessible Japanese archival PDF with Noto Sans CJK JP typography and embedded spec-ir.json.
    - group: Japanese Synchronized Edition (日本語同期版)
      title: EPUB 3.3 Edition (Japanese)
      href: /security/ja/sorane-security-standard.epub
      format: EPUB 3.3
      description: Reflowable Japanese EPUB 3.3 edition.
  chapters:
    - number: "00"
      part: Front Matter
      title: Cover & Document Control
      href: /security/front-matter/chapters/00-cover.html
      summary: Document identifier, normativity policy, revision history, and classification.
      secondary_links:
        - label: Preface
          href: /security/preface/chapters/00-preface.html
    - number: "01"
      part: Foundations
      title: Principles & Threat Model
      href: /security/foundations/chapters/01-philosophy-and-threat-model.html
      summary: Secure-by-design axioms, adversary assumptions, conformance tiers, and trust boundaries.
    - number: "02"
      part: Foundations
      title: Data Minimization, Classification & Retention
      href: /security/foundations/chapters/02-data-management-and-minimization.html
      summary: TLP classification, zero-retention defaults, crypto-shredding, and PII isolation.
    - number: "03"
      part: Engineering
      title: Secure System Building, Identity & Resilience
      href: /security/engineering/chapters/03-secure-system-building.html
      summary: Hardened runtime architecture, WebAuthn/Passkeys, Confidential Computing, and fault tolerance.
    - number: "04"
      part: Engineering
      title: Secure Coding Standard
      href: /security/engineering/chapters/04-secure-coding-standard.html
      summary: Memory safety, strict CSP, bounded parsers, CDR, zero-unsafe Rust rules, and test-first HITL/IdP substitutes (zero production bypass).
    - number: "05"
      part: AI Defense
      title: AI-Agile Vulnerability Remediation
      href: /security/ai-defense/chapters/05-ai-agile-remediation.html
      summary: Continuous triage SLAs, 4-stage AI patch gates, unattended E2E & post-deploy smoke rollback, and formally verified FEEL decision tables.
    - number: "06"
      part: AI Defense
      title: Agentic AI Security & Governance
      href: /security/ai-defense/chapters/06-agentic-ai-security.html
      summary: Prompt injection containment, MCP capability scoping, AI BOM, and human-in-the-loop gates.
    - number: "07"
      part: Supply Chain & PQC
      title: Supply Chain Security
      href: /security/supply-chain-crypto/chapters/07-supply-chain-security.html
      summary: SLSA Level 3 provenance, CycloneDX SBOM/CBOM, CSAF/VEX, and reproducible builds.
    - number: "08"
      part: Supply Chain & PQC
      title: Crypto-Agility & PQC Principles
      href: /security/supply-chain-crypto/chapters/08-pqc-and-crypto-agility.html
      summary: CNSA 2.0 alignment, ML-KEM / ML-DSA hybrid transitions, and agility patterns.
    - number: "09"
      part: Governance
      title: Governance, Deliverables, Master Requirements & References
      href: /security/governance/chapters/09-governance-conformance-and-references.html
      summary: Conformance matrix, DLV-01..23 deliverables, master requirement index, and normative references.
    - number: "A"
      part: Appendices
      title: "Appendix A: Standards Comparison & Conformance"
      href: /security/appendices/chapters/appendix-a-standards-and-comparison.html
      summary: Crosswalk mapping to Digital Agency DS series, NIST, CISA, NCSC, ENISA, and EU CRA.
    - number: "B"
      part: Appendices
      title: "Appendix B: Technical Parameter Sheet (2026.12)"
      href: /security/appendices/chapters/appendix-b-parameter-sheet.html
      summary: Concrete cryptographic suites, TLS profiles, token TTLs, and security header baselines.
  artifacts:
    - label: Specification IR (EN)
      href: /security/spec-ir.json
      format: JSON
      description: Structured normative requirements and cross-reference graph.
    - label: Dependency Graph (EN)
      href: /security/spec-graph.svg
      format: SVG
      description: Visual dependency map of normative requirements.
    - label: FEEL Decision Verification
      href: /security/decisions-verification.json
      format: JSON
      description: Formal verification results for Chapter 5 remediation decision tables.
    - label: Accessibility & Spec Lint
      href: /security/lint.sarif
      format: SARIF 2.1.0
      description: Zero-warning gov-accessible lint report.
    - label: llms.txt / llms-full.txt (EN)
      href: /security/llms-full.txt
      format: Text
      description: Full consolidated English plain-text guideline for LLM ingestion.
    - label: Japanese Slides PDF
      href: /security/ja/slides/sorane-security-slides.pdf
      format: PDF/A-3b + UA-1
      description: Print-ready Japanese 16:9 widescreen slide deck.
---

## Companion Technical Book

- **[AI-Driven Secure-by-Design Architecture & Engineering (`SORANE-SEC-BOOK`, EN / JA)](/books/security/)** — First Edition A5 technical book (English canonical 191 pages + Japanese 245 pages) explaining how to move from PoC / Vibe Coding to production operations via closed-loop verification (PDF/A-3b + UA-1, EPUB 3.3, and `llms-full.txt`). [Japanese Edition](/books/security/ja/toc.html) · [All Sorane Books](/books.html)

## Subordinate Normative Specifications (ADR-0004)

- **[Sorane Ecosystem Architecture & Trust Design (`SORANE-ARCH`)](/architecture.html)** — Four-layer topology, repository Conformance Tiers, licensing boundaries, trust boundaries, DFD/STRIDE (`DLV-04`/`DLV-05`), IAM/PQC placement (`DLV-07`/`DLV-08`), and `sorane studio`.
- **[Sorane Coding & Engineering Practice (`SORANE-CODE`)](/coding-practice.html)** — Concrete Rust, Web/Wasm/Cloudflare Workers, adversarial fuzzing, SemVer/JSON Schema contracts, security CI, and AI-assisted engineering (`AGENTS.md`) rules.

## Source & Rebuild

Sources live in [sorane-dev/sorane (`docs/security/` & `docs/security/ja/`)](https://github.com/sorane-dev/sorane/tree/main/docs/security). Run `./scripts/build-security-standard.sh dist/security-standard` in `sorane-dev/sorane` to verify EN/JA parity (`scripts/check-doc-parity.py`) and regenerate both full editions (WebPub, PDF/A-3b + UA-1, EPUB 3.3, SARIF, FEEL verification) and both 25-slide decks.
