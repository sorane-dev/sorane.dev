---
type: article
title: AI-Driven Secure-by-Design Architecture & Engineering Guidelines
description: Internal normative secure-by-design architecture and engineering guidelines (SORANE-SEC-GL) for the Sorane project, referencing Japan's Digital Agency DS series and US/UK/EU standards, with an interactive 25-slide visual deck.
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
    Normative secure-by-design architecture and engineering guidelines for the Sorane project (sorane-dev repositories), referencing Japan's Digital Agency DS series (DS-200–DS-222, DS-310, DS-511/DS-512, DS-920) alongside US, UK, and EU standards (NIST, CISA, NCSC, ENISA, EU CRA, OWASP, SLSA). Published externally as an informative reference guideline.
  notice: >-
    Status (0.1.0-draft / TLP:CLEAR): Pre-publication review draft with DRAFT watermark. It is not an official government standard.
  primary_cta:
    label: Read Online (HTML)
    href: /security/toc.html
    format: WebPub
  secondary_ctas:
    - label: Interactive Slides
      href: /security/slides/
      format: 25 slides
    - label: Download PDF
      href: /security/sorane-security-standard.pdf
      format: PDF/A-3b + UA-1
    - label: Download EPUB
      href: /security/sorane-security-standard.epub
      format: EPUB 3.3
  editions:
    - group: Visual Summary
      title: Interactive Web Slide Deck
      href: /security/slides/
      format: HTML · 25 slides
      badge: Strict-CSP
      description: 16:9 DADS-styled executive visual deck with keyboard navigation, overview grid (G), and fullscreen mode (F).
    - group: Visual Summary
      title: 16:9 Widescreen PDF Slide Deck
      href: /security/slides/sorane-security-slides.pdf
      format: PDF/A-3b + UA-1
      description: Print-ready archival widescreen slide deck compiled deterministically via sorane-typeset.
    - group: Full Guideline
      title: Online HTML Guideline & Table of Contents
      href: /security/toc.html
      format: WebPub · Japanese
      description: Multi-chapter WebPub HTML edition compiled with sorane-render --spec-suite and DADS v2.1 design tokens.
    - group: Full Guideline
      title: Tagged Archival PDF Edition
      href: /security/sorane-security-standard.pdf
      format: PDF/A-3b + UA-1
      description: Deterministic accessible PDF with Noto Sans CJK JP typography and embedded spec-ir.json associated file.
    - group: Full Guideline
      title: Deterministic Ebook Edition
      href: /security/sorane-security-standard.epub
      format: EPUB 3.3
      description: Reflowable EPUB 3.3 edition for offline reading on tablets and e-readers.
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
      summary: Secure-by-design axioms, adversary assumptions, and trust boundaries.
    - number: "02"
      part: Foundations
      title: Data Minimization, Classification & Retention
      href: /security/foundations/chapters/02-data-management-and-minimization.html
      summary: TLP classification, zero-retention defaults, and PII isolation.
    - number: "03"
      part: Engineering
      title: Secure System Building, Identity & Resilience
      href: /security/engineering/chapters/03-secure-system-building.html
      summary: Hardened runtime architecture, WebAuthn/Passkeys, and fault tolerance.
    - number: "04"
      part: Engineering
      title: Secure Coding Standard
      href: /security/engineering/chapters/04-secure-coding-standard.html
      summary: Memory safety, strict CSP, input canonicalization, and zero-unsafe Rust rules.
    - number: "05"
      part: AI Defense
      title: AI-Agile Vulnerability Remediation
      href: /security/ai-defense/chapters/05-ai-agile-remediation.html
      summary: Continuous triage SLAs and formally verified FEEL decision tables.
    - number: "06"
      part: AI Defense
      title: Agentic AI Security & Governance
      href: /security/ai-defense/chapters/06-agentic-ai-security.html
      summary: Prompt injection containment, capability scoping, and human-in-the-loop gates.
    - number: "07"
      part: Supply Chain & PQC
      title: Supply Chain Security
      href: /security/supply-chain-crypto/chapters/07-supply-chain-security.html
      summary: SLSA Level 3 provenance, CycloneDX SBOM/CBOM, and reproducible builds.
    - number: "08"
      part: Supply Chain & PQC
      title: Crypto-Agility & PQC Principles
      href: /security/supply-chain-crypto/chapters/08-pqc-and-crypto-agility.html
      summary: CNSA 2.0 alignment, ML-KEM / ML-DSA hybrid transitions, and agility patterns.
    - number: "09"
      part: Governance
      title: Governance, Deliverables, Master Requirements & References
      href: /security/governance/chapters/09-governance-conformance-and-references.html
      summary: Conformance matrix, master requirement index, and normative references.
    - number: "A"
      part: Appendices
      title: "Appendix A: Standards Comparison & Conformance"
      href: /security/appendices/chapters/appendix-a-standards-and-comparison.html
      summary: Crosswalk mapping to Digital Agency DS series, NIST, CISA, NCSC, ENISA, and EU CRA.
    - number: "B"
      part: Appendices
      title: "Appendix B: Technical Parameter Sheet (2026.12)"
      href: /security/appendices/chapters/appendix-b-parameter-sheet.html
      summary: Concrete cryptographic suites, TLS profiles, and security header baselines.
  artifacts:
    - label: Specification IR
      href: /security/spec-ir.json
      format: JSON
      description: Structured normative requirements and cross-reference graph.
    - label: Dependency Graph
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
    - label: llms.txt
      href: /security/llms.txt
      format: Text
      description: Concise index for AI agents and automated tooling.
    - label: llms-full.txt
      href: /security/llms-full.txt
      format: Text
      description: Full consolidated plain-text guideline for LLM ingestion.
---

## Source & Rebuild

Sources live in [sorane-dev/sorane (`docs/security/`)](https://github.com/sorane-dev/sorane/tree/main/docs/security). Run `./scripts/build-security-standard.sh dist/security-standard` in `sorane-dev/sorane` to regenerate the full guideline (WebPub, PDF/A-3b + UA-1, EPUB 3.3, SARIF, FEEL verification) and the 25-slide deck.
