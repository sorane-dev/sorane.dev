---
type: article
title: Sorane Layer 1 Cross-Service Integration Guides
description: End-to-end integration guides (SORANE-INTEGRATION) wiring mikaki Passkey/OIDC, sorane-sites OKFC portals, soraneSend E2EE delivery, sorane studio with Cloudflare Artifacts, and moji Bunsen fonts.
profile: sorane-okf/0.1
publication:
  code: SORANE-INTEGRATION
  version: 0.1.0-draft
  status: draft
  tlp: CLEAR
  scope: Subordinate to SORANE-ARCH · Layer 1–2 End-to-End Integration
  subtitle: Connecting mikaki, sites, send, sorane studio & moji
  summary: >-
    End-to-end architectural and protocol integration guides demonstrating how Layer 1 domain services (mikaki, sorane-sites, soraneSend, moji) and Layer 2 sorane studio / MCP compose into zero-upload, Passkey-approved, crypto-agile workflows.
  primary_cta:
    label: Read Online (HTML)
    href: /integration/toc.html
    format: WebPub
  secondary_ctas:
    - label: Download PDF
      href: /integration/sorane-integration.pdf
      format: PDF/A-3b + UA-1
    - label: Download EPUB
      href: /integration/sorane-integration.epub
      format: EPUB 3.3
    - label: Architecture (ARCH)
      href: /architecture.html
      format: SORANE-ARCH
  editions:
    - group: Integration Guide Editions
      title: Online HTML Guides & Table of Contents
      href: /integration/toc.html
      format: WebPub · English
      description: Multi-chapter WebPub HTML integration guides with end-to-end protocol flows and D2 diagrams.
    - group: Integration Guide Editions
      title: Tagged Archival PDF Edition
      href: /integration/sorane-integration.pdf
      format: PDF/A-3b + UA-1
      description: Deterministic accessible PDF with embedded spec-ir.json associated file.
    - group: Integration Guide Editions
      title: Deterministic Ebook Edition
      href: /integration/sorane-integration.epub
      format: EPUB 3.3
      description: Reflowable EPUB 3.3 edition for offline reading.
  chapters:
    - number: "01"
      part: Identity & Consent
      title: Unified Identity, DPoP & AuthZEN Consent with mikaki
      href: /integration/identity-consent/chapters/01-identity-and-consent-mikaki.html
      summary: Wiring mikaki Passkey/OIDC (AAL2+/AAL3), RFC 9700 + DPoP sender-constrained tokens, and AuthZEN human consent across send, Remote MCP, and Mode 3 Studio.
    - number: "02"
      part: Procedure Portal
      title: End-to-End Procedure Portal & AI FAQ Pipeline (sites → send)
      href: /integration/procedure-portal/chapters/02-procedure-portal-sites-to-send.html
      summary: ADR-0003 pipeline from sorane AI FAQ curation and sites OKFC generation through /.well-known/sorane-portal.json to send organizer signing and E2EE collection.
    - number: "03"
      part: Workbench & Fonts
      title: Three-Mode sorane studio, Cloudflare Artifacts, MCP & moji
      href: /integration/workbench-moji/chapters/03-studio-artifacts-and-moji.html
      summary: Composing Mode 1/2/3 sorane studio, env.ARTIFACTS isolated forks, Git Smart-HTTP, Sans-IO sorane mcp, and moji Bunsen fonts / IVS audit handoff.
  artifacts:
    - label: Specification IR
      href: /integration/spec-ir.json
      format: JSON
      description: Structured integration requirements (11 INT-* IDs) and parent traceability.
    - label: Dependency Graph
      href: /integration/spec-graph.svg
      format: SVG
      description: Visual dependency map of integration requirements.
    - label: Accessibility & Spec Lint
      href: /integration/lint.sarif
      format: SARIF 2.1.0
      description: Zero-warning gov-accessible lint report.
    - label: llms-full.txt
      href: /integration/llms-full.txt
      format: Text
      description: Consolidated plain-text integration guides for AI agents.
---

## Source & Rebuild

Sources live in [sorane-dev/sorane (`docs/integration/`)](https://github.com/sorane-dev/sorane/tree/main/docs/integration). Run `./scripts/build-integration.sh dist/integration` in `sorane-dev/sorane` to regenerate all HTML, PDF/A-3b + UA-1, EPUB 3.3, SARIF, and IR outputs.
