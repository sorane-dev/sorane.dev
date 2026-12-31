---
type: article
title: Sorane Markdown & Spec-Suite Reference
description: Authoritative reference (SORANE-MARK-GUIDE) for sorane-mark Markdown extensions, Japanese typesetting, multi-chapter [spec-suite] authoring, all 169 auto-generated fenced blocks, and all 48 lint rules.
profile: sorane-okf/0.1
publication:
  code: SORANE-MARK-GUIDE
  version: 0.1.0-draft
  status: draft
  tlp: CLEAR
  scope: sorane-mark v1.2 · Auto-Generated Fence & Lint Catalogs
  subtitle: Syntax, Normative Spec-Suites, 169 Fences & 48 Lint Rules
  summary: >-
    Complete English-canonical authoring guide for sorane-mark and sorane-typeset. Covers YAML/TOML front matter, Japanese typesetting (ruby, emphasis dots, warichu, tate-chu-yoko), edition filtering, [spec-suite] normative authoring, FEEL decision tables, CLI/LSP/Wasm tooling, and live auto-generated catalogs of all 169 fenced blocks (239 aliases) and 48 lint rules.
  primary_cta:
    label: Read Online (HTML)
    href: /mark/toc.html
    format: WebPub
  secondary_ctas:
    - label: Download PDF
      href: /mark/sorane-mark-guide.pdf
      format: PDF/A-3b + UA-1
    - label: Download EPUB
      href: /mark/sorane-mark-guide.epub
      format: EPUB 3.3
    - label: JSON Schemas
      href: /schemas.html
      format: Draft 2020-12
  editions:
    - group: Reference Editions
      title: Online HTML Reference & Table of Contents
      href: /mark/toc.html
      format: WebPub · English
      description: Multi-chapter WebPub HTML guide with live auto-generated fence and lint rule matrices.
    - group: Reference Editions
      title: Tagged Archival PDF Edition
      href: /mark/sorane-mark-guide.pdf
      format: PDF/A-3b + UA-1
      description: Deterministic accessible PDF with embedded spec-ir.json associated file.
    - group: Reference Editions
      title: Deterministic Ebook Edition
      href: /mark/sorane-mark-guide.epub
      format: EPUB 3.3
      description: Reflowable EPUB 3.3 edition for offline reading.
  chapters:
    - number: "01"
      part: Syntax
      title: Markdown Syntax, Inline Markup & Layout Containers
      href: /mark/syntax/chapters/01-syntax-and-inline.html
      summary: Front matter, Japanese typesetting (ruby, warichu, tcy), math, cross-references, citations, CriticMarkup, zero-JS layout containers, and edition controls.
    - number: "02"
      part: Spec-Suite
      title: Spec Suites, Normative Authoring & CSS Paged Media Typesetting
      href: /mark/spec-suite/chapters/02-spec-suite-and-normative-authoring.html
      summary: "[spec-suite] manifests, :::requirement, policy, bilingual, FEEL decision tables, gov-accessible linting, and sorane-typeset PDF/A+UA & EPUB 3.3."
    - number: "03"
      part: Fences
      title: Diagrams, Specification Fences & Auto-Generated Catalog (169 Fences)
      href: /mark/fences/chapters/03-diagrams-fences-and-catalog.html
      summary: Bare vs opt-in preview fences, shared attributes, D2/Mermaid/Chart/Spec examples, and complete sorane-render --fences-markdown catalog.
    - number: "04"
      part: Tooling
      title: CLI, LSP, Preview, Wasm & Auto-Generated Lint Rules (48 Rules)
      href: /mark/tooling/chapters/04-lint-rules-and-tooling.html
      summary: sorane-render CLI, sorane-mark.toml, LSP, sorane-preview, @sorane/mark Wasm & Web Component, and complete sorane-render --lint-rules-markdown matrix.
  artifacts:
    - label: Specification IR
      href: /mark/spec-ir.json
      format: JSON
      description: Machine-readable guide specification IR.
    - label: Dependency Graph
      href: /mark/spec-graph.svg
      format: SVG
      description: Visual cross-reference graph.
    - label: Accessibility & Spec Lint
      href: /mark/lint.sarif
      format: SARIF 2.1.0
      description: Zero-warning gov-accessible lint report.
    - label: llms-full.txt
      href: /mark/llms-full.txt
      format: Text
      description: Consolidated plain-text Markdown syntax and fence reference for AI agents.
---

## Source & Rebuild

Sources live in [sorane-dev/sorane (`docs/mark-guide/`)](https://github.com/sorane-dev/sorane/tree/main/docs/mark-guide). Run `./scripts/build-mark-guide.sh dist/mark-guide` in `sorane-dev/sorane` to refresh the auto-generated fence and lint rule catalogs directly from `sorane-render` and regenerate HTML, PDF/A-3b + UA-1, and EPUB 3.3 outputs.
