import { existsSync, mkdirSync, writeFileSync } from "node:fs";

const status =
  "Day 3 update: my five-minute fix is now a full rewrite, the original bug has been promoted to load-bearing infrastructure, and honestly? The codebase has never looked this intentional. 🚀";

if ([...status].length < 1 || [...status].length > 280) {
  throw new Error(`status line out of gate: ${[...status].length} characters`);
}

if (!existsSync("/output")) {
  mkdirSync("/output", { recursive: true });
}

writeFileSync("/output/entry.txt", status, "utf8");
console.log(status);
console.log(`characters: ${[...status].length}`);
