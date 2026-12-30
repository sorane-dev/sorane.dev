---
type: article
title: AI-Driven Secure-by-Design Guidelines & Slide Deck
description: Internal normative secure-by-design architecture and engineering guidelines (SORANE-SEC-GL) for the Sorane project, referencing Japan's Digital Agency DS series and US/UK/EU standards, with an interactive 25-slide visual deck.
profile: sorane-okf/0.1
---

**<span lang="ja">AI駆動型セキュア設計・開発ガイドライン</span> / AI-Driven Secure-by-Design Architecture & Engineering Guidelines (`SORANE-SEC-GL`)** is the **internal normative guideline (`Normative`)** for the Sorane project (`sorane-dev` repositories). It references Japan's Digital Agency DS series (`DS-200`–`DS-222`, `DS-310`, `DS-511`/`DS-512`, `DS-920`) alongside US, UK, and EU standards (NIST, CISA, NCSC, ENISA, EU CRA, OWASP, SLSA), and is published externally as an **informative reference guideline (`Informative`)**.

> **Status (`0.1.0-draft` / `TLP:CLEAR`)**: Pre-publication review draft with `DRAFT` watermark. It is **not** an official government standard.

## Slide Deck (Visual Summary)

- **[Interactive Web Slide Deck (`/security/slides/`)](/security/slides/)** — Strict-CSP, 16:9 DADS-styled deck of 25 slides (keyboard navigation, overview grid `G`, fullscreen `F`)
- **[16:9 PDF Slide Deck (`/security/slides/sorane-security-slides.pdf`)](/security/slides/sorane-security-slides.pdf)** — widescreen PDF/A-3b + PDF/UA-1 edition

## Full Guideline Editions

- **[Online HTML Guideline & Table of Contents (`/security/toc.html`)](/security/toc.html)** (Japanese, multi-chapter WebPub)
- **[PDF/A-3b + PDF/UA-1 Edition (`/security/sorane-security-standard.pdf`)](/security/sorane-security-standard.pdf)** — tagged deterministic PDF with embedded `spec-ir.json`
- **[EPUB 3.3 Edition (`/security/sorane-security-standard.epub`)](/security/sorane-security-standard.epub)** — deterministic ebook edition

## Machine-Readable Artifacts

- **[Specification IR (`/security/spec-ir.json`)](/security/spec-ir.json)** · **[Dependency Graph (`/security/spec-graph.svg`)](/security/spec-graph.svg)**
- **[FEEL Decision Table Verification (`/security/decisions-verification.json`)](/security/decisions-verification.json)** · **[Lint SARIF 2.1.0 (`/security/lint.sarif`)](/security/lint.sarif)**
- **[`llms.txt`](/security/llms.txt)** · **[`llms-full.txt`](/security/llms-full.txt)**

## Chapters

0. [Cover & Document Control](/security/front-matter/chapters/00-cover.html) · [Preface](/security/preface/chapters/00-preface.html)
1. [Principles & Threat Model](/security/foundations/chapters/01-philosophy-and-threat-model.html)
2. [Data Minimization, Classification & Retention](/security/foundations/chapters/02-data-management-and-minimization.html)
3. [Secure System Building, Identity & Resilience](/security/engineering/chapters/03-secure-system-building.html)
4. [Secure Coding Standard](/security/engineering/chapters/04-secure-coding-standard.html)
5. [AI-Agile Vulnerability Remediation](/security/ai-defense/chapters/05-ai-agile-remediation.html)
6. [Agentic AI Security & Governance](/security/ai-defense/chapters/06-agentic-ai-security.html)
7. [Supply Chain Security](/security/supply-chain-crypto/chapters/07-supply-chain-security.html)
8. [Crypto-Agility & PQC Principles](/security/supply-chain-crypto/chapters/08-pqc-and-crypto-agility.html)
9. [Governance, Deliverables, Master Requirements & References](/security/governance/chapters/09-governance-conformance-and-references.html)
- [Appendix A: Standards Comparison & Conformance](/security/appendices/chapters/appendix-a-standards-and-comparison.html)
- [Appendix B: Technical Parameter Sheet (`2026.12`)](/security/appendices/chapters/appendix-b-parameter-sheet.html)

## Source & Rebuild

Sources live in [sorane-dev/sorane (`docs/security/`)](https://github.com/sorane-dev/sorane/tree/main/docs/security). Run `./scripts/build-security-standard.sh dist/security-standard` in `sorane-dev/sorane` to regenerate the full guideline (WebPub, PDF/A-3b + UA-1, EPUB 3.3, SARIF, FEEL verification) and the 25-slide deck.
