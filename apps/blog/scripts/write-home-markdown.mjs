import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { blogHomeMarkdown } from "@muratcokay/content";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "public", "index.md");
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, `${blogHomeMarkdown().trim()}\n`, "utf8");
console.log(`Wrote ${out}`);
