import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const distDir = join(process.cwd(), "dist");
const cssPath = join(distDir, "assets", "main.css");
const cssHash = createHash("sha256").update(readFileSync(cssPath)).digest("hex").slice(0, 8);
const supportLinks = `<nav class="site-nav portfolio-nav" aria-label="製品サポート">
  <a href="/#プロダクト">プロダクト</a><a href="/faq.html">製品FAQ</a><a href="/contact.html">お問い合わせ</a>
</nav>`;
const faqPages = new Set(["faq-docs.html", "faq-send.html", "faq-sites.html"]);

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) {
      walk(full);
    } else if (entry.endsWith(".html")) {
      const html = readFileSync(full, "utf8");
      let updated = html
        .replaceAll('assets/main.css"', `assets/main.css?v=${cssHash}"`)
        .replace('<div class="site-header-end">', `<div class="site-header-end">${supportLinks}`);
      if (entry === "apps.html") {
        for (const id of ["デスクトップ版のダウンロード", "macos", "linux"]) {
          if (!updated.includes(`id="${id}"`)) throw new Error(`Missing download heading in apps.html: ${id}`);
        }
        updated = updated.replace("</head>", '<script type="module" src="/static/docs-releases.mjs"></script>\n</head>');
      }
      if (faqPages.has(entry)) {
        updated = updated.replace(
          "</main>",
          '<nav class="faq-next" aria-label="質問の案内"><a href="/faq.html">製品FAQ一覧</a> · <a href="/contact.html">解決しない場合はお問い合わせ</a></nav></main>',
        );
      }
      if (updated !== html) {
        writeFileSync(full, updated, "utf8");
      }
    }
  }
}

walk(distDir);

const entries = [...faqPages].flatMap((page) => {
  const html = readFileSync(join(distDir, page), "utf8");
  const structured = [...html.matchAll(/<script type="application\/ld\+json">([^<]*)<\/script>/g)]
    .map((script) => JSON.parse(script[1]))
    .find((data) => data["@type"] === "FAQPage");
  const anchors = [...html.matchAll(/<section class="faq" id="([a-z][a-z0-9-]*)">/g)].map((section) => section[1]);
  if (!structured?.mainEntity.length || anchors.length !== structured.mainEntity.length ||
      new Set(anchors).size !== anchors.length) {
    throw new Error(`Each question in ${page} must have a unique, stable ASCII anchor.`);
  }
  return structured.mainEntity.map((item, index) => ({
    product: structured.name.replace(/の質問$/, ""),
    question: item.name,
    answer: item.acceptedAnswer.text,
    url: new URL(`#${anchors[index]}`, structured.url).href,
    updated: structured.dateModified ?? "",
  }));
});

if (!existsSync(join(distDir, "okf", "units", "product-faq.okfc"))) {
  throw new Error("The product FAQ OKFC pack was not built.");
}
const out = join(distDir, "data");
mkdirSync(out, { recursive: true });
const version = createHash("sha256").update(JSON.stringify(entries)).digest("hex").slice(0, 12);
writeFileSync(join(out, "product-faq.json"), JSON.stringify({ version, entries }, null, 2) + "\n");
const csvCell = (value) => {
  const safe = /^[=+\-@\t\r\n]/.test(value) ? "'" + value : value;
  return `"${safe.replaceAll('"', '""')}"`;
};
const csv = entries.map((entry) => Object.values(entry).map(csvCell).join(","));
writeFileSync(join(out, "product-faq.csv"), ["製品,質問,回答,回答URL,更新日", ...csv].join("\r\n") + "\r\n");

const headersPath = join(distDir, "_headers");
const headers = readFileSync(headersPath, "utf8").replace(
  "Cache-Control: public, max-age=31536000, immutable",
  "Cache-Control: public, max-age=3600, must-revalidate",
);
writeFileSync(headersPath, headers, "utf8");
console.log(`[postbuild] fingerprinted main.css?v=${cssHash} and updated _headers`);
