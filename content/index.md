---
type: index
title: Sorane
description: Sorane is an open-source project building tools for working with documents, publishing on the web, and making public information easier to find.
profile: sorane-okf/0.1
---

## Projects

### Applications

- **[soraneDocs](https://github.com/sorane-dev/docs)**\
  An experimental document editor for the web and desktop. Powered by [ibisOffice](https://github.com/ibisjp/ibis-office).\
  [Open the web app](https://docs.sorane.dev/) · [Downloads](apps.html) · [Sample documents](samples.html)
- **[soraneSend](https://github.com/sorane-dev/send)**\
  A prototype for decentralized, encrypted document delivery.\
  [Project site](https://send.sorane.dev/)
- **[Mikaki](https://github.com/sorane-dev/mikaki)**\
  An experimental identity service for passkey sign-in and OpenID Connect.

### Publishing tools

- **[Sorane Stack Manual & API Reference](manual.html)**\
  Multi-format documentation for the pure-Rust Sorane Stack (HTML, PDF/A-3b + PDF/UA-1, EPUB 3.3, and `spec-ir.json`), built with `sorane-mark` and `sorane-typeset`.
- **[AI-Driven Secure-by-Design Guidelines & Slide Deck](security.html)**\
  Internal normative security guidelines (`SORANE-SEC-GL`) for the Sorane project referencing Digital Agency DS series and US/UK/EU standards, with an interactive 25-slide visual deck, PDF/A-3b + UA-1, EPUB 3.3, and machine-readable artifacts.
- **[AI-Driven Secure-by-Design Architecture & Engineering (`/books/security/`, EN / JA)](/books/security/)**\
  Practical technical book (`SORANE-SEC-BOOK`) on bridging PoC / Vibe Coding to production operations via closed-loop verification — English canonical (191 pages) & Japanese edition (245 pages) (`sorane-typeset` PDF/A-3b + UA-1, EPUB 3.3, and `llms-full.txt`). [All Sorane Books](/books.html)
- **[soraneSites](https://github.com/sorane-dev/sites)**\
  A static site generator that publishes Markdown as searchable sites and reusable data.\
  [About soraneSites](sites.html)
- **[soraneMark](https://github.com/sorane-dev/mark)**\
  A Rust and WebAssembly Markdown renderer with Japanese ruby, diagrams, and structured data previews.
- **[soraneTypeset](https://github.com/sorane-dev/typeset)**\
  A deterministic pure-Rust CSS Paged Media typesetting, PDF/A-3, PDF/UA-1, and EPUB 3.3 engine.
- **[sorane-font](https://github.com/sorane-dev/font)**\
  A Rust tool for generating WOFF2 subsets from page text, including ruby and Unicode variation sequences.
- **[sorane-okfc](https://github.com/sorane-dev/okfc)**\
  A Rust library and CLI for reading and searching Open Knowledge Format containers.

### Core libraries

- **[sorane-trust](https://github.com/sorane-dev/trust)**\
  Clean-room, Sans-IO X.509, PKI path validation, CAdES B-LT/LTA, RFC 3161, eIDAS TLv6/LoTE, JAdES, C2PA/`COSE_Sign1`, and PQC.
- **[sorane-pdf](https://github.com/sorane-dev/pdf)**\
  Pure-Rust PDF inspection, Strict-CSP SVG rendering, security audit & CDR, PDF/A-3 embedding, PAdES, and `@sorane/pdf` Wasm.
- **[sorane-xml](https://github.com/sorane-dev/xml)** & **[sorane-gov](https://github.com/sorane-dev/xml/tree/main/crates/sorane-gov)**\
  XML security auditing, CDR, XSLT 1.0, XMLDSig/XAdES/ASiC, Japanese public-document formats, e-Gov filing, e-Tax/eLTAX, and Law API v2.

### Public information

- **[<span lang="ja">公文書ビューア</span>](/viewer-strict/)**\
  Preview XML, XTX, e-Gov ZIP, and PDF files and inspect their signatures in your browser. Documents are processed on your device.
- **[moji](https://github.com/sorane-dev/moji)**\
  A Japanese character search and glyph comparison project with tools for reviewing variants.\
  [Browse characters](https://moji.sorane.dev/)
- **[Government FAQ](https://github.com/sorane-dev/faq)**\
  A searchable collection of public FAQs from Japanese government agencies, with links to the original answers.\
  [Browse the FAQ](https://faq.sorane.dev/)
- **[Digital Priority Plan 2026](https://github.com/sorane-dev/pp2026)**\
  A reading site and structured data for Japan's 2026 digital policy plan.\
  [Read the plan](https://pp2026.sorane.dev/)
- **[PQC Migration Notes](https://github.com/sorane-dev/pqc)**\
  Japanese-language notes and source links for engineers planning a move to post-quantum cryptography.\
  [Read the notes](https://pqc.sorane.dev/)

## Contribute

Report a bug, suggest a correction, or propose a change in the relevant repository. The [full GitHub repository list](https://github.com/orgs/sorane-dev/repositories) includes supporting libraries, forks, and the [source for this site](https://github.com/sorane-dev/sorane.dev).

[Onboarding concierge (soraneSend)](https://send.sorane.dev/app/guide/#site=sorane.dev&owner=f58341fb716aa94e4bd0a3b6cdaa52bce46e0cdf3923936e1a039f685cd976c7) · [Project FAQ](faq.html) · [Private contact](contact.html) · [Licenses and attribution](license.html)
