---
type: article
title: Sorane Stack Manual & API Reference
description: Multi-format manual and API reference for sorane-trust, sorane-pdf, sorane-xml, sorane-gov, sorane-mark, and sorane-typeset, built with sorane-mark --spec-suite and sorane-typeset.
profile: sorane-okf/0.1
publication:
  code: SORANE-MANUAL
  status: stable
  scope: MIT OR Apache-2.0 · Zero-Unsafe Rust
  summary: >-
    Comprehensive manual and API reference for the clean-room, #![forbid(unsafe_code)] Sorane Stack (sorane-trust, sorane-pdf, sorane-xml, sorane-gov, sorane-mark, sorane-typeset, sorane-font, sorane-okfc), compiled deterministically with sorane-render --spec-suite and sorane-typeset.
  primary_cta:
    label: Read Online (HTML)
    href: /manual/toc.html
    format: WebPub
  secondary_ctas:
    - label: Download PDF
      href: /manual/sorane-manual.pdf
      format: PDF/A-3b + UA-1
    - label: Download EPUB
      href: /manual/sorane-manual.epub
      format: EPUB 3.3
  editions:
    - group: Full Manual
      title: Online HTML Manual & Table of Contents
      href: /manual/toc.html
      format: WebPub · Japanese
      description: Multi-chapter WebPub HTML reference compiled with sorane-render --spec-suite.
    - group: Full Manual
      title: Tagged Archival PDF Edition
      href: /manual/sorane-manual.pdf
      format: PDF/A-3b + UA-1
      description: Deterministic accessible PDF with embedded spec-ir.json associated file.
    - group: Full Manual
      title: Deterministic Ebook Edition
      href: /manual/sorane-manual.epub
      format: EPUB 3.3
      description: Offline reflowable EPUB 3.3 edition for tablets and e-readers.
  chapters:
    - number: "01"
      part: Overview
      title: Introduction & Quick Start
      href: /manual/overview/chapters/01-introduction.html
    - number: "02"
      part: Overview
      title: Ecosystem Architecture & Boundaries
      href: /manual/overview/chapters/02-architecture.html
    - number: "03"
      part: Trust & Crypto
      title: sorane-trust v0.2.1 API Reference
      href: /manual/trust/chapters/03-api-trust.html
    - number: "04"
      part: Documents
      title: sorane-pdf v0.2.0 API Reference
      href: /manual/pdf/chapters/04-api-pdf.html
    - number: "05"
      part: Documents
      title: sorane-xml v1.3.0 API Reference
      href: /manual/xml/chapters/05-api-xml.html
    - number: "06"
      part: Government XML
      title: sorane-gov v0.1.0 API Reference
      href: /manual/gov/chapters/06-api-gov.html
    - number: "07"
      part: Platform
      title: Publishing, Identity, Delivery & Workbench
      href: /manual/publishing-and-services/chapters/07-publishing-and-services.html
  artifacts:
    - label: Specification IR
      href: /manual/spec-ir.json
      format: JSON
      description: Machine-readable API and specification metadata.
    - label: llms.txt
      href: /manual/llms.txt
      format: Text
      description: AI-ready manual index for coding agents.
---

## Source & Rebuild

Sources live in [sorane-dev/sorane (`docs/manual/`)](https://github.com/sorane-dev/sorane/tree/main/docs/manual). Run `./scripts/build-manual.sh dist/manual` in `sorane-dev/sorane` to regenerate all HTML, PDF/A-3b + PDF/UA-1, and EPUB 3.3 outputs deterministically.
