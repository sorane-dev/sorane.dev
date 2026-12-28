import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const site = fileURLToPath(new URL("../", import.meta.url));
const [command, ...options] = process.argv.slice(2);
const toolchain = process.env.SORANE_SITES_DIR;
const checkout = toolchain ? resolve(toolchain) : undefined;
if (!checkout && (command === "deploy" || command === "watch")) {
  throw new Error(`Set SORANE_SITES_DIR to an installed sorane-dev/sites checkout to run ${command}.`);
}
let args;
if (command === "deploy") {
  args = ["--conditions=sorane-source", resolve(checkout, "scripts/deploy-pages.ts"), "--site-dir", site, ...options];
} else if (checkout) {
  args = ["--conditions=sorane-source", resolve(checkout, "packages/cli/src/main.ts"), command, "--cwd", site, ...options];
} else {
  const cli = createRequire(import.meta.url).resolve("@sorane/cli/bin/sorane.mjs");
  args = [cli, command, "--cwd", site, ...options];
}
const result = spawnSync(process.execPath, args, { cwd: checkout ?? site, stdio: "inherit" });
if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
