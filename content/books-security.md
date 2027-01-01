---
type: article
title: AI-Driven Secure-by-Design Architecture & Engineering
description: Canonical English A5 technical book with synchronized Japanese edition (SORANE-SEC-BOOK, First Edition). Bridges the gap from PoC / Vibe Coding to production operations by closing the loop with conventions and deterministic verifiers as an engineering process.
profile: sorane-okf/0.1
publication:
  code: SORANE-SEC-BOOK
  version: "1.0"
  status: published
  tlp: CLEAR
  scope: Technical Book · First Edition (EN / JA)
  subtitle: AI駆動型セキュア設計・開発
  subtitle_lang: ja
  summary: >-
    A practical technical book for architects and tech leads, structured with foundation sidebars, attack walkthroughs, exercise solutions, a 106-term glossary, and a 2-column back-of-book index so university students can also read front-to-back. Published in English as the canonical edition (/books/security/) alongside the synchronized Japanese edition (/books/security/ja/). Moving from a vibe-coded PoC to sustainably operated production software requires more than trusting an LLM—closing the loop with conventions, type systems, negative tests, fuzzers, and CI/CD gates turns secure engineering into a repeatable process.
  notice: >-
    First Edition (2027-01 / TLP:CLEAR): O'Reilly-grade A5 technical book (148mm × 210mm) — English canonical edition (191 pages) and Japanese edition (245 pages) — featuring a bespoke copperplate owl cover, formal title page, spread running headers, dotted-leader TOC, 4 Parts (Chapters 0–11), Appendices A–E (40-item checklist, 12 exercise solutions, templates, parameter baselines, 106-term glossary), 2-column index, and back-matter colophon.
  primary_cta:
    label: Read Online (English)
    href: /books/security/toc.html
    format: WebPub
  secondary_ctas:
    - label: Japanese Edition (日本語版)
      href: /books/security/ja/toc.html
      format: WebPub · JA
    - label: Download PDF (EN)
      href: /books/security/sorane-security-textbook.pdf
      format: PDF/A-3b + UA-1
    - label: Download EPUB (EN)
      href: /books/security/sorane-security-textbook.epub
      format: EPUB 3.3
  editions:
    - group: First Edition (English Canonical)
      title: Online HTML Edition & Table of Contents
      href: /books/security/toc.html
      format: WebPub · English
      badge: Canonical
      description: Multi-chapter English WebPub HTML book compiled with sorane-render --spec-suite and DADS v2.1 design tokens.
    - group: First Edition (English Canonical)
      title: Tagged Archival PDF Edition (EN)
      href: /books/security/sorane-security-textbook.pdf
      format: PDF/A-3b + UA-1
      description: Deterministic accessible A5 PDF (191 pages, 0 missing glyphs) compiled via sorane-typeset with full-bleed cover, spread headers, 2-column A–Z index, and embedded spec-ir.json.
    - group: First Edition (English Canonical)
      title: Deterministic Ebook Edition (EN)
      href: /books/security/sorane-security-textbook.epub
      format: EPUB 3.3
      description: Reflowable English EPUB 3.3 edition with embedded full-bleed cover image for offline reading on tablets and e-readers.
    - group: First Edition (第 1 版 · 日本語版)
      title: Online HTML Edition & Table of Contents (JA)
      href: /books/security/ja/toc.html
      format: WebPub · Japanese
      badge: JA Edition
      description: Synchronized Japanese WebPub HTML edition compiled with sorane-render --spec-suite and DADS v2.1 design tokens.
    - group: First Edition (第 1 版 · 日本語版)
      title: Tagged Archival PDF Edition (JA)
      href: /books/security/ja/sorane-security-textbook.pdf
      format: PDF/A-3b + UA-1
      description: Deterministic accessible Japanese A5 PDF (245 pages, 0 missing glyphs) compiled via sorane-typeset with full-bleed cover, spread headers, 2-column index, and embedded spec-ir.json.
    - group: First Edition (第 1 版 · 日本語版)
      title: Deterministic Ebook Edition (JA)
      href: /books/security/ja/sorane-security-textbook.epub
      format: EPUB 3.3
      description: Reflowable Japanese EPUB 3.3 edition with embedded full-bleed cover image for offline reading on tablets and e-readers.
  chapters:
    - number: "00"
      part: Front Matter
      title: Cover & Title Page
      href: /books/security/front-matter/chapters/00-cover.html
      summary: Full-bleed A5 book cover featuring a bespoke copperplate owl engraving, followed by the formal monochrome title page.
      secondary_links:
        - label: Title Page
          href: /books/security/front-matter/chapters/00-title-page.html
        - label: JA
          href: /books/security/ja/front-matter/chapters/00-cover.html
    - number: "00"
      part: Preface
      title: Chapter 0. Crossing the PoC Chasm Toward Operable Secure Engineering
      href: /books/security/preface/chapters/00-preface.html
      summary: "Why vibe-coded PoCs stall before production operations, four structural reasons AI doesn't write secure code by default, closing the loop with conventions and deterministic verifiers, and the 4-Part / 11-Chapter + Appendices A–E lifecycle map."
      secondary_links:
        - label: JA
          href: /books/security/ja/preface/chapters/00-preface.html
    - number: "01"
      part: Part I · Architecture
      title: Chapter 1. Threat Modeling, Conformance Tiers, and Shared Responsibility
      href: /books/security/part1-architecture/chapters/01-threat-modeling-and-governance.html
      summary: "Three foundational principles, 60-minute trust-bounded DFD & STRIDE, Conformance Tiers (Tier 1–3), verifiable RFP requirements, shared responsibility, outsourcing Dev/Ops continuity contracts, waivers, and ADRs."
      secondary_links:
        - label: JA
          href: /books/security/ja/part1-architecture/chapters/01-threat-modeling-and-governance.html
    - number: "02"
      part: Part I · Architecture
      title: Chapter 2. Data Lifecycle, Privacy, and Multi-Tenant Architecture
      href: /books/security/part1-architecture/chapters/02-data-lifecycle-and-multitenancy.html
      summary: Zero-Upload trade-offs, code-enforced TLP 2.0 & retention, crypto-shredding traps (search/DWH/cache/audit logs), and Pool+RLS vs. Bridge vs. Silo multi-tenant isolation.
      secondary_links:
        - label: JA
          href: /books/security/ja/part1-architecture/chapters/02-data-lifecycle-and-multitenancy.html
    - number: "03"
      part: Part I · Architecture
      title: Chapter 3. Authentication, Sessions, Tokens, and Authorization Architecture
      href: /books/security/part1-architecture/chapters/03-authn-sessions-tokens-and-authz.html
      summary: "Passkeys vs. AitM phishing, why omnipotent bearer tokens fail (6 anti-patterns & 5 principles: BFF+cookies, strict jwtVerify, DPoP/mTLS, RFC 8693 Token Exchange, PKCE), ZSP/JIT, atomic authz predicates & negative matrix."
      secondary_links:
        - label: JA
          href: /books/security/ja/part1-architecture/chapters/03-authn-sessions-tokens-and-authz.html
    - number: "04"
      part: Part I · Architecture
      title: Chapter 4. Cloud Boundaries, Network Isolation, Execution Sandboxes, and Secrets Management
      href: /books/security/part1-architecture/chapters/04-cloud-network-isolation-and-secrets.html
      summary: Zero Trust VPC/Private Endpoints/mTLS, default-deny egress allowlisting, Workload Identity (OIDC/SPIFFE) & legacy fallbacks, Secret Manager & SecretString redaction, Wasm/Container/MicroVM/TEE isolation, and IaC/CTEM drift gates.
      secondary_links:
        - label: JA
          href: /books/security/ja/part1-architecture/chapters/04-cloud-network-isolation-and-secrets.html
    - number: "05"
      part: Part II · Engineering
      title: Chapter 5. Web, API, and Modern Secure Coding Practices
      href: /books/security/part2-engineering/chapters/05-web-api-and-secure-coding.html
      summary: "Data/instruction separation (SQLi, dynamic ORDER BY, OS exec), SOP/CORS/CSRF/XSS/Trusted Types/Strict-CSP/SRI, Mass Assignment, SSRF & DNS rebinding, ReDoS, idempotency, Rust Sans-IO/bounded parsers/CDR + TS/Go matrix."
      secondary_links:
        - label: JA
          href: /books/security/ja/part2-engineering/chapters/05-web-api-and-secure-coding.html
    - number: "06"
      part: Part II · Engineering
      title: Chapter 6. Cryptography, Crypto-Agility, and Post-Quantum (PQC) Migration
      href: /books/security/part2-engineering/chapters/06-crypto-agility-and-pqc.html
      summary: "AEAD + AD & nonce discipline, Argon2id/HKDF & CSPRNG, HNDL vs. TNFL, four agility principles (no hardcoding, no dual-wrap, Integrity vs. Trust types, PQC diversity: ML-KEM/HQC/ML-DSA/SLH-DSA/FN-DSA/On-Ramp & NIST IR 8547), legacy migration (3-stage password hashes, variable envelopes, blind indexes, RFC 4998/B-LTA), and 3-layer CBOM."
      secondary_links:
        - label: JA
          href: /books/security/ja/part2-engineering/chapters/06-crypto-agility-and-pqc.html
    - number: "07"
      part: Part II · Engineering
      title: "Chapter 7. Verification Loops and Test Engineering: Fuzzing, Contract Tests, and Zero Bypass"
      href: /books/security/part2-engineering/chapters/07-verification-fuzzing-and-zero-bypass.html
      summary: "3-tier verification pyramid, cargo-fuzz & fast-check property testing, JSON Schema contract testing, formal verification (Lean 4/TLA+/Kani) sweet spots & limits, flaky-test determinism, DI zero-bypass roots, AI test-weakening guards & mutation testing."
      secondary_links:
        - label: JA
          href: /books/security/ja/part2-engineering/chapters/07-verification-fuzzing-and-zero-bypass.html
    - number: "08"
      part: Part III · Supply Chain & AI
      title: Chapter 8. Software Supply-Chain Defense and Reproducible Builds
      href: /books/security/part3-supply-chain-and-ai/chapters/08-supply-chain-and-reproducible-builds.html
      summary: "4-stage supply-chain threat model, 40-char SHA pinning, pull_request_target defense, OIDC Trusted Publishing, dependency cooldown, cargo deny & expiring waivers, reproducible builds, SLSA L3 observer, 4 SBOM/CBOM anti-patterns, & PQC release signing."
      secondary_links:
        - label: JA
          href: /books/security/ja/part3-supply-chain-and-ai/chapters/08-supply-chain-and-reproducible-builds.html
    - number: "09"
      part: Part III · Supply Chain & AI
      title: Chapter 9. Governing AI-Driven Development and Securing Agentic AI Systems
      href: /books/security/part3-supply-chain-and-ai/chapters/09-ai-dev-governance-and-agentic-security.html
      summary: "AI-for-Dev (AGENTS.md, isolated workspaces, ZDR/TLP, 4-tier model tiering & token-cost caps, HITL) separated from Product Agentic AI (Prompt Injection limits, RAG pre-retrieval ACLs, OWASP ASI01–ASI10 5-layer defense, MCP re-validation, tool poisoning, AI BOM, A2A downscoping)."
      secondary_links:
        - label: JA
          href: /books/security/ja/part3-supply-chain-and-ai/chapters/09-ai-dev-governance-and-agentic-security.html
    - number: "10"
      part: Part IV · Operations & Synthesis
      title: Chapter 10. Observability, Detection, Machine-Speed Remediation, and Resilience
      href: /books/security/part4-operations-and-synthesis/chapters/10-observability-detection-remediation-and-resilience.html
      summary: "Allowlisted JSON audit logs & cross-account WORM, Sigma detections & alert-fatigue rules, negative-probe smoke tests & rollback, RBVM (CVSS/KEV/EPSS/SSVC & CISA BOD 26-04), forensic triage, 6-step AI remediation, verified FEEL table, Kill Switches, immutable backups & PSIRT/CRA/VEX."
      secondary_links:
        - label: JA
          href: /books/security/ja/part4-operations-and-synthesis/chapters/10-observability-detection-remediation-and-resilience.html
    - number: "11"
      part: Part IV · Operations & Synthesis
      title: Chapter 11. End-to-End Case Study, Architecture Decisions (ADR), and Governance
      href: /books/security/part4-operations-and-synthesis/chapters/11-end-to-end-case-study-and-adr.html
      summary: "End-to-end Zones A–E synthesis, 10-chapter verifier matrix, 6 trade-offs, ADR-0007 example, waivers, blameless postmortems, international standards crosswalk, Security FinOps & Denial of Wallet defense, capstone exercise, and afterword."
      secondary_links:
        - label: JA
          href: /books/security/ja/part4-operations-and-synthesis/chapters/11-end-to-end-case-study-and-adr.html
    - number: "A"
      part: Appendix
      title: Appendix A. Vendor Design Review & Acceptance Master Checklist
      href: /books/security/appendix/chapters/90-vendor-review-checklist.html
      summary: "8-phase, 40-item master acceptance checklist aligned with Chapters 1–11 plus Tier-aware reading guide and international standards cross-reference (NIST, IETF RFC, OWASP, SLSA, CycloneDX, EU CRA/GDPR)."
      secondary_links:
        - label: JA
          href: /books/security/ja/appendix/chapters/90-vendor-review-checklist.html
    - number: "B"
      part: Appendix
      title: Appendix B. Solutions & Commentary for All Chapter Exercises
      href: /books/security/appendix/chapters/91-exercise-solutions.html
      summary: "Reference answers, pitfalls, and review criteria for all 12 exercises across Chapters 0–11."
      secondary_links:
        - label: JA
          href: /books/security/ja/appendix/chapters/91-exercise-solutions.html
    - number: "C"
      part: Appendix
      title: Appendix C. Ready-to-Use Templates
      href: /books/security/appendix/chapters/92-ready-to-use-templates.html
      summary: Copy-pasteable AGENTS.md, SHA-pinned GitHub Actions security CI, TypeScript negative authz matrix, Rust Sans-IO/fuzz harness, security ADR, and expiring Waiver YAML.
      secondary_links:
        - label: JA
          href: /books/security/ja/appendix/chapters/92-ready-to-use-templates.html
    - number: "D"
      part: Appendix
      title: Appendix D. Recommended Technical Parameter Baselines
      href: /books/security/appendix/chapters/93-parameter-baseline.html
      summary: "Self-contained baselines: AuthN/token TTLs (D.1), Crypto/TLS/PQC suites (D.2), and parser/supply-chain/RBVM/operations limits (D.3)."
      secondary_links:
        - label: JA
          href: /books/security/ja/appendix/chapters/93-parameter-baseline.html
    - number: "E"
      part: Appendix
      title: Appendix E. Glossary & Attack Quick Reference
      href: /books/security/appendix/chapters/94-glossary.html
      summary: "106-term categorized quick-reference glossary organized alphabetically across six categories for offline PDF/EPUB and study-group lookup."
      secondary_links:
        - label: JA
          href: /books/security/ja/appendix/chapters/94-glossary.html
    - number: "IDX"
      part: Back Matter
      title: Index & Colophon
      href: /books/security/back-matter/chapters/95-index.html
      summary: "2-column A–Z print & HTML back-of-book index with direct PDF page numbers, followed by the colophon."
      secondary_links:
        - label: Colophon
          href: /books/security/back-matter/chapters/99-colophon.html
        - label: JA
          href: /books/security/ja/back-matter/chapters/95-index.html
  artifacts:
    - label: llms-full.txt (EN)
      href: /books/security/llms-full.txt
      format: Text
      description: Full consolidated English plain-text book for feeding into AI coding agents as design and review context.
    - label: llms-full.txt (JA)
      href: /books/security/ja/llms-full.txt
      format: Text
      description: Full consolidated Japanese plain-text book for feeding into AI coding agents.
    - label: FEEL Decision Verification (EN)
      href: /books/security/decisions-verification.json
      format: JSON
      description: Formal verification results for Chapter 10 triage decision table (zero overlaps, zero gaps, 11/11 test-case parity).
    - label: Specification IR (EN)
      href: /books/security/spec-ir.json
      format: JSON
      description: Structured English book metadata and chapter index.
    - label: Accessibility & Spec Lint (EN)
      href: /books/security/lint.sarif
      format: SARIF 2.1.0
      description: Zero-warning gov-accessible lint report.
---

## Related Resources

- **[All Sorane Books](/books.html)** — Browse Sorane books published under `/books/`.
- **[AI-Driven Secure-by-Design Guidelines (`SORANE-SEC-GL`)](/security.html)** — Normative requirements (`SEC-*`), deliverables (`DLV-01..23`), and concrete parameter sheet.
- **[Sorane Ecosystem Architecture (`SORANE-ARCH`)](/architecture.html)** — Four-layer topology, Conformance Tiers, and trust boundaries.
- **[Sorane Coding & Engineering Practice (`SORANE-CODE`)](/coding-practice.html)** — Enforceable Rust, Web/Wasm/Workers, fuzzing, CI, and `AGENTS.md` standards.

## Source & Rebuild

Sources live in [sorane-dev/sorane (`docs/textbook/` & `docs/textbook/ja/`)](https://github.com/sorane-dev/sorane/tree/main/docs/textbook). Run `./scripts/build-textbook.sh dist/textbook` (`DOC_LANG=all`) in `sorane-dev/sorane` to deterministically regenerate both English and Japanese editions (HTML, PDF/A-3b + UA-1, EPUB 3.3, `llms-full.txt`, FEEL verification, and SARIF lint reports).
