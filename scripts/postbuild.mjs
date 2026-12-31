import { createHash } from "node:crypto";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, unlinkSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const distDir = join(process.cwd(), "dist");

const PROJECT_NAV = `<nav class="site-nav portfolio-nav" aria-label="Main navigation">
  <a href="/#projects">Projects</a><a href="/manual.html">Manual &amp; API</a><a href="/security.html">Security</a><a href="/#contribute">Contribute</a><a href="https://github.com/sorane-dev">GitHub</a>
</nav>`;

const FAQ_PAGES = new Map([
  ["faq-docs.html", "soraneDocs"],
  ["faq-send.html", "soraneSend"],
  ["faq-sites.html", "soraneSites"],
]);

const CONTACT_FORM_LABELS = [
  ["<h2>問い合わせ</h2>", "<h2>Send a private message</h2>"],
  ["お名前（任意）", "Name (optional)"],
  ["返信先メールアドレス", "Reply email address"],
  ["<label>件名", "<label>Subject"],
  ["<label>お問い合わせ内容", "<label>Message"],
  ["上記の個人情報の取り扱いに同意します", "I agree to the use of my information as described above."],
  ["この欄は空欄にしてください", "Leave this field empty"],
  ["問い合わせを送信", "Send message"],
];

const CONTACT_SCRIPT_LABELS = [
  ["プレビューでは問い合わせを送信できません。", "The contact form is disabled in previews."],
  ["送信しています…", "Sending…"],
  ["送信回数の上限に達しました。時間をおいて再度お試しください。", "Too many submissions. Please wait and try again."],
  ["送信内容が変わっています。新しい問い合わせとしてもう一度送信してください。", "The message changed. Please submit it again as a new message."],
  ["入力内容と同意を確認してください。", "Check the required fields and consent box."],
  ["受付できませんでした。入力内容は残っています。もう一度お試しください。", "Your message could not be accepted. Your text is still in the form. Please try again."],
  ["問い合わせを受け付けました。受付番号：", "Message received. Receipt: "],
  ["通信を確認できませんでした。入力内容は残っています。もう一度送信すると同じ受付番号で確認できます。", "Could not confirm delivery. Your text is still in the form. Retry to verify using the same receipt number."],
];

const SEARCH_FORM_LABELS = [
  ["検索キーワード", "Search query"],
  ["キーワードで検索", "Search by keyword"],
  ["種別で絞り込み", "Filter by type"],
  ["生成元で絞り込み", "Filter by source"],
  ["検索", "Search"],
];

const VIEWER_RELEASE = "v1.3.0";
const VIEWER_SOURCE = `https://github.com/sorane-dev/xml/releases/download/${VIEWER_RELEASE}/viewer.html`;
const VIEWER_SHA256 = "5835f093b572c7cd59008cf61b0ff86c0e30933dbf18bbdbdba90b6e1c6b4708";

function sha256Hex(content) {
  return createHash("sha256").update(content).digest("hex");
}

function addFragmentAliases(html, heading, aliases) {
  return html.replace(heading, aliases.map((id) => `<span class="fragment-alias" id="${id}"></span>`).join("") + heading);
}

// Sites currently generates the private contact form in Japanese.
function localizeContact(html) {
  return html.replace(/<section class="sorane-contact">[\s\S]*?<\/section>/, (section) => {
    const localized = CONTACT_FORM_LABELS.reduce(
      (output, [original, translated]) => output.replace(original, translated),
      section,
    );
    return localized.replace(/contact-[a-f0-9]{16}\.js/, (filename) => {
      const previous = join(distDir, "assets", filename);
      const source = readFileSync(previous, "utf8");
      const script = CONTACT_SCRIPT_LABELS.reduce(
        (output, [original, translated]) => output.replace(original, translated),
        source,
      );
      if (script === source) return filename;
      const localizedFilename = `contact-${sha256Hex(script).slice(0, 16)}.js`;
      writeFileSync(join(distDir, "assets", localizedFilename), script);
      unlinkSync(previous);
      return localizedFilename;
    });
  });
}

