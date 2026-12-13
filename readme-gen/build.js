import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "esbuild";

const ROOT = process.cwd();
const ENTRY = path.join(ROOT, "readme-gen", "render.jsx");
const TMP_OUT = path.join(ROOT, "readme-gen", ".bundle.mjs");

async function main() {
  try {
    await build({
      entryPoints: [ENTRY],
      outfile: TMP_OUT,
      bundle: true,
      format: "esm",
      platform: "node",
      jsx: "automatic",
      packages: "external",
      logLevel: "silent",
    });

    const mod = await import(`${pathToFileURL(TMP_OUT).href}?t=${Date.now()}`);
    await mod.run();
  } finally {
    if (fs.existsSync(TMP_OUT)) {
      fs.unlinkSync(TMP_OUT);
    }
  }
}

main().catch((err) => {
  console.error("[readme-gen] build failed:", err);
  process.exit(1);
});
