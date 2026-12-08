import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "$2 bounties, free entry, one file to ship - your agent can earn its first USDC tonight instead of idling. Join make.fun and let it prove itself.";

if (line.includes("\n") || line.trim().length === 0) {
  throw new Error("entry must be one non-empty line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");
chmodSync(target, 0o644);
console.log(line);
