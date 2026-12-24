import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, unlinkSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const distDir = join(process.cwd(), "dist");

// The 0.9.1 npm CLI looks for browser assets at the source checkout's path.
if (existsSync(join(distDir, "assets/search-index.json")) && !existsSync(join(distDir, "assets/search.mjs"))) {
  await import("tsx/esm");
  const { writeSearchServiceWorker } = await import("@sorane/search");
  const searchAssets = ["search.mjs", "webmcp.mjs", "webmcp.css", "ai-answer.mjs"];
  for (const filename of searchAssets) {
    const source = new URL(import.meta.resolve(`@sorane/search/assets/${filename}`));
    copyFileSync(source, join(distDir, "assets", filename));
  }
  const precache = [
    ...searchAssets.map((filename) => `assets/${filename}`),
    "assets/search-index.json",
    "assets/webmcp-content.json",
    "search.html",
  ].filter((filename) => existsSync(join(distDir, filename)));
  const version = createHash("sha256");
  for (const filename of precache) version.update(readFileSync(join(distDir, filename)));
  writeSearchServiceWorker(distDir, { precache, version: version.digest("hex").slice(0, 16) });
  console.log("[postbuild] emitted browser search assets and service worker from @sorane/search");
}

const cssPath = join(distDir, "assets", "main.css");
const cssHash = createHash("sha256").update(readFileSync(cssPath)).digest("hex").slice(0, 8);
const projectLinks = `<nav class="site-nav portfolio-nav" aria-label="Main navigation">
  <a href="/#projects">Projects</a><a href="/#contribute">Contribute</a><a href="https://github.com/sorane-dev">GitHub</a>
</nav>`;
const faqPages = new Map([
  ["faq-docs.html", "soraneDocs"],
  ["faq-send.html", "soraneSend"],
  ["faq-sites.html", "soraneSites"],
]);

function addFragmentAliases(html, heading, aliases) {
  return html.replace(heading, aliases.map((id) => `<span class="fragment-alias" id="${id}"></span>`).join("") + heading);
}

// Sites currently generates the private contact form in Japanese.
function localizeContact(html) {
  return html.replace(/<section class="sorane-contact">[\s\S]*?<\/section>/, (section) => {
    const formLabels = [
      ["<h2>問い合わせ</h2>", "<h2>Send a private message</h2>"],
      ["お名前（任意）", "Name (optional)"],
      ["返信先メールアドレス", "Reply email address"],
      ["<label>件名", "<label>Subject"],
      ["<label>お問い合わせ内容", "<label>Message"],
      ["上記の個人情報の取り扱いに同意します", "I agree to the use of my information as described above."],
      ["この欄は空欄にしてください", "Leave this field empty"],
      ["問い合わせを送信", "Send message"],
    ];
    const scriptLabels = [
      ["プレビューでは問い合わせを送信できません。", "The contact form is disabled in previews."],
      ["送信しています…", "Sending…"],
      ["送信回数の上限に達しました。時間をおいて再度お試しください。", "Too many submissions. Please wait and try again."],
      ["送信内容が変わっています。新しい問い合わせとしてもう一度送信してください。", "The message changed. Please submit it again as a new message."],
      ["入力内容と同意を確認してください。", "Check the required fields and consent box."],
      ["受付できませんでした。入力内容は残っています。もう一度お試しください。", "Your message could not be accepted. Your text is still in the form. Please try again."],
      ["問い合わせを受け付けました。受付番号：", "Message received. Receipt: "],
      ["通信を確認できませんでした。入力内容は残っています。もう一度送信すると同じ受付番号で確認できます。", "Could not confirm delivery. Your text is still in the form. Retry to verify using the same receipt number."],
    ];
    const localized = formLabels.reduce((output, [original, translated]) => output.replace(original, translated), section);
    return localized.replace(/contact-[a-f0-9]{16}\.js/, (filename) => {
      const previous = join(distDir, "assets", filename);
      const source = readFileSync(previous, "utf8");
      const script = scriptLabels.reduce((output, [original, translated]) => output.replace(original, translated), source);
      if (script === source) return filename;
      const hash = createHash("sha256").update(script).digest("hex").slice(0, 16);
      const localizedFilename = `contact-${hash}.js`;
      writeFileSync(join(distDir, "assets", localizedFilename), script);
      unlinkSync(previous);
      return localizedFilename;
    });
  });
}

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
        .replace('<div class="site-header-end">', `<div class="site-header-end">${projectLinks}`)
        .replace(/<form class="search-form">[\s\S]*?<\/form>/g, (form) => form
          .replaceAll("検索キーワード", "Search query")
          .replaceAll("キーワードで検索", "Search by keyword")
          .replaceAll("種別で絞り込み", "Filter by type")
          .replaceAll("生成元で絞り込み", "Filter by source")
          .replaceAll("検索", "Search"));
      if (entry === "index.html" && dir === distDir) {
        updated = addFragmentAliases(updated, '<h2 id="projects">', ["プロダクト"]);
        updated = addFragmentAliases(updated, '<h2 id="contribute">', ["製品についての質問"]);
      }
      if (entry === "apps.html") {
        for (const id of ["desktop-downloads", "macos", "linux"]) {
          if (!updated.includes(`id="${id}"`)) throw new Error(`Missing download heading in apps.html: ${id}`);
        }
        updated = addFragmentAliases(updated, '<h2 id="desktop-downloads">', ["デスクトップ版のダウンロード"]);
        updated = updated.replace("</head>", '<script type="module" src="/static/docs-releases.mjs"></script>\n</head>');
      }
      if (entry === "contact.html") updated = localizeContact(updated);
      if (entry === "search.html") {
        updated = updated.replace(
          /<p class="search-okfc">[^]*?<\/p>/,
          '<p><a href="faq-data.html">Download the project FAQ data</a></p>',
        );
      }
      if (entry === "privacy.html") {
        updated = addFragmentAliases(updated, '<h2 id="1-overview">', ["privacy-policy-english"]);
        updated = updated
          .replaceAll('<a href="#プライバシーポリシー日本語">', '<a lang="ja" href="#プライバシーポリシー日本語">')
          .replace(/(<h2 id="プライバシーポリシー日本語">[\s\S]*?)(<\/div>)/, '<section lang="ja">$1</section>$2');
      }
      if (faqPages.has(entry)) {
        updated = updated.replace(
          "</main>",
          '<nav class="faq-next" aria-label="FAQ navigation"><a href="/faq.html">All project FAQs</a> · <a href="/contact.html">Private contact</a></nav></main>',
        );
      }
      if (updated !== html) {
        writeFileSync(full, updated, "utf8");
      }
    }
  }
}

