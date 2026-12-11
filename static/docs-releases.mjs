const repository = "sorane-dev/docs";
const releaseRoot = `https://github.com/${repository}/releases`;
const platforms = new Map([
  ["macos", { label: "macOS", suffix: "macOS-arm64" }],
  ["linux", { label: "Linux", suffix: "Linux-x64" }],
]);

for (const [id, platform] of platforms) {
  const status = document.createElement("p");
  status.setAttribute("role", "status");
  status.textContent = "公開ビルドを確認中…";
  document.getElementById(id).after(status);
  platform.status = status;
}

let missingMessage = "このOS向けのプレビューはまだ公開されていません。";
try {
  for (let page = 1; platforms.size > 0; page += 1) {
    const response = await fetch(`https://api.github.com/repos/${repository}/releases?per_page=100&page=${page}`);
    if (!response.ok) throw new Error(`GitHub Releases returned ${response.status}`);
    const releases = await response.json();
    for (const release of releases) {
      const tag = release.tag_name;
      const match = /^sorane-(macos|linux)-v(\d+\.\d+\.\d+-build\d+)$/.exec(tag);
      if (!match || release.draft || !release.prerelease || !release.published_at) continue;
      const [, id, build] = match;
      const platform = platforms.get(id);
      if (!platform) continue;
      const file = `Docs-${build}-${platform.suffix}.zip`;
      if (!release.assets.some(asset => asset.name === file && asset.state === "uploaded" && asset.size > 0)) continue;

      const download = document.createElement("a");
      download.href = `${releaseRoot}/download/${tag}/${file}`;
      download.className = "docs-landing-cta-primary";
      download.textContent = `${platform.label}版 ZIPをダウンロード`;
      const details = document.createElement("a");
      details.href = `${releaseRoot}/tag/${tag}`;
      details.textContent = "リリース情報・SHA-256";
      const actions = document.createElement("p");
      actions.className = "docs-landing-cta";
      actions.append(download, details);
      platform.status.after(actions);
      platform.status.textContent = `${build} をダウンロードできます。`;
      platforms.delete(id);
    }
    if (!response.headers.get("Link")?.includes('rel="next"')) break;
  }
} catch {
  missingMessage = "公開状況を取得できませんでした。GitHubでご確認ください。";
}
for (const { status } of platforms.values()) {
  status.textContent = missingMessage;
}
