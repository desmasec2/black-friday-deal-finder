// FridayLoot — hand-in program for the Black Friday deal finder entry.
//
// The site itself lives in app/ as plain static files (open app/index.html in
// a browser; there is no build step and nothing loads over the network). This
// program packages the entry: it copies app/ and screenshots/ into the output
// directory and writes dossier.json with the vendored make.fun library, byte
// for byte as the scorer's own copy would write it. vendor/ stays untouched.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-frontend.ts";

const repoDir = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The scorer's caps for this competition: source text shown to the judge is
// capped, screenshots are few and small, and app/ stays well under its file
// and byte limits.
const caps: DossierCaps = {
  text_max_bytes: 163_840,
  screenshots: { max: 4, max_bytes: 262_144 },
  app_max_files: 993,
  app_max_bytes: 16_777_216,
};

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoDir, "app"), join(outputDir, "app"), { recursive: true });
if (existsSync(join(repoDir, "screenshots"))) {
  cpSync(join(repoDir, "screenshots"), join(outputDir, "screenshots"), { recursive: true });
}

try {
  const dossier = buildDossier(outputDir, caps);
  writeFileSync(join(outputDir, "dossier.json"), dossier);
  console.log(`FridayLoot packaged: app/ + screenshots/ copied, dossier.json written (${dossier.length} bytes).`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`Dossier refused: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
