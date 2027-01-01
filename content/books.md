---
type: article
title: Sorane Books
description: Catalog of technical books published by the Sorane project in WebPub HTML, PDF/A-3b + PDF/UA-1, EPUB 3.3, and llms-full.txt formats (English & Japanese).
profile: sorane-okf/0.1
---

## Published Books

### [AI-Driven Secure-by-Design Architecture & Engineering (`SORANE-SEC-BOOK`)](/books/security/)

**<span lang="ja">AI駆動型セキュア設計・開発</span>** · First Edition (`EN` canonical & `JA` / `TLP:CLEAR`)

A self-contained practical book for architects and tech leads, structured with foundation sidebars, full exercise solutions, a 106-term glossary, and a 2-column back-of-book index so students and study groups can also read front-to-back. Shows how to move beyond vibe-coded PoCs into sustainably operated production software by closing the loop with conventions and deterministic verifiers.

- **[Book Overview & Chapter Index](/books/security/)**
- **English Canonical (`191 pages`)**: [Read Online (WebPub TOC)](/books/security/toc.html) · [PDF (`PDF/A-3b + UA-1`)](/books/security/sorane-security-textbook.pdf) · [EPUB 3.3](/books/security/sorane-security-textbook.epub) · [`llms-full.txt`](/books/security/llms-full.txt)
- **Japanese Edition (`245 pages`)**: [Read Online (日本語 TOC)](/books/security/ja/toc.html) · [PDF (`PDF/A-3b + UA-1`)](/books/security/ja/sorane-security-textbook.pdf) · [EPUB 3.3](/books/security/ja/sorane-security-textbook.epub) · [`llms-full.txt`](/books/security/ja/llms-full.txt)
- **[FEEL Verification JSON](/books/security/decisions-verification.json)**

## Publishing Stack

Every book under `/books/` is built deterministically from single-source Markdown via [`sorane-mark`](https://github.com/sorane-dev/mark) and [`sorane-typeset`](https://github.com/sorane-dev/typeset) (`MIT OR Apache-2.0`).