function transformHtmlPage(entry, dir, html, cssHash) {
  let updated = html
    .replaceAll('assets/main.css"', `assets/main.css?v=${cssHash}"`)
    .replace('<div class="site-header-end">', `<div class="site-header-end">${PROJECT_NAV}`)
    .replace(/<form class="search-form">[\s\S]*?<\/form>/g, (form) =>
      SEARCH_FORM_LABELS.reduce((output, [original, translated]) => output.replaceAll(original, translated), form),
    );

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
  if (FAQ_PAGES.has(entry)) {
    updated = updated.replace(
      "</main>",
      '<nav class="faq-next" aria-label="FAQ navigation"><a href="/faq.html">All project FAQs</a> · <a href="/contact.html">Private contact</a></nav></main>',
    );
  }
  return updated;
}

function rewriteHtmlTree(dir, cssHash) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      rewriteHtmlTree(full, cssHash);
    } else if (entry.endsWith(".html")) {
      const html = readFileSync(full, "utf8");
      const updated = transformHtmlPage(entry, dir, html, cssHash);
      if (updated !== html) writeFileSync(full, updated, "utf8");
    }
  }
}

function cleanupLlmsTxt() {
  // The generator advertises a site-wide bundle even when only FAQ units are enabled.
  const llmsPath = join(distDir, "llms.txt");
  if (!existsSync(join(distDir, "okf", "site.okfc"))) {
    const llms = readFileSync(llmsPath, "utf8").replace(/^- \[OKFC container\]\([^\n]+\/okf\/site\.okfc\)[^\n]*\n/m, "");
    writeFileSync(llmsPath, llms, "utf8");
  }
}

function csvCell(value) {
  const safe = /^[=+\-@\t\r\n]/.test(value) ? "'" + value : value;
  return `"${safe.replaceAll('"', '""')}"`;
}

