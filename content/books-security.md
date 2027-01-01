---
type: article
title: AI-Driven Secure-by-Design Architecture & Engineering Textbook
description: Complete Japanese A5 technical book (SORANE-SEC-BOOK, First Edition). Bridges the gap from PoC / Vibe Coding to production operations by closing the loop with conventions and deterministic verifiers as an engineering process.
profile: sorane-okf/0.1
publication:
  code: SORANE-SEC-BOOK
  version: "1.0"
  status: published
  tlp: CLEAR
  scope: Technical Book · First Edition (JA)
  subtitle: AI駆動型セキュア設計・開発の教科書
  subtitle_lang: ja
  summary: >-
    A practical technical book for architects and tech leads, structured with foundation sidebars, attack walkthroughs, exercise solutions, a 106-term glossary, and a back-of-book index so university students can also read front-to-back. Moving from a Vibe-Coded PoC to sustainably operated production software requires more than trusting an LLM—closing the loop with conventions, type systems, negative tests, fuzzers, and CI/CD gates turns secure software engineering into a repeatable process.
  notice: >-
    First Edition (2027-01 / TLP:CLEAR): O'Reilly-grade A5 technical book (148mm × 210mm, 245 pages) with bespoke copperplate owl cover, formal title page, spread running headers, dotted-leader TOC, 4 Parts (Preface + Chapters 1–11), Appendices A–E (40-item checklist, 12 exercise solutions, templates, parameter baselines, 106-term glossary), 2-column index, and back-matter colophon.
  primary_cta:
    label: Read Online (日本語)
    href: /books/security/toc.html
    format: WebPub
  secondary_ctas:
    - label: Download PDF
      href: /books/security/sorane-security-textbook.pdf
      format: PDF/A-3b + UA-1
    - label: Download EPUB
      href: /books/security/sorane-security-textbook.epub
      format: EPUB 3.3
  editions:
    - group: First Edition (第 1 版 · 日本語版)
      title: Online HTML Edition & Table of Contents
      href: /books/security/toc.html
      format: WebPub · Japanese
      badge: 1st Edition
      description: Multi-chapter WebPub HTML book compiled with sorane-render --spec-suite and DADS v2.1 design tokens.
    - group: First Edition (第 1 版 · 日本語版)
      title: Tagged Archival PDF Edition
      href: /books/security/sorane-security-textbook.pdf
      format: PDF/A-3b + UA-1
      description: Deterministic accessible A5 PDF (245 pages, 0 missing glyphs) compiled via sorane-typeset with full-bleed cover, spread headers, 2-column index, and embedded spec-ir.json.
    - group: First Edition (第 1 版 · 日本語版)
      title: Deterministic Ebook Edition
      href: /books/security/sorane-security-textbook.epub
      format: EPUB 3.3
      description: Reflowable EPUB 3.3 edition with embedded full-bleed cover image for offline reading on tablets and e-readers.
  chapters:
    - number: "00"
      part: Front Matter
      title: 表紙・扉 (Cover & Title Page)
      href: /books/security/front-matter/chapters/00-cover.html
      summary: Full-bleed A5 book cover featuring a bespoke copperplate owl engraving, followed by the formal monochrome title page (中扉).
      secondary_links:
        - label: Title Page
          href: /books/security/front-matter/chapters/00-title-page.html
    - number: "00"
      part: Preface
      title: 第0章 PoC の壁を越え、運用できるセキュア開発へ
      href: /books/security/preface/chapters/00-preface.html
      summary: "Why Vibe-Coded PoCs stall before production operations, why AI knows security practices yet doesn't apply them by default (4 structural reasons), closing the loop with conventions and deterministic verifiers, and the 4-Part / 11-Chapter + Appendices A–E lifecycle map."
    - number: "01"
      part: Part I · Architecture
      title: 第1章 脅威モデリング、適合ティアと責任分界の設計
      href: /books/security/part1-architecture/chapters/01-threat-modeling-and-governance.html
      summary: "Security Charter 3 principles, 60-minute trust-bounded DFD & STRIDE, Conformance Tiers (Tier 1–3), verifiable RFP requirements, shared responsibility, buyer contracting & Dev/Ops continuity models, Waiver & ADR governance."
    - number: "02"
      part: Part I · Architecture
      title: 第2章 データライフサイクル、プライバシーとマルチテナント設計
      href: /books/security/part1-architecture/chapters/02-data-lifecycle-and-multitenancy.html
      summary: Zero-Upload trade-offs, code-enforced TLP 2.0 & TTL, Crypto-Shredding pitfalls (search/DWH/cache/audit logs), and Pool+RLS vs Bridge vs Silo multi-tenant isolation.
    - number: "03"
      part: Part I · Architecture
      title: 第3章 認証・セッション・認可のアーキテクチャ
      href: /books/security/part1-architecture/chapters/03-authn-sessions-tokens-and-authz.html
      summary: "Passkeys vs AitM phishing, why omnipotent Bearer tokens fail (6 antipatterns & 5 principles: BFF+Cookie, strict jwtVerify, DPoP/mTLS, RFC 8693 Token Exchange, PKCE), ZSP/JIT, atomic authz predicates & negative matrix."
    - number: "04"
      part: Part I · Architecture
      title: 第4章 クラウド・ネットワーク境界・実行隔離とシークレット管理
      href: /books/security/part1-architecture/chapters/04-cloud-network-isolation-and-secrets.html
      summary: Zero-trust VPC/Private Endpoint/mTLS, default-deny Egress allowlisting, Workload Identity (OIDC/SPIFFE), Secret Manager & SecretString redaction, Wasm/Container/MicroVM/TEE isolation, and IaC policy gates.
    - number: "05"
      part: Part II · Engineering
      title: 第5章 Web・API・モダンセキュアコーディング実践
      href: /books/security/part2-engineering/chapters/05-web-api-and-secure-coding.html
      summary: "Data/command separation (SQLi, dynamic ORDER BY, OS exec), SOP/CORS/CSRF/XSS/Trusted Types/Strict-CSP/SRI, Mass Assignment, SSRF & DNS Rebinding, ReDoS, idempotency, Rust Sans-IO/bounded parsers/CDR + TS/Go porting matrix."
    - number: "06"
      part: Part II · Engineering
      title: 第6章 暗号設計、暗号アジリティーと耐量子暗号（PQC）移行
      href: /books/security/part2-engineering/chapters/06-crypto-agility-and-pqc.html
      summary: "AEAD + AD binding & nonce discipline, Argon2id/HKDF & CSPRNG, HNDL vs TNFL, 4 crypto-agility principles (no hardcoding, AND vs OR co-wrapping ban, Integrity vs Trust types, PQC algorithm trade-offs: ML-KEM/HQC/ML-DSA/SLH-DSA/FN-DSA/On-Ramp & NIST IR 8547), legacy migration patterns (3-stage irreversible password hash re-hash wrapping, variable-length envelopes, blind indexes, RFC 4998 / B-LTA re-sealing), 3-layer CBOM synthesis & 3-stage sunset."
    - number: "07"
      part: Part II · Engineering
      title: 第7章 検証ループとテスト工学：ファジング、契約テスト、ゼロバイパス
      href: /books/security/part2-engineering/chapters/07-verification-fuzzing-and-zero-bypass.html
      summary: "3-tier verification pyramid, cargo-fuzz & fast-check property-based testing, JSON Schema contract testing, formal verification (Lean 4/TLA+/Kani) sweet spots & limits, flaky test determinism, DI composition roots (zero bypass), AI test-weakening defenses & mutation testing."
    - number: "08"
      part: Part III · Supply Chain & AI
      title: 第8章 ソフトウェアサプライチェーン防衛と再現可能ビルド
      href: /books/security/part3-supply-chain-and-ai/chapters/08-supply-chain-and-reproducible-builds.html
      summary: "4-stage supply-chain threat model, 40-char SHA pinning, pull_request_target script-injection defense, OIDC Trusted Publishing, dependency cooldown, cargo deny & expiring Waivers, reproducible builds, SLSA L3 Observer, SBOM/CBOM 4 anti-patterns (image scanning, 3-layer CBOM, VEX pairing, CI drift), & PQC signing."
    - number: "09"
      part: Part III · Supply Chain & AI
      title: 第9章 AI 駆動開発の統治と Agentic AI システムのセキュリティ
      href: /books/security/part3-supply-chain-and-ai/chapters/09-ai-dev-governance-and-agentic-security.html
      summary: "Separating AI-for-Dev (AGENTS.md, isolated workspaces, ZDR/TLP, model tiering & token cost FinOps, HITL) from Product Agentic AI (Prompt Injection limits, RAG pre-retrieval ACL & poisoning, OWASP ASI01–ASI10 5-layer defense, MCP handler re-verification, Tool Poisoning, AI BOM, A2A downscoping)."
    - number: "10"
      part: Part IV · Operations & Synthesis
      title: 第10章 観測性、異常検知、マシン速度の修復とレジリエンス
      href: /books/security/part4-operations-and-synthesis/chapters/10-observability-detection-remediation-and-resilience.html
      summary: "Allowlisted structured JSON audit logs & cross-account WORM, Sigma behavioral detection & alert-fatigue rules, negative-probe smoke tests & rollback, RBVM prioritization (CVSS/KEV/EPSS/SSVC & CISA BOD 26-04), forensic triage, 6-step AI remediation, 4-axis formally verified FEEL table, Kill Switches, immutable backups & PSIRT/CRA/VEX."
    - number: "11"
      part: Part IV · Operations & Synthesis
      title: 第11章 総合ケーススタディ、アーキテクチャ判断（ADR）とガバナンス
      href: /books/security/part4-operations-and-synthesis/chapters/11-end-to-end-case-study-and-adr.html
      summary: "End-to-end Zone A–E platform synthesis, 10-chapter verifier matrix, 6 architect trade-offs, complete ADR-0007 example, Waiver hygiene, blameless postmortems, regulatory crosswalk (DS/SSDF/SLSA/OWASP/CRA/GDPR), Security FinOps & Denial of Wallet defense, and Capstone Exercise 11.1."
    - number: "A"
      part: Appendix
      title: 付録 A 事業者向け設計レビュー・受入チェックリスト総覧
      href: /books/security/appendix/chapters/90-vendor-review-checklist.html
      summary: "8-phase, 40-item master acceptance checklist aligned 1-to-1 with Chapters 1–11 and cross-reference matrix to international & domestic primary standards (NIST, IETF RFC, OWASP, SLSA, CycloneDX, EU CRA/GDPR, Digital Agency DS series) and Appendix D parameter baselines."
    - number: "B"
      part: Appendix
      title: 付録 B 全章 演習問題の解答・解説ガイド
      href: /books/security/appendix/chapters/91-exercise-solutions.html
      summary: "Model answers, common pitfalls, and grading criteria for all 12 exercises across Chapters 0–11 (including Bearer token redesign, cloud/Egress/secrets, RAG ACL, and late-night incident/resilience exercises)."
    - number: "C"
      part: Appendix
      title: 付録 C 明日から使える即戦力テンプレート集
      href: /books/security/appendix/chapters/92-ready-to-use-templates.html
      summary: Copy-pasteable AGENTS.md, SHA-pinned GitHub Actions security CI, TypeScript negative authz matrix, Rust Sans-IO/fuzz harness, security ADR, and expiring Waiver YAML.
    - number: "D"
      part: Appendix
      title: 付録 D 推奨技術パラメータ基準シート
      href: /books/security/appendix/chapters/93-parameter-baseline.html
      summary: "Self-contained recommended technical parameter baselines: AuthN/token TTLs (D.1), Crypto/TLS/PQC suites (D.2), and parser/supply-chain/operations limits (D.3)."
    - number: "E"
      part: Appendix
      title: 付録 E 用語・攻撃手法クイックリファレンス
      href: /books/security/appendix/chapters/94-glossary.html
      summary: "106-term categorized quick-reference glossary (Attacks, AuthN/AuthZ, Web/API/Verification, Cloud/Data/Governance, Crypto/PQC, Supply Chain/AI/Operations) for offline PDF/EPUB and study-group lookup."
    - number: "IDX"
      part: Back Matter
      title: 索引 (Index)
      href: /books/security/back-matter/chapters/95-index.html
      summary: "2-column print & HTML back-of-book index covering 85 curated terms, attacks, protocols, and standards with direct PDF page numbers."
      secondary_links:
        - label: Colophon (奥付)
          href: /books/security/back-matter/chapters/99-colophon.html
  artifacts:
    - label: llms-full.txt
      href: /books/security/llms-full.txt
      format: Text
      description: Full consolidated plain-text textbook for feeding into AI coding agents as design and review context.
    - label: FEEL Decision Verification
      href: /books/security/decisions-verification.json
      format: JSON
      description: Formal verification results for Chapter 10 triage decision table (zero overlaps, zero gaps, test-case parity).
    - label: Specification IR
      href: /books/security/spec-ir.json
      format: JSON
      description: Structured textbook metadata and chapter index.
    - label: Accessibility & Spec Lint
      href: /books/security/lint.sarif
      format: SARIF 2.1.0
      description: Zero-warning gov-accessible lint report.
---

## Related Resources

- **[All Sorane Books & Living Textbooks](/books.html)** — Browse the growing shelf of Sorane books published under `/books/`.
- **[AI-Driven Secure-by-Design Guidelines (`SORANE-SEC-GL`)](/security.html)** — Normative requirements (`SEC-*`), deliverables (`DLV-01..23`), and Appendix B concrete parameter sheet.
- **[Sorane Ecosystem Architecture (`SORANE-ARCH`)](/architecture.html)** — Four-layer topology, Conformance Tiers, and trust boundaries.
- **[Sorane Coding & Engineering Practice (`SORANE-CODE`)](/coding-practice.html)** — Enforceable Rust, Web/Wasm/Workers, fuzzing, CI, and `AGENTS.md` standards.

## Source & Rebuild

Sources live in [sorane-dev/sorane (`docs/textbook/`)](https://github.com/sorane-dev/sorane/tree/main/docs/textbook). Run `./scripts/build-textbook.sh dist/textbook` in `sorane-dev/sorane` to deterministically regenerate HTML, PDF/A-3b + UA-1, EPUB 3.3, `llms-full.txt`, and SARIF lint reports.
