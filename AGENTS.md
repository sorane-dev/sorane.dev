# sorane.dev — agent instructions

This repository holds the **sorane.dev** open-source project directory and FAQ, built with [sorane-dev/sites](https://github.com/sorane-dev/sites) (`preset: okf-site`).

## Core workflow

1. Edit Markdown files under `content/` (use OKF `sorane-okf/0.3` for `type: faq`).
2. Run `npm run validate` and resolve any `severity: "error"` findings.
3. Run `npm run build` to generate `dist/`.
4. Deploy with `npm run deploy` (Cloudflare Pages project `sorane`, domain `sorane.dev`).
5. Never hand-edit `dist/`.
