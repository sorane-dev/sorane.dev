# Security Policy

## Supported Versions

This repository powers the live <https://sorane.dev> site built from `main`.

## Reporting a Vulnerability

**Do not open public GitHub issues for suspected security vulnerabilities.**

Report vulnerabilities privately via:

- **GitHub Security Advisories (preferred):** <https://github.com/sorane-dev/sorane.dev/security/advisories/new>
- **Direct contact:** `security@sorane.dev` (see also `https://sorane.dev/.well-known/security.txt`)

Please include affected URL/page, reproduction steps, and expected security boundary (Strict-CSP, HSTS, SHA-384 SRI, or Wasm viewer isolation).

## Response & Disclosure Timeline

- Acknowledgement target: **3 business days**.
- Actively exploited vulnerabilities follow the Sorane EU CRA workflow (**24h** early warning / **72h** notification / **14d** final report) with CSAF 2.0 / OpenVEX publication.

## Supply Chain & Verification

All upstream source checkouts and GitHub Actions are pinned to 40-character commit SHAs. Deployments use SLSA Build L3 observer provenance and post-deploy byte verification (`cmp -s`).
