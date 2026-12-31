---
type: article
title: AI-Driven Secure-by-Design Architecture & Engineering Textbook
description: Living Textbook in Japanese (SORANE-SEC-BOOK) grounded in SORANE-SEC-GL. Bridges the gap from PoC / Vibe Coding to production operations by closing the loop with conventions and deterministic verifiers as an engineering process.
profile: sorane-okf/0.1
publication:
  code: SORANE-SEC-BOOK
  version: 1.1.0
  status: living
  tlp: CLEAR
  scope: Living Textbook · Informative (JA)
  subtitle: AI駆動型セキュア設計・開発の教科書
  subtitle_lang: ja
  summary: >-
    A practical Living Textbook for architects and tech leads grounded in SORANE-SEC-GL (structured with foundation sidebars so university students can also read front-to-back). Moving from a Vibe-Coded PoC to sustainably operated production software requires more than trusting an LLM—closing the loop with conventions, type systems, negative tests, fuzzers, and CI/CD gates turns secure software engineering into a repeatable process.
  notice: >-
    Living Textbook (v1.1.0 / TLP:CLEAR): Redesigned as an O'Reilly-style A5 technical book (148mm × 210mm, 95 pages) with separate Cover & Colophon, larger visual typography, and cleaner running headers. Publishes Chapters 0–8 and Appendices A–C.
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
    - label: Parent Guideline (SEC-GL)
      href: /security.html
      format: Normative Ref
  editions:
    - group: Living Textbook (Full v1.1.0 · 日本語版)
      title: Online HTML Textbook & Table of Contents
      href: /books/security/toc.html
      format: WebPub · Japanese
      badge: Living v1.1.0
      description: Multi-chapter WebPub HTML textbook compiled with sorane-render --spec-suite and DADS v2.1 design tokens.
    - group: Living Textbook (Full v1.1.0 · 日本語版)
      title: Tagged Archival PDF Edition
      href: /books/security/sorane-security-textbook.pdf
      format: PDF/A-3b + UA-1
      description: Deterministic accessible PDF compiled via sorane-typeset with Noto Sans CJK JP typography and embedded spec-ir.json.
    - group: Living Textbook (Full v1.1.0 · 日本語版)
      title: Deterministic Ebook Edition
      href: /books/security/sorane-security-textbook.epub
      format: EPUB 3.3
      description: Reflowable EPUB 3.3 edition for offline reading on tablets and e-readers.
  chapters:
    - number: "00"
      part: Front Matter
      title: 表紙・書誌情報 (Cover & Document Control)
      href: /books/security/front-matter/chapters/00-cover.html
      summary: Clean A5 technical book cover, colophon, revision history, and build metadata.
      secondary_links:
        - label: Colophon
          href: /books/security/front-matter/chapters/00-colophon.html
    - number: "00"
      part: Preface
      title: 第0章 本書の使い方と AI 時代のセキュア開発の前提
      href: /books/security/preface/chapters/00-preface.html
      summary: Why Vibe-Coded PoCs stall before production operations, and how closing the loop with conventions and deterministic verifiers builds robust software as a process.
    - number: "01"
      part: Foundations
      title: 第1章 AI 時代の脅威モデルとセキュア・バイ・デザインの原則
      href: /books/security/foundations/chapters/01-threat-model-and-verifier-loop.html
      summary: Security Charter 3 principles, AGENTS.md + CI verifier loop, Conformance Tiers (Tier 1–3), trust-bounded DFD, and STRIDE matrix.
    - number: "02"
      part: Foundations
      title: 第2章 壊れないシステムアーキテクチャとデータ・認証・認可設計
      href: /books/security/foundations/chapters/02-secure-architecture-and-auth.html
      summary: Data minimization, TLP 2.0 classification, Crypto-Shredding, Passkeys/DPoP/ZSP, atomic authorization predicates, and negative authorization matrices.
    - number: "03"
      part: Implementation
      title: 第3章 モダン・セキュアコーディング実践 — 構造で脆弱性を封じる
      href: /books/security/implementation/chapters/03-modern-secure-coding.html
      summary: Compiler-enforced Rust invariants, Sans-IO, bounded parsers, CDR, Strict-CSP/SRI, SSRF/path/ReDoS guards, and 6 AI anti-patterns vs deterministic verifiers.
    - number: "04"
      part: Supply Chain & Crypto
      title: 第4章 暗号アジリティーと耐量子暗号（PQC）移行設計
      href: /books/security/supply-chain-crypto/chapters/04-crypto-agility-and-pqc.html
      summary: HNDL vs TNFL, profile-ID abstraction, banning classical co-wrapping, SignatureIntegrity vs TrustVerdict separation, zero-downtime rotation, and CBOM 3-stage sunset.
    - number: "05"
      part: Supply Chain & Crypto
      title: 第5章 サプライチェーン防衛と再現可能ビルド
      href: /books/security/supply-chain-crypto/chapters/05-supply-chain-and-ci.html
      summary: 40-char SHA pinning, OIDC Trusted Publishing, Gitleaks/zizmor/OSV/cargo deny gates, SLSA Build L3 independent observer, SBOM/CBOM/VEX, and PQC release signing.
    - number: "06"
      part: AI Governance
      title: 第6章 AI 駆動開発のガードレールとエージェント統治
      href: /books/security/ai-governance/chapters/06-ai-guardrails-and-governance.html
      summary: Enforceable AGENTS.md contracts, 5-layer defense for OWASP Agentic Top 10 (ASI01–ASI10), least-privilege MCP tool schemas, A2A auth, isolated forks, and Passkey HITL gates.
    - number: "07"
      part: Verification & Synthesis
      title: 第7章 敵対的テスト・ファジング・マシン速度の脆弱性対応
      href: /books/security/verification-and-synthesis/chapters/07-adversarial-testing-and-remediation.html
      summary: Adversarial fuzzing, test-first HITL/IdP substitutes (zero production bypass), post-deploy smoke rollback, 6-step AI remediation runbook, and formally verified FEEL decision table.
    - number: "08"
      part: Verification & Synthesis
      title: 第8章 総合ケーススタディ：セキュアシステムを一気通貫で設計する
      href: /books/security/verification-and-synthesis/chapters/08-end-to-end-case-study.html
      summary: Complete end-to-end platform architecture combining Conformance Tiers, zero-upload Wasm DFD, Sans-IO/CSP, PQC agility, SLSA L3, MCP governance, trade-off matrix, and ADRs.
    - number: "A"
      part: Appendix
      title: 付録 A 事業者向け設計レビュー・受入チェックリスト総覧
      href: /books/security/appendix/chapters/90-vendor-review-checklist.html
      summary: 6-phase, 30-item master acceptance checklist and cross-reference matrix to SORANE-SEC-GL, SORANE-ARCH, SORANE-CODE, Appendix B, and pqc.sorane.dev.
    - number: "B"
      part: Appendix
      title: 付録 B 全章 演習問題の解答・解説ガイド
      href: /books/security/appendix/chapters/91-exercise-solutions.html
      summary: Model answers, common pitfalls, and grading criteria for all 9 exercises across Chapters 0–8.
    - number: "C"
      part: Appendix
      title: 付録 C 明日から使える即戦力テンプレート集
      href: /books/security/appendix/chapters/92-ready-to-use-templates.html
      summary: Copy-pasteable AGENTS.md, SHA-pinned GitHub Actions security CI, TypeScript negative authz matrix, Rust Sans-IO/fuzz harness, security ADR, and expiring Waiver YAML.
  artifacts:
    - label: llms-full.txt
      href: /books/security/llms-full.txt
      format: Text
      description: Full consolidated plain-text textbook for feeding into AI coding agents as design and review context.
    - label: FEEL Decision Verification
      href: /books/security/decisions-verification.json
      format: JSON
      description: Formal verification results for Chapter 7 triage decision table (zero overlaps, zero gaps, test-case parity).
    - label: Specification IR
      href: /books/security/spec-ir.json
      format: JSON
      description: Structured textbook metadata and chapter index.
    - label: Accessibility & Spec Lint
      href: /books/security/lint.sarif
      format: SARIF 2.1.0
      description: Zero-warning gov-accessible lint report.
---

## Companion Normative Specifications

- **[All Sorane Books & Living Textbooks](/books.html)** — Browse the growing shelf of Sorane books published under `/books/`.
- **[AI-Driven Secure-by-Design Guidelines (`SORANE-SEC-GL`)](/security.html)** — Normative requirements (`SEC-*`), deliverables (`DLV-01..23`), and Appendix B concrete parameter sheet.
- **[Sorane Ecosystem Architecture (`SORANE-ARCH`)](/architecture.html)** — Four-layer topology, Conformance Tiers, and trust boundaries.
- **[Sorane Coding & Engineering Practice (`SORANE-CODE`)](/coding-practice.html)** — Enforceable Rust, Web/Wasm/Workers, fuzzing, CI, and `AGENTS.md` standards.

## Source & Rebuild

Sources live in [sorane-dev/sorane (`docs/textbook/`)](https://github.com/sorane-dev/sorane/tree/main/docs/textbook). Run `./scripts/build-textbook.sh dist/textbook` in `sorane-dev/sorane` to deterministically regenerate HTML, PDF/A-3b + UA-1, EPUB 3.3, `llms-full.txt`, and SARIF lint reports.
