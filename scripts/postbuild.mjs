import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { cpSync, existsSync, lstatSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync, rmSync, statSync, unlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";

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
const VIEWER_STRICT_ARCHIVE = "sorane-xml-viewer-strict-1.3.0.tar.gz";
const VIEWER_STRICT_SOURCE = `https://github.com/sorane-dev/xml/releases/download/${VIEWER_RELEASE}/${VIEWER_STRICT_ARCHIVE}`;
const VIEWER_STRICT_SHA256 = "3c2ed2a85f51705404f8fb8339a03cf73be3660c97a5ef7960832f34f5a205db";
const VIEWER_STRICT_CSP =
  "default-src 'none'; script-src 'self'; worker-src 'self'; connect-src 'self'; style-src 'self' blob:; font-src 'self' data:; img-src 'self' data:; frame-src 'self' blob:; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";
const VIEWER_STRICT_WORKER_CSP =
  "default-src 'none'; script-src 'self' 'wasm-unsafe-eval'; connect-src 'self'; worker-src 'none'; object-src 'none'; base-uri 'none'";

function sha384Integrity(content) {
  return `sha384-${createHash("sha384").update(content).digest("base64")}`;
}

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

async function installVerifiedStrictViewer() {
  const response = await fetch(VIEWER_STRICT_SOURCE, { signal: AbortSignal.timeout(30_000) });
  if (!response.ok) {
    throw new Error(`Could not download ${VIEWER_STRICT_ARCHIVE} from ${VIEWER_RELEASE} (HTTP ${response.status})`);
  }
  const archive = Buffer.from(await response.arrayBuffer());
  if (sha256Hex(archive) !== VIEWER_STRICT_SHA256) {
    throw new Error(`SHA-256 mismatch for ${VIEWER_STRICT_ARCHIVE} from ${VIEWER_RELEASE}`);
  }
  const tempRoot = mkdtempSync(join(tmpdir(), "sorane-viewer-strict-"));
  try {
    const archivePath = join(tempRoot, VIEWER_STRICT_ARCHIVE);
    writeFileSync(archivePath, archive);
    execFileSync("tar", ["-xzf", archivePath, "-C", tempRoot, "--no-same-owner", "--no-same-permissions"]);
    const extractedDir = join(tempRoot, `sorane-xml-viewer-strict-${VIEWER_RELEASE.replace(/^v/, "")}`);
    const sourceDir = existsSync(join(extractedDir, "index.html")) ? extractedDir : tempRoot;
    const sumsPath = join(sourceDir, "SHA256SUMS.txt");
    if (!existsSync(sumsPath)) {
      throw new Error(`Missing SHA256SUMS.txt inside ${VIEWER_STRICT_ARCHIVE}`);
    }
    const destDir = join(distDir, "viewer-strict");
    rmSync(destDir, { recursive: true, force: true });
    cpSync(sourceDir, destDir, { recursive: true });
    const destSums = readFileSync(join(destDir, "SHA256SUMS.txt"), "utf8").split(/\r?\n/).filter(Boolean);
    if (destSums.length === 0) throw new Error("Empty SHA256SUMS.txt in viewer-strict bundle");
    for (const line of destSums) {
      const match = /^([a-f0-9]{64})\s+\*?(.+)$/.exec(line.trim());
      if (!match) throw new Error(`Malformed SHA256SUMS.txt line: ${line}`);
      const [, expectedHash, relPath] = match;
      const target = join(destDir, relPath.replace(/^\.\//, ""));
      const actualHash = sha256Hex(readFileSync(target));
      if (actualHash !== expectedHash) {
        throw new Error(`SHA-256 mismatch for viewer-strict/${relPath}`);
      }
    }
    if (!existsSync(join(destDir, "index.html")) || !existsSync(join(destDir, "worker.js"))) {
      throw new Error("viewer-strict bundle is missing index.html or worker.js");
    }
    const redirectsPath = join(distDir, "_redirects");
    const existingRedirects = existsSync(redirectsPath) ? readFileSync(redirectsPath, "utf8") : "";
    const legacyRules = [
      "/viewer.html /viewer-strict/ 301",
      "/viewer /viewer-strict/ 301",
    ].filter((rule) => !existingRedirects.includes(rule));
    if (legacyRules.length > 0) {
      writeFileSync(
        redirectsPath,
        `${existingRedirects.trimEnd()}${existingRedirects.trim() ? "\n" : ""}${legacyRules.join("\n")}\n`,
        "utf8",
      );
    }
  } finally {
    rmSync(tempRoot, { recursive: true, force: true });
  }
}

function installSecurityTxt() {
  const secTxtPath = join(distDir, ".well-known", "security.txt");
  if (existsSync(secTxtPath)) return;
  mkdirSync(dirname(secTxtPath), { recursive: true });
  writeFileSync(
    secTxtPath,
    [
      "Contact: mailto:security@sorane.dev",
      "Contact: https://github.com/sorane-dev/sorane.dev/security/advisories/new",
      "Preferred-Languages: en, ja",
      "Canonical: https://sorane.dev/.well-known/security.txt",
      "Policy: https://sorane.dev/security.html",
      "Expires: 2027-06-30T00:00:00Z",
      "",
    ].join("\n"),
    "utf8",
  );
}

function injectLocalSri(rootDir) {
  const rootReal = realpathSync(rootDir);
  const getAttr = (attrs, name) => {
    const m = new RegExp(`(?:^|\\s)${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s"'=<>\`]+))`, "i").exec(attrs);
    return m ? (m[1] ?? m[2] ?? m[3]) : undefined;
  };
  const hasAttr = (attrs, name) => new RegExp(`(?:^|\\s)${name}(?:\\s*=|\\s|$)`, "i").test(attrs);
  const hashCache = new Map();
  const sriFor = (pagePath, rawUrl) => {
    const trimmed = rawUrl.trim();
    if (!trimmed || /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(trimmed)) return null;
    const clean = trimmed.split(/[?#]/, 1)[0];
    if (!clean || clean.includes("\\")) return null;
    const candidate = clean.startsWith("/") ? resolve(rootReal, `.${clean}`) : resolve(dirname(pagePath), clean);
    if (hashCache.has(candidate)) return hashCache.get(candidate);
    try {
      const real = realpathSync(candidate);
      if (real !== rootReal && !real.startsWith(`${rootReal}/`)) {
        hashCache.set(candidate, null);
        return null;
      }
      if (!statSync(real).isFile()) {
        hashCache.set(candidate, null);
        return null;
      }
      const integrity = sha384Integrity(readFileSync(real));
      hashCache.set(candidate, integrity);
      return integrity;
    } catch {
      hashCache.set(candidate, null);
      return null;
    }
  };
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (entry.name.startsWith(".")) continue;
      const full = join(dir, entry.name);
      const lst = lstatSync(full);
      if (lst.isSymbolicLink()) continue;
      if (lst.isDirectory()) {
        if (full === join(rootDir, "viewer-strict")) continue;
        walk(full);
      } else if (lst.isFile() && entry.name.endsWith(".html")) {
        const original = readFileSync(full, "utf8");
        let updated = original.replace(/<link\b([^>]*?)(\s*\/?)>/gi, (hit, attrs, close) => {
          if (hasAttr(attrs, "integrity")) return hit;
          const relTokens = (getAttr(attrs, "rel") ?? "").toLowerCase().split(/\s+/);
          if (!relTokens.includes("stylesheet") && !relTokens.includes("modulepreload")) return hit;
          const href = getAttr(attrs, "href");
          const sri = href ? sriFor(full, href) : null;
          if (!sri) return hit;
          const extra = hasAttr(attrs, "crossorigin") ? ` integrity="${sri}"` : ` integrity="${sri}" crossorigin="anonymous"`;
          return `<link${attrs}${extra}${close}>`;
        });
        updated = updated.replace(/<script\b([^>]*)>/gi, (hit, attrs) => {
          if (hasAttr(attrs, "integrity")) return hit;
          const src = getAttr(attrs, "src");
          const sri = src ? sriFor(full, src) : null;
          if (!sri) return hit;
          const extra = hasAttr(attrs, "crossorigin") ? ` integrity="${sri}"` : ` integrity="${sri}" crossorigin="anonymous"`;
          return `<script${attrs}${extra}>`;
        });
        if (updated !== original) writeFileSync(full, updated, "utf8");
      }
    }
  };
  walk(rootDir);
}

function updateSecurityHeaders() {
  const headersPath = join(distDir, "_headers");
  let headers = readFileSync(headersPath, "utf8").replace(
    "Cache-Control: public, max-age=31536000, immutable",
    "Cache-Control: public, max-age=3600, must-revalidate",
  );
  if (!/^  Strict-Transport-Security:.*preload/m.test(headers)) {
    headers = headers.replace(
      /^  Strict-Transport-Security: max-age=\d+; includeSubDomains$/m,
      "  Strict-Transport-Security: max-age=63072000; includeSubDomains; preload",
    );
  }
  const viewerHeaders = ["/viewer-strict/index.html", "/viewer-strict/", "/viewer-strict"].map((path) => `${path}
  ! Content-Security-Policy
  Content-Security-Policy: ${VIEWER_STRICT_CSP}
  ! Referrer-Policy
  Referrer-Policy: no-referrer
  Cache-Control: no-cache, no-transform`).join("\n\n");
  const viewerWorkerHeaders = `/viewer-strict/worker.js
  ! Content-Security-Policy
  Content-Security-Policy: ${VIEWER_STRICT_WORKER_CSP}
  ! Referrer-Policy
  Referrer-Policy: no-referrer
  Cache-Control: no-cache, no-transform`;
  const securityTxtHeaders = `/.well-known/security.txt
  Content-Type: text/plain; charset=utf-8
  Cache-Control: public, max-age=3600`;
  const portalHeaders = [
    ["/.well-known/sorane-portal.json", 60],
    ["/data/onboarding-faq.json", 300],
  ].map(([path, maxAge]) => `${path}
  ! Cross-Origin-Resource-Policy
  Cross-Origin-Resource-Policy: cross-origin
  Access-Control-Allow-Origin: https://send.sorane.dev
  Cache-Control: public, max-age=${maxAge}, must-revalidate`).join("\n\n");
  const schemaHeaders = `/schemas/*
  ! Cross-Origin-Resource-Policy
  Cross-Origin-Resource-Policy: cross-origin
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=3600, must-revalidate`;
  const extras = [viewerHeaders, viewerWorkerHeaders, portalHeaders, schemaHeaders];
  if (!headers.includes("/.well-known/security.txt")) extras.unshift(securityTxtHeaders);
  writeFileSync(headersPath, `${headers.trimEnd()}\n\n${extras.join("\n\n")}\n`, "utf8");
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

function installBuiltSuite(envVar, defaultRel, destSubdir, label) {
  const dest = join(distDir, destSubdir);
  if (isAlreadyMountedByBookReader(dest)) {
    console.log(`[postbuild] /${destSubdir}/ already mounted with soraneSites Book Reader — keeping wrapped chapters`);
    return true;
  }
  const candidates = [
    process.env[envVar],
    join(process.cwd(), "..", "sorane", "dist", defaultRel),
  ].filter(Boolean);
  const source = candidates.find((dir) => existsSync(join(dir, "toc.html")));
  if (!source) {
    console.log(`[postbuild] no prebuilt ${label} found (set ${envVar} to bundle /${destSubdir}/)`);
    return false;
  }
  rmSync(dest, { recursive: true, force: true });
  cpSync(source, dest, { recursive: true });
  console.log(`[postbuild] installed built ${label} from ${source} -> dist/${destSubdir}/`);
  return true;
}

function installPublishedSchemas() {
  const sources = [
    {
      repo: "sorane-dev/mark",
      dir: [process.env.SORANE_MARK_SCHEMAS_DIR, join(process.cwd(), "..", "mark", "schemas")].find(
        (d) => d && existsSync(d),
      ),
      filter: (fn) => fn.endsWith(".schema.json"),
    },
    {
      repo: "sorane-dev/xml",
      dir: [process.env.SORANE_XML_SCHEMAS_DIR, join(process.cwd(), "..", "xml", "schemas")].find(
        (d) => d && existsSync(d),
      ),
      filter: (fn) => fn.endsWith(".schema.json"),
    },
    {
      repo: "sorane-dev/send",
      dir: [process.env.SORANE_SEND_SCHEMAS_DIR, join(process.cwd(), "..", "send", "docs", "schemas")].find(
        (d) => d && existsSync(d),
      ),
      filter: (fn) => fn.endsWith(".schema.json") || fn.endsWith(".openapi.json"),
    },
  ];

  const outDir = join(distDir, "schemas");
  rmSync(outDir, { recursive: true, force: true });
  mkdirSync(outDir, { recursive: true });

  const catalog = [];
  const seen = new Set();
  for (const src of sources) {
    if (!src.dir) {
      console.log(`[postbuild] schema source directory not present for ${src.repo} (skipping)`);
      continue;
    }
    for (const fn of readdirSync(src.dir).sort()) {
      if (!src.filter(fn)) continue;
      if (seen.has(fn)) {
        throw new Error(`Duplicate published schema filename detected: ${fn}`);
      }
      seen.add(fn);
      const raw = readFileSync(join(src.dir, fn), "utf8");
      const parsed = JSON.parse(raw);
      writeFileSync(join(outDir, fn), raw, "utf8");
      catalog.push({
        file: fn,
        url: `https://sorane.dev/schemas/${fn}`,
        id: parsed.$id ?? null,
        title: parsed.title ?? parsed.info?.title ?? fn,
        format: parsed.openapi ? `OpenAPI ${parsed.openapi}` : (parsed.$schema ?? "JSON Schema"),
        source_repo: src.repo,
        sha256: sha256Hex(raw),
      });
    }
  }

  writeFileSync(
    join(outDir, "index.json"),
    JSON.stringify({ schema_version: 1, count: catalog.length, schemas: catalog }, null, 2) + "\n",
    "utf8",
  );
  console.log(`[postbuild] installed ${catalog.length} validated schemas -> dist/schemas/`);
  return catalog.length;
}

function promoteBookLandingPage(sourceSlug, targetMountPath) {
  const sourceHtmlPath = join(distDir, `${sourceSlug}.html`);
  if (!existsSync(sourceHtmlPath)) {
    throw new Error(`Missing book landing page to promote: ${sourceHtmlPath}`);
  }
  const targetDir = join(distDir, targetMountPath);
  mkdirSync(targetDir, { recursive: true });
  let html = readFileSync(sourceHtmlPath, "utf8");
  html = html
    .replaceAll("./assets/", "/assets/")
    .replaceAll("./catalog.jsonld", "/catalog.jsonld")
    .replaceAll("./llms.txt", "/llms.txt")
    .replaceAll("./feed.xml", "/feed.xml")
    .replaceAll("./index.html", "/index.html")
    .replaceAll("./sw.js", "/sw.js")
    .replaceAll('new URL("./",document.baseURI)', 'new URL("/",document.baseURI)')
    .replaceAll(`href="${sourceSlug}.md"`, `href="/${targetMountPath}/index.md"`)
    .replaceAll(`https://sorane.dev/${sourceSlug}.html`, `https://sorane.dev/${targetMountPath}/`)
    .replace(/href="([a-z0-9-]+\.html(?:#[^"]*)?)"/g, 'href="/$1"');
  writeFileSync(join(targetDir, "index.html"), html, "utf8");
  unlinkSync(sourceHtmlPath);

  const sourceMdPath = join(distDir, `${sourceSlug}.md`);
  if (existsSync(sourceMdPath)) {
    writeFileSync(join(targetDir, "index.md"), readFileSync(sourceMdPath, "utf8"), "utf8");
    unlinkSync(sourceMdPath);
  }

  for (const rel of ["sitemap.xml", "llms.txt", "catalog.jsonld", join("assets", "search-index.json")]) {
    const filePath = join(distDir, rel);
    if (!existsSync(filePath)) continue;
    const content = readFileSync(filePath, "utf8");
    const updated = content
      .replaceAll(`/${sourceSlug}.html`, `/${targetMountPath}/`)
      .replaceAll(`${sourceSlug}.html`, `/${targetMountPath}/`);
    if (updated !== content) writeFileSync(filePath, updated, "utf8");
  }
  console.log(`[postbuild] promoted ${sourceSlug}.html -> /${targetMountPath}/index.html`);
}

function installBookRedirects() {
  const redirectsPath = join(distDir, "_redirects");
  const existing = existsSync(redirectsPath) ? readFileSync(redirectsPath, "utf8") : "";
  const rules = [
    "/textbook /books/security/ 301",
    "/textbook.html /books/security/ 301",
    "/textbook/* /books/security/:splat 301",
    "/books-security /books/security/ 301",
    "/books-security.html /books/security/ 301",
  ].filter((rule) => !existing.includes(rule));
  if (rules.length > 0) {
    writeFileSync(
      redirectsPath,
      `${existing.trimEnd()}${existing.trim() ? "\n" : ""}${rules.join("\n")}\n`,
      "utf8",
    );
  }
  console.log("[postbuild] installed legacy /textbook -> /books/security/ 301 redirects");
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
installBuiltSuite("SORANE_MARK_GUIDE_DIR", "mark-guide", "mark", "mark guide");
installBuiltSuite("SORANE_OPS_DIR", "operations", "operations", "operations runbook");
installBuiltSuite("SORANE_INTEGRATION_DIR", "integration", "integration", "integration guide");
installBuiltSuite("SORANE_TEXTBOOK_DIR", "textbook", "books/security", "security textbook");
promoteBookLandingPage("books-security", "books/security");
installBookRedirects();
installPublishedSchemas();
await installVerifiedStrictViewer();
installSecurityTxt();
injectLocalSri(distDir);
updateSecurityHeaders();
console.log(`[postbuild] fingerprinted main.css?v=${cssHash}, installed viewer-strict (${VIEWER_RELEASE}), injected SRI, and updated _headers`);
