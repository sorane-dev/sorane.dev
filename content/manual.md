---
type: article
title: Sorane Stack Developer Manual & API Reference
description: English-canonical 10-chapter developer manual and API cookbook (plus Japanese edition) covering sorane-trust, sorane-pdf, sorane-xml, sorane-gov, sorane-mark, sorane-typeset, sorane-font, sorane-okfc, unified sorane CLI, 11-tool sorane-mcp, and Layer 1 services.
profile: sorane-okf/0.1
publication:
  code: SORANE-MANUAL
  version: "2026.12"
  status: stable
  scope: MIT OR Apache-2.0 · Zero-Unsafe Rust · English Canonical + JA
  subtitle: Rust Crates, Wasm Loaders, Unified CLI, 11-Tool MCP & JSON Schemas
  summary: >-
    Comprehensive 10-chapter English developer manual and API cookbook for the clean-room, #![forbid(unsafe_code)] Sorane Stack (with synchronized Japanese edition at /manual/ja/). Covers Cargo features, Sans-IO patterns, @sorane/* WebAssembly loaders, viewer-strict embed protocols, unified sorane CLI, all 11 sorane-mcp tools, and direct docs.rs and https://sorane.dev/schemas/ references.
  primary_cta:
    label: Read Online (English)
    href: /manual/toc.html
    format: WebPub
  secondary_ctas:
    - label: Japanese Edition (日本語版)
      href: /manual/ja/toc.html
      format: WebPub · JA
    - label: Download PDF (EN)
      href: /manual/sorane-manual.pdf
      format: PDF/A-3b + UA-1
    - label: Markdown Guide
      href: /mark.html
      format: SORANE-MARK-GUIDE
  editions:
    - group: Full Manual (English Canonical)
      title: Online HTML Manual & Table of Contents
      href: /manual/toc.html
      format: WebPub · English
      description: 10-chapter English API cookbook compiled with sorane-render --spec-suite and DADS v2.1 design tokens.
    - group: Full Manual (English Canonical)
      title: Tagged Archival PDF Edition
      href: /manual/sorane-manual.pdf
      format: PDF/A-3b + UA-1
      description: Deterministic accessible PDF with embedded spec-ir.json associated file.
    - group: Full Manual (English Canonical)
      title: Deterministic Ebook Edition
      href: /manual/sorane-manual.epub
      format: EPUB 3.3
      description: Offline reflowable EPUB 3.3 edition for tablets and e-readers.
    - group: Japanese Edition (日本語版)
      title: オンライン HTML マニュアル・目次 (Japanese)
      href: /manual/ja/toc.html
      format: WebPub · Japanese
      description: Japanese edition of the Sorane Stack manual and API reference.
    - group: Japanese Edition (日本語版)
      title: PDF/A-3b + UA-1 Edition (Japanese)
      href: /manual/ja/sorane-manual.pdf
      format: PDF/A-3b + UA-1
      description: Deterministic Japanese archival PDF with Noto Sans CJK JP typography.
    - group: Japanese Edition (日本語版)
      title: EPUB 3.3 Edition (Japanese)
      href: /manual/ja/sorane-manual.epub
      format: EPUB 3.3
      description: Reflowable Japanese EPUB 3.3 edition.
  chapters:
    - number: "01"
      part: Overview
      title: Introduction, Stack Directory & Quick Start
      href: /manual/overview/chapters/01-introduction.html
      summary: Design invariants, crates.io / docs.rs / npm / schemas directory, and quick start.
    - number: "02"
      part: Overview
      title: Ecosystem Architecture & Boundaries
      href: /manual/overview/chapters/02-architecture.html
      summary: Four-layer summary and dependency invariants pointing to canonical SORANE-ARCH.
    - number: "03"
      part: Trust & Crypto
      title: sorane-trust v0.2.1 & sorane-trust-artifacts v0.1.0 API
      href: /manual/trust/chapters/03-api-trust.html
      summary: Cargo features, Sans-IO PKI/CAdES/JAdES/LoTE/C2PA/PQC, integrity-vs-trust split, and OpenPGP/age/Sigstore inspection.
    - number: "04"
      part: Documents
      title: sorane-pdf v0.2.0 & @sorane/pdf Wasm API
      href: /manual/pdf/chapters/04-api-pdf.html
      summary: Inspection, Strict-CSP SVG rendering, CDR, PDF/A-3, PAdES, and SHA-384 wasmIntegrity loader.
    - number: "05"
      part: Documents
      title: sorane-xml v1.3.0, @sorane/xml & viewer-strict Protocol
      href: /manual/xml/chapters/05-api-xml.html
      summary: SemVer-protected Rust/Wasm API, viewer-strict data-* attributes, embed-sdk.mjs postMessage, and 8 official JSON Schemas.
    - number: "06"
      part: Government XML
      title: sorane-gov v0.1.0 API (e-Gov, e-Tax, eLTAX & Law API v2)
      href: /manual/gov/chapters/06-api-gov.html
      summary: Sans-IO Japanese electronic filing packages, XML-DSig signing, e-Tax .xtx, and Law API v2 queries.
    - number: "07"
      part: Publishing
      title: sorane-mark v1.2.0 & sorane-typeset v1.3.0 API
      href: /manual/publishing/chapters/07-api-mark-and-typeset.html
      summary: "@sorane/mark Wasm & <sorane-mark> Web Component, CSS Paged Media, PDF/A, PDF/X-4, PDF/UA-1, and EPUB 3.3."
    - number: "08"
      part: Publishing
      title: sorane-font v0.1.0 & sorane-okfc v0.1.0 API
      href: /manual/publishing/chapters/08-api-font-and-okfc.html
      summary: Per-page ruby/IVS WOFF2 font subsetting and defensive read-only OKFC (SQLite + FTS5) reader API.
    - number: "09"
      part: Workbench
      title: Unified sorane CLI, 11-Tool sorane-mcp & sorane-workspace
      href: /manual/workbench/chapters/09-api-cli-mcp-and-workspace.html
      summary: All CLI subcommands (including faq), exit codes, JSON-RPC 2.0 schemas for all 11 MCP tools, and WorkspaceBackend.
    - number: "10"
      part: Services
      title: Layer 1 Services Overview (sites, mikaki, send, moji)
      href: /manual/workbench/chapters/10-layer1-services-overview.html
      summary: Integration surfaces across Layer 1 services linking to SORANE-INTEGRATION.
  artifacts:
    - label: Specification IR (EN)
      href: /manual/spec-ir.json
      format: JSON
      description: Machine-readable API and specification metadata.
    - label: Accessibility & Spec Lint
      href: /manual/lint.sarif
      format: SARIF 2.1.0
      description: Zero-warning gov-accessible lint report.
    - label: llms-full.txt (EN)
      href: /manual/llms-full.txt
      format: Text
      description: Full consolidated plain-text API manual for AI coding agents.
---

## Related Guides

- **[Sorane Markdown & Spec-Suite Reference (`SORANE-MARK-GUIDE`)](/mark.html)** — Complete syntax guide and auto-generated 169-fence & 48-lint-rule catalogs.
- **[Official JSON Schemas & OpenAPI Contracts (`/schemas.html`)](/schemas.html)** — Live Draft 2020-12 schemas hosted at `https://sorane.dev/schemas/`.
- **[Layer 1 Cross-Service Integration Guides (`SORANE-INTEGRATION`)](/integration.html)** — End-to-end integration across `mikaki`, `sites`, `send`, `sorane studio`, and `moji`.

## Source & Rebuild

Sources live in [sorane-dev/sorane (`docs/manual/` & `docs/manual/ja/`)](https://github.com/sorane-dev/sorane/tree/main/docs/manual). Run `./scripts/build-manual.sh dist/manual` in `sorane-dev/sorane` to regenerate both English and Japanese HTML, PDF/A-3b + PDF/UA-1, and EPUB 3.3 outputs deterministically.
