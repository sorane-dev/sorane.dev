---
type: article
title: Official JSON Schemas & OpenAPI Contracts
description: Canonical Draft 2020-12 JSON Schemas and OpenAPI 3.1 contracts hosted at https://sorane.dev/schemas/ for sorane-mark, sorane-xml, and soraneSend.
profile: sorane-okf/0.1
publication:
  code: SORANE-SCHEMAS
  version: "1.0"
  status: stable
  tlp: CLEAR
  scope: Draft 2020-12 JSON Schema · OpenAPI 3.1 · SemVer Protected
  subtitle: Machine-Readable Validation Contracts at https://sorane.dev/schemas/
  summary: >-
    Official Draft 2020-12 JSON Schemas and OpenAPI 3.1 contracts published directly under https://sorane.dev/schemas/ with CORS enabled for editors (VS Code, Taplo, Even Better TOML), CI validators, and downstream tooling across sorane-mark, sorane-xml, and soraneSend.
  primary_cta:
    label: Machine-Readable Schema Index (JSON)
    href: /schemas/index.json
    format: JSON
  secondary_ctas:
    - label: Markdown Guide
      href: /mark.html
      format: SORANE-MARK-GUIDE
    - label: Stack Manual
      href: /manual.html
      format: SORANE-MANUAL
  editions:
    - group: sorane-mark Configuration & Spec-Suite Schemas
      title: sorane-mark.toml.schema.json
      href: /schemas/sorane-mark.toml.schema.json
      format: Draft 2020-12
      description: Repository and workspace configuration schema loaded by sorane-render, sorane-preview, and sorane-lsp.
    - group: sorane-mark Configuration & Spec-Suite Schemas
      title: spec-suite.toml.schema.json
      href: /schemas/spec-suite.toml.schema.json
      format: Draft 2020-12
      description: Multi-chapter specification suite manifest schema consumed by sorane-render --spec-suite.
    - group: sorane-mark Configuration & Spec-Suite Schemas
      title: options.schema.json
      href: /schemas/options.schema.json
      format: Draft 2020-12
      description: RenderOptions schema controlling themes, editions, glossary terms, targets, and extensions.
    - group: sorane-mark Configuration & Spec-Suite Schemas
      title: lint.schema.json
      href: /schemas/lint.schema.json
      format: Draft 2020-12
      description: Lint configuration and rule severity override schema for gov-accessible, agent-skill, madr, and standards profiles.
    - group: sorane-xml v1.x Official Output & Viewer Schemas
      title: gov-document.schema.json
      href: /schemas/gov-document.schema.json
      format: Draft 2020-12
      description: Unified structured intermediate representation (GovDocument) emitted by sorane-xml inspect and process_document.
    - group: sorane-xml v1.x Official Output & Viewer Schemas
      title: verification-report.schema.json
      href: /schemas/verification-report.schema.json
      format: Draft 2020-12
      description: XMLDSig/XAdES, PAdES/CMS PDF, and e-Gov ZIP cryptographic & PKI signature verification reports.
    - group: sorane-xml v1.x Official Output & Viewer Schemas
      title: ltv-evidence-bundle.schema.json
      href: /schemas/ltv-evidence-bundle.schema.json
      format: Draft 2020-12
      description: Zero-upload hash-only LTV upgrade request (LtvUpgradeRequest) and offline LTV evidence bundle (LtvEvidenceBundle v1).
    - group: sorane-xml v1.x Official Output & Viewer Schemas
      title: cdr-disarm-report.schema.json
      href: /schemas/cdr-disarm-report.schema.json
      format: Draft 2020-12
      description: Cryptographically bound Content Disarm and Reconstruction (CDR) report emitted by sorane-xml disarm.
    - group: sorane-xml v1.x Official Output & Viewer Schemas
      title: semantic-diff.schema.json
      href: /schemas/semantic-diff.schema.json
      format: Draft 2020-12
      description: Semantic XML diff report emitted by sorane-xml diff and diffXmlJson.
    - group: sorane-xml v1.x Official Output & Viewer Schemas
      title: xml-view.schema.json
      href: /schemas/xml-view.schema.json
      format: Draft 2020-12
      description: Declarative XML view definition schema (v1/v2) for sorane-xml FormatRegistry.
    - group: sorane-xml v1.x Official Output & Viewer Schemas
      title: xsl-catalog-manifest.schema.json
      href: /schemas/xsl-catalog-manifest.schema.json
      format: Draft 2020-12
      description: Same-origin SHA-384 SRI signed XSL and xml_view catalog manifest consumed by viewer-strict.
    - group: sorane-xml v1.x Official Output & Viewer Schemas
      title: font-bundle-manifest.schema.json
      href: /schemas/font-bundle-manifest.schema.json
      format: Draft 2020-12
      description: Same-origin SHA-384 SRI base-grouped WOFF2 font bundle manifest (co-locating IVS sequences) for viewer-strict.
    - group: soraneSend Protocol & Relay API Contracts
      title: delivery-protocol-v2.schema.json
      href: /schemas/delivery-protocol-v2.schema.json
      format: Draft 2020-12
      description: Distributed Document Delivery v2 protocol data models (EndpointManifest, DeliveryPayload, threads, social graph, PQC identifiers).
    - group: soraneSend Protocol & Relay API Contracts
      title: delivery-relay-v1.openapi.json
      href: /schemas/delivery-relay-v1.openapi.json
      format: OpenAPI 3.1
      description: soraneSend Distributed Document Delivery Relay HTTP API specification.
    - group: soraneSend Protocol & Relay API Contracts
      title: employment-v1.schema.json
      href: /schemas/employment-v1.schema.json
      format: Draft 2020-12
      description: Synthetic structured employment confirmation payload schema for soraneSend.
  artifacts:
    - label: Schema Catalog Index
      href: /schemas/index.json
      format: JSON
      description: Auto-generated index listing every hosted schema filename, canonical $id, title, and SHA-256 digest.
---

## Editor Integration

Add the directive at the top of `spec-suite.toml` or `sorane-mark.toml` to enable live validation and completion in Taplo / VS Code:

```toml
#:schema https://sorane.dev/schemas/spec-suite.toml.schema.json
```

All schemas under `/schemas/` are copied directly from their canonical upstream repositories (`sorane-dev/mark`, `sorane-dev/xml`, and `sorane-dev/send`) during site builds and validated as strict JSON.
