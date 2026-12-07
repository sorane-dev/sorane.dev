import { spawnSync } from "node:child_process";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const site = fileURLToPath(new URL("../", import.meta.url));
const toolchain = process.env.SORANE_SITES_DIR;
if (!toolchain) {
  throw new Error("Set SORANE_SITES_DIR to an installed sorane-dev/sites checkout with native contact and OKFC units.");
}
const checkout = resolve(toolchain);
const [command, ...options] = process.argv.slice(2);
const args = command === "deploy"
  ? [resolve(checkout, "scripts/deploy-pages.ts"), "--site-dir", site, ...options]
  : [resolve(checkout, "packages/cli/src/main.ts"), command, "--cwd", site, ...options];
const result = spawnSync(process.execPath, args, { cwd: checkout, stdio: "inherit" });
if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
