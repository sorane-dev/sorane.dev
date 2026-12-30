---
type: article
title: Sorane Stack Manual & API Reference
description: Multi-format manual and API reference for sorane-trust, sorane-pdf, sorane-xml, sorane-gov, sorane-mark, and sorane-typeset, built with sorane-mark --spec-suite and sorane-typeset.
profile: sorane-okf/0.1
---

This manual documents the clean-room, `#![forbid(unsafe_code)]`, `MIT OR Apache-2.0` Sorane Stack (`sorane-trust`, `sorane-pdf`, `sorane-xml`, `sorane-gov`, `sorane-mark`, `sorane-typeset`, `sorane-font`, `sorane-okfc`) and is itself compiled with **`sorane-render --spec-suite`** and **`sorane-typeset`** (PDF/A-3b + PDF/UA-1 and EPUB 3.3).

## Editions

- **[Online HTML Manual & Table of Contents](/manual/toc.html)** (Japanese, multi-chapter WebPub)
- **[PDF/A-3b + PDF/UA-1 Edition (`/manual/sorane-manual.pdf`)](/manual/sorane-manual.pdf)** — tagged deterministic PDF with embedded `spec-ir.json` associated file
- **[EPUB 3.3 Edition (`/manual/sorane-manual.epub`)](/manual/sorane-manual.epub)** — deterministic ebook edition
- **[Specification IR (`/manual/spec-ir.json`)](/manual/spec-ir.json)** & **[`llms.txt`](/manual/llms.txt)** — machine-readable metadata for tooling and AI agents

## Chapters

1. [Introduction & Quick Start](/manual/overview/chapters/01-introduction.html)
2. [Ecosystem Architecture & Boundaries](/manual/overview/chapters/02-architecture.html)
3. [`sorane-trust` v0.2.1 API Reference](/manual/trust/chapters/03-api-trust.html)
4. [`sorane-pdf` v0.2.0 API Reference](/manual/pdf/chapters/04-api-pdf.html)
5. [`sorane-xml` v1.3.0 API Reference](/manual/xml/chapters/05-api-xml.html)
6. [`sorane-gov` v0.1.0 API Reference](/manual/gov/chapters/06-api-gov.html)
7. [Publishing, Identity, Delivery & Workbench](/manual/publishing-and-services/chapters/07-publishing-and-services.html)

## Source & Rebuild

Sources live in [sorane-dev/sorane (`docs/manual/`)](https://github.com/sorane-dev/sorane/tree/main/docs/manual). Run `./scripts/build-manual.sh dist/manual` in `sorane-dev/sorane` to regenerate all HTML, PDF/A-3b + PDF/UA-1, and EPUB 3.3 outputs deterministically.
