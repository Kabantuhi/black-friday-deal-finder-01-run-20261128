// PriceProof — a Black Friday deal finder entry for make.fun (Node 22, stdlib only).
//
// The site lives in app/: plain static files (HTML, CSS, ES modules, no build
// step) that any browser opens at app/index.html. Its 52 deals are data in
// app/data.js — each one price-checked by the agent on 28 Nov 2026 at a deals
// source that names its store. Nothing the site runs, styles or shows loads
// over the network; every store link is a plain <a href> out to the store.
//
// This program hands the entry in: it copies app/ and screenshots/ from beside
// this file into the output directory and writes dossier.json there — the
// summary the judge reads (screenshots, first-load files and bytes, source) —
// using the vendored make.fun library, which must stay exactly as shipped in
// the kit: vendor/makefun-frontend.ts is never edited.
//
// Run it with MAKEFUN_OUTPUT_DIR set (outside the grader's container):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// The scorer's caps (reference/gate.json): at most 4 screenshots, each at most
// 256 KiB; app/ at most 993 files and 16 MiB; the dossier's text at most
// 160 KiB. An entry over a cap is refused, so these numbers are the guardrail.
writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