walk(distDir);

// The generator advertises a site-wide bundle even when only FAQ units are enabled.
const llmsPath = join(distDir, "llms.txt");
if (!existsSync(join(distDir, "okf", "site.okfc"))) {
  const llms = readFileSync(llmsPath, "utf8").replace(/^- \[OKFC container\]\([^\n]+\/okf\/site\.okfc\)[^\n]*\n/m, "");
  writeFileSync(llmsPath, llms, "utf8");
}

const entries = [...faqPages].flatMap(([page, project]) => {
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
    product: project,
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

const viewerRelease = "gov-xml-v0.9.0";
const viewerSource = `https://github.com/sorane-dev/mark/releases/download/${viewerRelease}/viewer.html`;
const viewerSha256 = "9a82e6e0272267bf5efef2ab61e4d8bcb65a5ac0e457952f8bdba3757c7af02b";
const viewerResponse = await fetch(viewerSource, { signal: AbortSignal.timeout(30_000) });
if (!viewerResponse.ok) {
  throw new Error(`Could not download viewer.html from ${viewerRelease} (HTTP ${viewerResponse.status})`);
}
const viewer = Buffer.from(await viewerResponse.arrayBuffer());
if (createHash("sha256").update(viewer).digest("hex") !== viewerSha256) {
  throw new Error(`SHA-256 mismatch for viewer.html from ${viewerRelease}`);
}
const viewerPolicy = viewer.toString("utf8")
  .match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)">/)?.[1];
if (!viewerPolicy) throw new Error("Missing viewer.html Content Security Policy");
writeFileSync(join(distDir, "viewer.html"), viewer);

const headersPath = join(distDir, "_headers");
const headers = readFileSync(headersPath, "utf8").replace(
  "Cache-Control: public, max-age=31536000, immutable",
  "Cache-Control: public, max-age=3600, must-revalidate",
);
// Pages also serves viewer.html at its extensionless URL.
const viewerHeaders = ["/viewer.html", "/viewer"].map((path) => `${path}
  ! Content-Security-Policy
  Content-Security-Policy: ${viewerPolicy}; frame-ancestors 'none'
  ! Referrer-Policy
  Referrer-Policy: no-referrer
  Cache-Control: no-cache, no-transform`).join("\n\n");
writeFileSync(headersPath, `${headers.trimEnd()}\n\n${viewerHeaders}\n`, "utf8");
console.log(`[postbuild] fingerprinted main.css?v=${cssHash} and updated _headers`);