function exportProductFaqData() {
  const entries = [...FAQ_PAGES].flatMap(([page, project]) => {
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
  const version = sha256Hex(JSON.stringify(entries)).slice(0, 12);
  writeFileSync(join(out, "product-faq.json"), JSON.stringify({ version, entries }, null, 2) + "\n");
  const csv = entries.map((entry) => Object.values(entry).map(csvCell).join(","));
  writeFileSync(join(out, "product-faq.csv"), ["製品,質問,回答,回答URL,更新日", ...csv].join("\r\n") + "\r\n");
}

async function installVerifiedViewer() {
  const response = await fetch(VIEWER_SOURCE, { signal: AbortSignal.timeout(30_000) });
  if (!response.ok) {
    throw new Error(`Could not download viewer.html from ${VIEWER_RELEASE} (HTTP ${response.status})`);
  }
  const viewer = Buffer.from(await response.arrayBuffer());
  if (sha256Hex(viewer) !== VIEWER_SHA256) {
    throw new Error(`SHA-256 mismatch for viewer.html from ${VIEWER_RELEASE}`);
  }
  const viewerPolicy = viewer.toString("utf8")
    .match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)">/)?.[1];
  if (!viewerPolicy) throw new Error("Missing viewer.html Content Security Policy");
  writeFileSync(join(distDir, "viewer.html"), viewer);
  return viewerPolicy;
}

function updateSecurityHeaders(viewerPolicy) {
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
  const portalHeaders = [
    ["/.well-known/sorane-portal.json", 60],
    ["/data/onboarding-faq.json", 300],
  ].map(([path, maxAge]) => `${path}
  ! Cross-Origin-Resource-Policy
  Cross-Origin-Resource-Policy: cross-origin
  Access-Control-Allow-Origin: https://send.sorane.dev
  Cache-Control: public, max-age=${maxAge}, must-revalidate`).join("\n\n");
  writeFileSync(headersPath, `${headers.trimEnd()}\n\n${viewerHeaders}\n\n${portalHeaders}\n`, "utf8");
}

function installProcedurePortalAssets() {
  const portalDir = join(process.cwd(), "portal");
  const pointerSrc = join(portalDir, "sorane-portal.json");
  const faqSrc = join(portalDir, "onboarding-faq.json");
  if (!existsSync(pointerSrc) || !existsSync(faqSrc)) {
    throw new Error("Missing portal/sorane-portal.json or portal/onboarding-faq.json");
  }
  const wellKnownDir = join(distDir, ".well-known");
  const dataDir = join(distDir, "data");
  mkdirSync(wellKnownDir, { recursive: true });
  mkdirSync(dataDir, { recursive: true });
  cpSync(pointerSrc, join(wellKnownDir, "sorane-portal.json"));
  cpSync(faqSrc, join(dataDir, "onboarding-faq.json"));
  console.log("[postbuild] installed /.well-known/sorane-portal.json and /data/onboarding-faq.json");
}

function isAlreadyMountedByBookReader(mountDir) {
  const tocPath = join(mountDir, "toc.html");
  if (!existsSync(tocPath)) return false;
  return readFileSync(tocPath, "utf8").includes('class="book-site"');
}

function installBuiltManual() {
  const dest = join(distDir, "manual");
  if (isAlreadyMountedByBookReader(dest)) {
    console.log("[postbuild] /manual/ already mounted with soraneSites Book Reader — keeping wrapped chapters");
    return true;
  }
  const candidates = [
    process.env.SORANE_MANUAL_DIR,
    join(process.cwd(), "..", "sorane", "dist", "manual"),
  ].filter(Boolean);
  const source = candidates.find((dir) => existsSync(join(dir, "toc.html")));
  if (!source) {
    console.log("[postbuild] no prebuilt manual found (set SORANE_MANUAL_DIR to bundle /manual/)");
    return false;
  }
  rmSync(dest, { recursive: true, force: true });
  cpSync(source, dest, { recursive: true });
  console.log(`[postbuild] installed built manual from ${source} -> dist/manual/`);
  return true;
}

function installBuiltSecurityGuidelines() {
  const dest = join(distDir, "security");
  if (isAlreadyMountedByBookReader(dest)) {
    console.log("[postbuild] /security/ already mounted with soraneSites Book Reader — keeping wrapped chapters");
    return true;
  }
  const candidates = [
    process.env.SORANE_SECURITY_DIR,
    join(process.cwd(), "..", "sorane", "dist", "security-standard"),
  ].filter(Boolean);
  const source = candidates.find((dir) => existsSync(join(dir, "toc.html")));
  if (!source) {
    console.log("[postbuild] no prebuilt security guidelines found (set SORANE_SECURITY_DIR to bundle /security/)");
    return false;
  }
  rmSync(dest, { recursive: true, force: true });
  cpSync(source, dest, { recursive: true });
  console.log(`[postbuild] installed built security guidelines from ${source} -> dist/security/`);
  return true;
}

function installBuiltArchitecture() {
  const dest = join(distDir, "architecture");
  if (isAlreadyMountedByBookReader(dest)) {
    console.log("[postbuild] /architecture/ already mounted with soraneSites Book Reader — keeping wrapped chapters");
    return true;
  }
  const candidates = [
    process.env.SORANE_ARCH_DIR,
    join(process.cwd(), "..", "sorane", "dist", "architecture"),
  ].filter(Boolean);
  const source = candidates.find((dir) => existsSync(join(dir, "toc.html")));
  if (!source) {
    console.log("[postbuild] no prebuilt architecture spec found (set SORANE_ARCH_DIR to bundle /architecture/)");
    return false;
  }
  rmSync(dest, { recursive: true, force: true });
  cpSync(source, dest, { recursive: true });
  console.log(`[postbuild] installed built architecture spec from ${source} -> dist/architecture/`);
  return true;
}

function installBuiltCodingPractice() {
  const dest = join(distDir, "coding-practice");
  if (isAlreadyMountedByBookReader(dest)) {
    console.log("[postbuild] /coding-practice/ already mounted with soraneSites Book Reader — keeping wrapped chapters");
    return true;
  }
  const candidates = [
    process.env.SORANE_CODE_DIR,
    join(process.cwd(), "..", "sorane", "dist", "coding-practice"),
  ].filter(Boolean);
  const source = candidates.find((dir) => existsSync(join(dir, "toc.html")));
  if (!source) {
    console.log("[postbuild] no prebuilt coding practice spec found (set SORANE_CODE_DIR to bundle /coding-practice/)");
    return false;
  }
  rmSync(dest, { recursive: true, force: true });
  cpSync(source, dest, { recursive: true });
  console.log(`[postbuild] installed built coding practice spec from ${source} -> dist/coding-practice/`);
  return true;
}

const cssHash = sha256Hex(readFileSync(join(distDir, "assets", "main.css"))).slice(0, 8);
rewriteHtmlTree(distDir, cssHash);
cleanupLlmsTxt();
exportProductFaqData();
installProcedurePortalAssets();
installBuiltManual();
installBuiltSecurityGuidelines();
installBuiltArchitecture();
installBuiltCodingPractice();
const viewerPolicy = await installVerifiedViewer();
updateSecurityHeaders(viewerPolicy);
console.log(`[postbuild] fingerprinted main.css?v=${cssHash}, installed viewer.html (${VIEWER_RELEASE}), and updated _headers`);
